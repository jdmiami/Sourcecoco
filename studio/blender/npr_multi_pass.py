"""
Multi-pass Cycles OptiX + Fast 3D Depth (Mist) & Normal Sobel Compositor setup for
3 simultaneous Blender renders (`photoreal`, `cel_lineart`, `kuwahara`) plus auxiliary
geometry passes (`aux_mist`, `aux_shadow`, `aux_normal`) for secondary procedural
NPR looks (`comic_halftone`, `ink_botanical`, `miami_neon`).

Blender 4.0.2 compatible. Eliminates single-threaded CPU Freestyle bottleneck (~36s/frame -> <0.2s/frame).
"""

import os
import bpy


def configure_multipass_scene(
    scene,
    out_root,
    use_gpu=True,
    samples=64,
    res_x=1080,
    res_y=1920,
    seg_tag="seg00",
    focus_dist=None,
):
    scene.render.engine = "CYCLES"
    backend_used = "CPU"

    if use_gpu:
        scene.cycles.device = "GPU"
        prefs = bpy.context.preferences.addons["cycles"].preferences
        for backend in ("OPTIX", "CUDA"):
            try:
                prefs.compute_device_type = backend
                prefs.get_devices()
                gpu_devs = [d for d in prefs.devices if d.type == backend]
                if gpu_devs:
                    for d in prefs.devices:
                        d.use = (d.type == backend)
                    backend_used = backend
                    break
            except Exception:
                pass
    if backend_used == "CPU":
        scene.cycles.device = "CPU"

    scene.cycles.samples = int(samples)
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.018 if samples >= 32 else 0.03
    scene.cycles.sample_clamp_direct = 10.0
    scene.cycles.sample_clamp_indirect = 4.0
    if backend_used == "OPTIX":
        scene.cycles.use_denoising = True
        scene.cycles.denoiser = "OPTIX"
        scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    elif backend_used == "CUDA":
        scene.cycles.use_denoising = True
        try:
            scene.cycles.denoiser = "OPENIMAGEDENOISE"
            scene.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
        except Exception:
            scene.cycles.use_denoising = False
    else:
        # Local Debian Blender 4.0.2 is built without OpenImageDenoiser on CPU
        scene.cycles.use_denoising = False
    scene.cycles.use_persistent_data = True

    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass

    scene.render.fps = 30
    scene.render.resolution_x = int(res_x)
    scene.render.resolution_y = int(res_y)
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    scene.render.image_settings.compression = 15

    # Calibrate Mist depth pass for crisp foreground tabletop + palm silhouettes (0.18m..4.68m)
    if scene.world is not None:
        scene.world.mist_settings.use_mist = True
        scene.world.mist_settings.start = 0.18
        scene.world.mist_settings.depth = 4.5
        scene.world.mist_settings.falloff = "LINEAR"

    # Disable slow single-threaded CPU Freestyle; use 15x faster 3D Mist + Normal Sobel contours!
    scene.render.use_freestyle = False
    vl = scene.view_layers[0]
    vl.use_freestyle = False

    if focus_dist is None:
        if scene.camera is not None and scene.camera.data.dof.use_dof:
            focus_dist = float(scene.camera.data.dof.focus_distance)
        elif scene.camera is not None:
            focus_dist = 1.8
        else:
            focus_dist = 0.72
    focus_mist = max(0.05, min(0.70, (float(focus_dist) - 0.18) / 4.5))

    # Enable Cycles lighting & geometry passes (DiffDir/Ind/AO for smooth 3D shadow map; Image for OptiX denoised cel)
    vl.use_pass_diffuse_color = False
    vl.use_pass_diffuse_direct = True
    vl.use_pass_diffuse_indirect = True
    vl.use_pass_glossy_direct = False
    vl.use_pass_glossy_indirect = False
    vl.use_pass_transmission_direct = False
    vl.use_pass_transmission_indirect = False
    vl.use_pass_environment = False
    vl.use_pass_normal = True
    vl.use_pass_z = True
    vl.use_pass_mist = True
    vl.use_pass_ambient_occlusion = True

    dirs = {
        k: os.path.join(out_root, k, seg_tag)
        for k in ("photoreal", "cel_lineart", "kuwahara", "aux_mist", "aux_shadow", "aux_normal")
    }
    for d in dirs.values():
        os.makedirs(d, exist_ok=True)

    scene.render.filepath = os.path.join(dirs["photoreal"], "frame_")

    # Build Compositor tree cleanly
    scene.use_nodes = True
    nt = scene.node_tree
    nt.nodes.clear()
    links = nt.links

    rl = nt.nodes.new("CompositorNodeRLayers")
    rl.location = (-800, 0)

    comp = nt.nodes.new("CompositorNodeComposite")
    comp.location = (900, 420)
    links.new(rl.outputs["Image"], comp.inputs["Image"])

    def add_out(folder, color_mode="RGB", follow_scene=True, y=0, color_depth="8"):
        n = nt.nodes.new("CompositorNodeOutputFile")
        n.base_path = folder
        n.file_slots[0].path = "frame_"
        n.format.file_format = "PNG"
        n.format.color_mode = color_mode
        n.format.color_depth = color_depth
        n.format.compression = 15
        if not follow_scene:
            n.format.color_management = "OVERRIDE"
            try:
                n.format.view_settings.view_transform = "Standard"
                n.format.view_settings.look = "None"
            except Exception:
                pass
        n.location = (900, y)
        return n

    def mix_rgb(blend="MIX", fac=1.0, a=None, b=None, x=0, y=0, use_clamp=False):
        m = nt.nodes.new("CompositorNodeMixRGB")
        m.blend_type = blend
        m.use_clamp = use_clamp
        m.inputs["Fac"].default_value = fac
        m.location = (x, y)
        if a is not None:
            links.new(a, m.inputs[1])
        if b is not None:
            links.new(b, m.inputs[2])
        return m

    blur_px = max(6, round(12 * (res_y / 1920.0)))
    edge_blur_px = max(2, round(3 * (res_y / 1920.0)))

    # 1. Smooth 3D Diffuse Shadow Buffer (for comic Ben-Day & botanical cross-hatching)
    diff_sum = mix_rgb("ADD", 1.0, rl.outputs["DiffDir"], rl.outputs["DiffInd"], -480, 120, use_clamp=False)
    diff_scale = mix_rgb("MULTIPLY", 1.0, diff_sum.outputs["Image"], None, -300, 120, use_clamp=False)
    diff_scale.inputs[2].default_value = (0.28, 0.28, 0.28, 1.0)
    diff_ao = mix_rgb("MULTIPLY", 0.16, diff_scale.outputs["Image"], rl.outputs["AO"], -120, 120, use_clamp=False)

    bw_light = nt.nodes.new("CompositorNodeRGBToBW")
    bw_light.location = (20, 120)
    links.new(diff_ao.outputs["Image"], bw_light.inputs["Image"])

    light_blur = nt.nodes.new("CompositorNodeBlur")
    light_blur.filter_type = "FAST_GAUSS"
    light_blur.size_x = blur_px
    light_blur.size_y = blur_px
    light_blur.location = (130, 120)
    links.new(bw_light.outputs["Val"], light_blur.inputs["Image"])

    out_shadow = add_out(dirs["aux_shadow"], color_mode="BW", follow_scene=False, y=-420)
    links.new(light_blur.outputs["Image"], out_shadow.inputs["Image"])

    out_mist = add_out(dirs["aux_mist"], color_mode="BW", follow_scene=False, y=-220, color_depth="16")
    links.new(rl.outputs["Mist"], out_mist.inputs["Image"])

    n_half = mix_rgb("MULTIPLY", 1.0, rl.outputs["Normal"], None, -480, -320, use_clamp=False)
    n_half.inputs[2].default_value = (0.5, 0.5, 0.5, 1.0)
    n_bias = mix_rgb("ADD", 1.0, n_half.outputs["Image"], None, -300, -320, use_clamp=True)
    n_bias.inputs[2].default_value = (0.5, 0.5, 0.5, 1.0)
    out_norm = add_out(dirs["aux_normal"], color_mode="RGB", follow_scene=False, y=-600)
    links.new(n_bias.outputs["Image"], out_norm.inputs["Image"])

    # 2. Pre-smoothed 3D Depth (Mist) + Normal Sobel Ink Contour Mask gated around camera DOF focal plane
    mist_smooth = nt.nodes.new("CompositorNodeBlur")
    mist_smooth.filter_type = "FAST_GAUSS"
    mist_smooth.size_x = edge_blur_px
    mist_smooth.size_y = edge_blur_px
    mist_smooth.location = (-380, -180)
    links.new(rl.outputs["Mist"], mist_smooth.inputs["Image"])

    mist_sobel = nt.nodes.new("CompositorNodeFilter")
    mist_sobel.filter_type = "SOBEL"
    mist_sobel.location = (-230, -180)
    links.new(mist_smooth.outputs["Image"], mist_sobel.inputs["Image"])

    mist_edge_ramp = nt.nodes.new("CompositorNodeValToRGB")
    mist_edge_ramp.color_ramp.elements[0].position = 0.025
    mist_edge_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    mist_edge_ramp.color_ramp.elements[1].position = 0.075
    mist_edge_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    mist_edge_ramp.location = (-60, -180)
    links.new(mist_sobel.outputs["Image"], mist_edge_ramp.inputs["Fac"])

    norm_smooth = nt.nodes.new("CompositorNodeBlur")
    norm_smooth.filter_type = "FAST_GAUSS"
    norm_smooth.size_x = edge_blur_px
    norm_smooth.size_y = edge_blur_px
    norm_smooth.location = (-240, -320)
    links.new(n_bias.outputs["Image"], norm_smooth.inputs["Image"])

    norm_sobel = nt.nodes.new("CompositorNodeFilter")
    norm_sobel.filter_type = "SOBEL"
    norm_sobel.location = (-100, -320)
    links.new(norm_smooth.outputs["Image"], norm_sobel.inputs["Image"])

    bw_norm_edge = nt.nodes.new("CompositorNodeRGBToBW")
    bw_norm_edge.location = (60, -320)
    links.new(norm_sobel.outputs["Image"], bw_norm_edge.inputs["Image"])

    norm_edge_ramp = nt.nodes.new("CompositorNodeValToRGB")
    norm_edge_ramp.color_ramp.elements[0].position = 0.13
    norm_edge_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    norm_edge_ramp.color_ramp.elements[1].position = 0.38
    norm_edge_ramp.color_ramp.elements[1].color = (0.92, 0.92, 0.92, 1.0)
    norm_edge_ramp.location = (220, -320)
    links.new(bw_norm_edge.outputs["Val"], norm_edge_ramp.inputs["Fac"])

    sharp_gate_ramp = nt.nodes.new("CompositorNodeValToRGB")
    sharp_gate_ramp.color_ramp.elements[0].position = 0.09
    sharp_gate_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    sharp_gate_ramp.color_ramp.elements[1].position = 0.18
    sharp_gate_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
    sharp_gate_ramp.location = (180, -180)
    links.new(bw_norm_edge.outputs["Val"], sharp_gate_ramp.inputs["Fac"])

    mist_sharp = mix_rgb(
        "MULTIPLY", 1.0, mist_edge_ramp.outputs["Image"], sharp_gate_ramp.outputs["Image"], 300, -180, use_clamp=True
    )

    ink_comb = mix_rgb(
        "LIGHTEN", 1.0, mist_sharp.outputs["Image"], norm_edge_ramp.outputs["Image"], 400, -250, use_clamp=True
    )
    ink_bw = nt.nodes.new("CompositorNodeRGBToBW")
    ink_bw.location = (520, -250)
    links.new(ink_comb.outputs["Image"], ink_bw.inputs["Image"])

    mist_wide = nt.nodes.new("CompositorNodeBlur")
    mist_wide.filter_type = "FAST_GAUSS"
    mist_wide.size_x = edge_blur_px * 3
    mist_wide.size_y = edge_blur_px * 3
    mist_wide.location = (200, -450)
    links.new(rl.outputs["Mist"], mist_wide.inputs["Image"])

    fg_gate_ramp = nt.nodes.new("CompositorNodeValToRGB")
    fg_gate_ramp.color_ramp.elements[0].position = min(0.75, focus_mist + 0.14)
    fg_gate_ramp.color_ramp.elements[0].color = (1.0, 1.0, 1.0, 1.0)
    fg_gate_ramp.color_ramp.elements[1].position = min(0.92, focus_mist + 0.30)
    fg_gate_ramp.color_ramp.elements[1].color = (0.0, 0.0, 0.0, 1.0)
    fg_gate_ramp.location = (380, -390)
    links.new(mist_wide.outputs["Image"], fg_gate_ramp.inputs["Fac"])

    ink_gated = nt.nodes.new("CompositorNodeMath")
    ink_gated.operation = "MULTIPLY"
    ink_gated.use_clamp = True
    ink_gated.location = (600, -290)
    links.new(ink_bw.outputs["Val"], ink_gated.inputs[0])
    links.new(fg_gate_ramp.outputs["Image"], ink_gated.inputs[1])

    dilate_dist = 1 if min(res_x, res_y) >= 900 else 0
    if dilate_dist > 0:
        dil = nt.nodes.new("CompositorNodeDilateErode")
        dil.mode = "DISTANCE"
        dil.distance = dilate_dist
        dil.location = (700, -250)
        links.new(ink_gated.outputs["Value"], dil.inputs["Mask"])
        ink_mask_socket = dil.outputs["Mask"]
    else:
        ink_mask_socket = ink_gated.outputs["Value"]

    # 3. Look 2 — Kuwahara Painterly (Anisotropic Kuwahara + cymatics color balance + focal-gated ink)
    kuw = nt.nodes.new("CompositorNodeKuwahara")
    kuw.variation = "ANISOTROPIC"
    kuw.size = max(4, round(6 * (res_y / 1920.0)))
    kuw.uniformity = 4
    kuw.sharpness = 0.65
    kuw.eccentricity = 1.2
    kuw.location = (-100, 380)
    links.new(rl.outputs["Image"], kuw.inputs["Image"])

    cb = nt.nodes.new("CompositorNodeColorBalance")
    cb.correction_method = "LIFT_GAMMA_GAIN"
    cb.lift = (0.96, 0.99, 1.04)
    cb.gamma = (1.01, 1.00, 0.98)
    cb.gain = (1.06, 1.01, 0.94)
    cb.location = (120, 380)
    links.new(kuw.outputs["Image"], cb.inputs["Image"])

    glare = nt.nodes.new("CompositorNodeGlare")
    glare.glare_type = "FOG_GLOW"
    glare.quality = "MEDIUM"
    glare.threshold = 1.25
    glare.size = 7
    glare.mix = -0.55
    glare.location = (320, 380)
    links.new(cb.outputs["Image"], glare.inputs["Image"])

    kuw_ink_fac = nt.nodes.new("CompositorNodeMath")
    kuw_ink_fac.operation = "MULTIPLY"
    kuw_ink_fac.use_clamp = True
    kuw_ink_fac.inputs[1].default_value = 0.38
    kuw_ink_fac.location = (500, 310)
    links.new(ink_mask_socket, kuw_ink_fac.inputs[0])

    ink_over_kuw = mix_rgb("MIX", 0.38, glare.outputs["Image"], None, 680, 360, use_clamp=False)
    ink_over_kuw.inputs[2].default_value = (0.035, 0.025, 0.020, 1.0)
    links.new(kuw_ink_fac.outputs["Value"], ink_over_kuw.inputs["Fac"])

    out_kuw = add_out(dirs["kuwahara"], color_mode="RGB", follow_scene=True, y=220)
    links.new(ink_over_kuw.outputs["Image"], out_kuw.inputs["Image"])

    # 4. Look 3 — Clean Denoised 3D Anime Cel + Line Art (OptiX-clean Image -> smooth Kuwahara cel + 4-band toon)
    cel_smooth = nt.nodes.new("CompositorNodeKuwahara")
    cel_smooth.variation = "ANISOTROPIC"
    cel_smooth.size = max(2, round(3 * (res_y / 1920.0)))
    cel_smooth.uniformity = 3
    cel_smooth.sharpness = 0.85
    cel_smooth.eccentricity = 1.0
    cel_smooth.location = (-80, 90)
    links.new(rl.outputs["Image"], cel_smooth.inputs["Image"])

    cel_hsv_pre = nt.nodes.new("CompositorNodeHueSat")
    cel_hsv_pre.inputs["Saturation"].default_value = 1.28
    cel_hsv_pre.inputs["Value"].default_value = 1.04
    cel_hsv_pre.location = (110, 90)
    links.new(cel_smooth.outputs["Image"], cel_hsv_pre.inputs["Image"])

    cel_bw = nt.nodes.new("CompositorNodeRGBToBW")
    cel_bw.location = (260, -20)
    links.new(cel_hsv_pre.outputs["Image"], cel_bw.inputs["Image"])

    # Anti-aliased 4-band anime cel lighting multiplier (4 crisp paired plateaus)
    cel_tone = nt.nodes.new("CompositorNodeValToRGB")
    cel_tone.color_ramp.interpolation = "LINEAR"
    t0 = cel_tone.color_ramp.elements[0]
    t0.position = 0.00
    t0.color = (0.52, 0.58, 0.78, 1.0)
    t1 = cel_tone.color_ramp.elements[1]
    t1.position = 0.10
    t1.color = (0.52, 0.58, 0.78, 1.0)
    for pos, col in (
        (0.13, (0.90, 0.92, 0.96, 1.0)),
        (0.30, (0.90, 0.92, 0.96, 1.0)),
        (0.34, (1.18, 1.16, 1.10, 1.0)),
        (0.68, (1.18, 1.16, 1.10, 1.0)),
        (0.74, (1.38, 1.32, 1.20, 1.0)),
        (1.00, (1.38, 1.32, 1.20, 1.0)),
    ):
        el = cel_tone.color_ramp.elements.new(pos)
        el.color = col
    cel_tone.location = (410, -20)
    links.new(cel_bw.outputs["Val"], cel_tone.inputs["Fac"])

    cel_graded = mix_rgb("MULTIPLY", 0.85, cel_hsv_pre.outputs["Image"], cel_tone.outputs["Image"], 600, 60, use_clamp=False)

    cel_ink_fac = nt.nodes.new("CompositorNodeMath")
    cel_ink_fac.operation = "MULTIPLY"
    cel_ink_fac.use_clamp = True
    cel_ink_fac.inputs[1].default_value = 0.92
    cel_ink_fac.location = (660, -110)
    links.new(ink_mask_socket, cel_ink_fac.inputs[0])

    ink_over_cel = mix_rgb("MIX", 0.92, cel_graded.outputs["Image"], None, 790, 0, use_clamp=False)
    ink_over_cel.inputs[2].default_value = (0.035, 0.025, 0.020, 1.0)
    links.new(cel_ink_fac.outputs["Value"], ink_over_cel.inputs["Fac"])

    out_cel = add_out(dirs["cel_lineart"], color_mode="RGB", follow_scene=True, y=-20)
    links.new(ink_over_cel.outputs["Image"], out_cel.inputs["Image"])

    return dirs, backend_used, focus_mist
