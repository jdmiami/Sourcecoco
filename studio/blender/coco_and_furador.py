"""
Build and test-render a macro studio close-up of:
1) Exact Brazilian U-Gouge Furador de Coco (16.3 cm long, 8.0 cm T-handle, curved concave U-channel spear blade,
   flared neck, TIG-welded T-bar, and real 5 mm center hole — matched to IMG_0050/0051/0052).
2) Photoreal botanical young green coconut (3-lobed organic shape, cupped layered green-to-brown calyx rosette,
   matte-satin weathered rind with fibrous striations, brown wind-scuff marks, and dark lenticel freckles —
   matched to IMG_5081 & IMG_0050).
"""
import math
import os
import random
import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

AI_ASSETS_DIR = "/home/antigravity/sourcecoco_studio/ai_assets"


def load_hy3d_coconut(
    name,
    stem="miami_coconut_fresh",
    target_height=0.158,
    meat_mat=None,
    has_bore=False,
    hsv_hue=0.504,
    hsv_sat=1.14,
    hsv_val=0.86,
):
    """Load a Hunyuan3D-2.1 full-PBR 3D Miami coconut (.obj + Albedo + Roughness) normalized with base at z=0."""
    asset_dir = os.path.join(AI_ASSETS_DIR, stem)
    obj_path = os.path.join(asset_dir, f"{stem}.obj")

    root = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(root)

    before = set(bpy.data.objects)
    bpy.ops.wm.obj_import(filepath=obj_path)
    meshes = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    body = meshes[0]
    body.name = f"{name}_Body"
    set_smooth(body, 55.0)

    # Normalize to real-world target height (~15.8 cm including short stem), bottom resting at z=0, centered X/Y
    bpy.context.view_layer.update()
    pts = [body.matrix_world @ Vector(c) for c in body.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    sz = mx - mn
    sc = target_height / max(1e-6, sz.z)
    body.scale = (sc, sc, sc)
    bpy.context.view_layer.update()
    pts = [body.matrix_world @ Vector(c) for c in body.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    cx, cy = (mn.x + mx.x) * 0.5, (mn.y + mx.y) * 0.5
    body.location += Vector((-cx, -cy, -mn.z))
    bpy.ops.object.select_all(action="DESELECT")
    body.select_set(True)
    bpy.context.view_layer.objects.active = body
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    body.parent = root

    # Full PBR material from Hunyuan3D-2.1 baked Albedo + Roughness + tactile rind micro-bump (ZERO plastic coat!)
    mat_name = f"{stem}_CyclesPBR_{int(hsv_hue*1000)}_{int(hsv_sat*100)}_{int(hsv_val*100)}"
    mat = bpy.data.materials.get(mat_name)
    if mat is None:
        mat = bpy.data.materials.new(mat_name)
        mat.use_nodes = True
        nt = mat.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bsdf.inputs["Metallic"].default_value = 0.0
        set_bsdf(bsdf, "Specular", 0.30)
        set_bsdf(bsdf, "Coat", 0.02)
        set_bsdf(bsdf, "Coat Roughness", 0.45)
        set_bsdf(bsdf, "Subsurface", 0.03)
        set_bsdf(bsdf, "Subsurface Scale", 0.003)

        albedo = nt.nodes.new("ShaderNodeTexImage")
        albedo.image = bpy.data.images.load(os.path.join(asset_dir, f"{stem}.jpg"), check_existing=True)
        albedo.image.colorspace_settings.name = "sRGB"

        hsv = nt.nodes.new("ShaderNodeHueSaturation")
        hsv.inputs["Hue"].default_value = hsv_hue
        hsv.inputs["Saturation"].default_value = hsv_sat
        hsv.inputs["Value"].default_value = hsv_val
        nt.links.new(albedo.outputs["Color"], hsv.inputs["Color"])
        nt.links.new(hsv.outputs["Color"], bsdf.inputs["Base Color"])

        rough = nt.nodes.new("ShaderNodeTexImage")
        rough.image = bpy.data.images.load(os.path.join(asset_dir, f"{stem}_roughness.jpg"), check_existing=True)
        rough.image.colorspace_settings.name = "Non-Color"
        rmap = nt.nodes.new("ShaderNodeMapRange")
        rmap.inputs["From Min"].default_value = 0.0
        rmap.inputs["From Max"].default_value = 1.0
        rmap.inputs["To Min"].default_value = 0.46
        rmap.inputs["To Max"].default_value = 0.88
        nt.links.new(rough.outputs["Color"], rmap.inputs["Value"])
        nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

        bw = nt.nodes.new("ShaderNodeRGBToBW")
        nt.links.new(albedo.outputs["Color"], bw.inputs["Color"])
        bmp = nt.nodes.new("ShaderNodeBump")
        bmp.inputs["Strength"].default_value = 0.24
        bmp.inputs["Distance"].default_value = 0.0025
        nt.links.new(bw.outputs["Val"], bmp.inputs["Height"])
        nt.links.new(bmp.outputs["Normal"], bsdf.inputs["Normal"])

        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
        mat.diffuse_color = (0.24, 0.50, 0.11, 1.0) if "fresh" in stem else (0.45, 0.47, 0.14, 1.0)
        mat.roughness = 0.55

    body.data.materials.clear()
    body.data.materials.append(mat)

    bore_ring = None
    if has_bore and meat_mat is not None:
        bore_ring = build_recessed_bore_cavity(f"{name}_Bore", meat_mat, z_crown=target_height * 0.86)
        bore_ring.parent = root

    return root, bore_ring


def make_prunable_coconut_material(stem="miami_coconut_fresh", hsv_hue=0.504, hsv_sat=1.14, hsv_val=0.86):
    """Hunyuan3D-2.1 full-PBR Miami green coconut shader + exposed fibrous white-pith crown scar after flower prune."""
    asset_dir = os.path.join(AI_ASSETS_DIR, stem)
    mat_name = f"{stem}_HeroPrunable_CyclesPBR"
    existing = bpy.data.materials.get(mat_name)
    if existing is not None:
        return existing

    mat = bpy.data.materials.new(mat_name)
    mat.use_nodes = True
    mat.diffuse_color = (0.26, 0.54, 0.12, 1.0)
    mat.roughness = 0.55
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Metallic"].default_value = 0.0
    set_bsdf(bsdf, "Specular", 0.30)
    set_bsdf(bsdf, "Coat", 0.02)
    set_bsdf(bsdf, "Coat Roughness", 0.45)
    set_bsdf(bsdf, "Subsurface", 0.04)
    set_bsdf(bsdf, "Subsurface Scale", 0.003)

    albedo = nt.nodes.new("ShaderNodeTexImage")
    albedo.image = bpy.data.images.load(os.path.join(asset_dir, f"{stem}.jpg"), check_existing=True)
    albedo.image.colorspace_settings.name = "sRGB"

    hsv = nt.nodes.new("ShaderNodeHueSaturation")
    hsv.inputs["Hue"].default_value = hsv_hue
    hsv.inputs["Saturation"].default_value = hsv_sat
    hsv.inputs["Value"].default_value = hsv_val
    nt.links.new(albedo.outputs["Color"], hsv.inputs["Color"])

    rough_tex = nt.nodes.new("ShaderNodeTexImage")
    rough_tex.image = bpy.data.images.load(os.path.join(asset_dir, f"{stem}_roughness.jpg"), check_existing=True)
    rough_tex.image.colorspace_settings.name = "Non-Color"
    rmap = nt.nodes.new("ShaderNodeMapRange")
    rmap.inputs["From Min"].default_value = 0.0
    rmap.inputs["From Max"].default_value = 1.0
    rmap.inputs["To Min"].default_value = 0.46
    rmap.inputs["To Max"].default_value = 0.88
    nt.links.new(rough_tex.outputs["Color"], rmap.inputs["Value"])

    # Procedural jagged fibrous creamy-white crown scar (IMG_0053 step 2: "Na parte branca que aparece")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    x2 = nt.nodes.new("ShaderNodeMath"); x2.operation = "MULTIPLY"
    nt.links.new(sep.outputs["X"], x2.inputs[0]); nt.links.new(sep.outputs["X"], x2.inputs[1])
    y2 = nt.nodes.new("ShaderNodeMath"); y2.operation = "MULTIPLY"
    nt.links.new(sep.outputs["Y"], y2.inputs[0]); nt.links.new(sep.outputs["Y"], y2.inputs[1])
    r2 = nt.nodes.new("ShaderNodeMath"); r2.operation = "ADD"
    nt.links.new(x2.outputs["Value"], r2.inputs[0]); nt.links.new(y2.outputs["Value"], r2.inputs[1])
    rad = nt.nodes.new("ShaderNodeMath"); rad.operation = "SQRT"
    nt.links.new(r2.outputs["Value"], rad.inputs[0])

    # Jagged fibrous crown edge noise
    crown_noise = nt.nodes.new("ShaderNodeTexNoise")
    crown_noise.inputs["Scale"].default_value = 70.0
    crown_noise.inputs["Detail"].default_value = 8.0
    crown_noise.inputs["Roughness"].default_value = 0.72
    nt.links.new(tc.outputs["Object"], crown_noise.inputs["Vector"])

    n_off = nt.nodes.new("ShaderNodeMath")
    n_off.operation = "MULTIPLY_ADD"
    n_off.inputs[1].default_value = 0.0055
    nt.links.new(crown_noise.outputs["Fac"], n_off.inputs[0])
    nt.links.new(rad.outputs["Value"], n_off.inputs[2])

    z_gate = nt.nodes.new("ShaderNodeMapRange")
    z_gate.clamp = True
    z_gate.inputs["From Min"].default_value = 0.125
    z_gate.inputs["From Max"].default_value = 0.133
    nt.links.new(sep.outputs["Z"], z_gate.inputs["Value"])

    # Inner creamy-white coconut pith (radius <= ~0.022)
    white_rad = nt.nodes.new("ShaderNodeMapRange")
    white_rad.clamp = True
    white_rad.inputs["From Min"].default_value = 0.0235
    white_rad.inputs["From Max"].default_value = 0.0175
    nt.links.new(n_off.outputs["Value"], white_rad.inputs["Value"])

    white_mask = nt.nodes.new("ShaderNodeMath")
    white_mask.operation = "MULTIPLY"
    nt.links.new(white_rad.outputs["Result"], white_mask.inputs[0])
    nt.links.new(z_gate.outputs["Result"], white_mask.inputs[1])

    # Pale yellow-green scraped rind collar around the white crown (0.022..0.029)
    collar_rad = nt.nodes.new("ShaderNodeMapRange")
    collar_rad.clamp = True
    collar_rad.inputs["From Min"].default_value = 0.0295
    collar_rad.inputs["From Max"].default_value = 0.0220
    nt.links.new(n_off.outputs["Value"], collar_rad.inputs["Value"])

    collar_mask = nt.nodes.new("ShaderNodeMath")
    collar_mask.operation = "MULTIPLY"
    nt.links.new(collar_rad.outputs["Result"], collar_mask.inputs[0])
    nt.links.new(z_gate.outputs["Result"], collar_mask.inputs[1])

    # Subtle golden pith tone variation inside white zone
    pith_ramp = nt.nodes.new("ShaderNodeValToRGB")
    pith_ramp.color_ramp.elements[0].position = 0.30
    pith_ramp.color_ramp.elements[0].color = (0.79, 0.72, 0.53, 1.0)
    pith_ramp.color_ramp.elements[1].position = 0.68
    pith_ramp.color_ramp.elements[1].color = (0.93, 0.90, 0.79, 1.0)
    nt.links.new(crown_noise.outputs["Fac"], pith_ramp.inputs["Fac"])

    mix_collar = nt.nodes.new("ShaderNodeMix")
    mix_collar.data_type = "RGBA"
    mix_collar.inputs[7].default_value = (0.45, 0.49, 0.14, 1.0)
    nt.links.new(collar_mask.outputs["Value"], mix_collar.inputs["Factor"])
    nt.links.new(hsv.outputs["Color"], mix_collar.inputs[6])

    mix_white = nt.nodes.new("ShaderNodeMix")
    mix_white.data_type = "RGBA"
    nt.links.new(white_mask.outputs["Value"], mix_white.inputs["Factor"])
    nt.links.new(mix_collar.outputs[2], mix_white.inputs[6])
    nt.links.new(pith_ramp.outputs["Color"], mix_white.inputs[7])
    nt.links.new(mix_white.outputs[2], bsdf.inputs["Base Color"])

    # Damp fibrous pith roughness ~0.62
    mix_r = nt.nodes.new("ShaderNodeMix")
    mix_r.data_type = "FLOAT"
    mix_r.inputs[3].default_value = 0.62
    nt.links.new(white_mask.outputs["Value"], mix_r.inputs["Factor"])
    nt.links.new(rmap.outputs["Result"], mix_r.inputs[2])
    nt.links.new(mix_r.outputs[0], bsdf.inputs["Roughness"])

    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(albedo.outputs["Color"], bw.inputs["Color"])
    bmp = nt.nodes.new("ShaderNodeBump")
    bmp.inputs["Strength"].default_value = 0.24
    bmp.inputs["Distance"].default_value = 0.0025
    nt.links.new(bw.outputs["Val"], bmp.inputs["Height"])

    bmp_pith = nt.nodes.new("ShaderNodeBump")
    bmp_pith.inputs["Strength"].default_value = 0.20
    bmp_pith.inputs["Distance"].default_value = 0.0018
    nt.links.new(crown_noise.outputs["Fac"], bmp_pith.inputs["Height"])
    nt.links.new(bmp.outputs["Normal"], bmp_pith.inputs["Normal"])
    nt.links.new(bmp_pith.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def build_recessed_bore_cavity(name="Hero_Bore", meat_mat=None, z_crown=0.1368):
    """Flush creamy-white circular bore rim + dark core well positioned cleanly above body cap (no occlusion)."""
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.0102, minor_radius=0.0028,
        major_segments=36, minor_segments=14,
        location=(0.0, 0.0, z_crown + 0.0018)
    )
    bore_ring = bpy.context.active_object
    bore_ring.name = f"{name}_WhiteMeatRim"
    for v in bore_ring.data.vertices:
        ang = math.atan2(v.co.y, v.co.x)
        r_rip = 1.0 + 0.045 * math.sin(6.0 * ang) + 0.025 * math.cos(11.0 * ang)
        v.co.x *= r_rip
        v.co.y *= r_rip
    if meat_mat is not None:
        bore_ring.data.materials.append(meat_mat)
    set_smooth(bore_ring, 45.0)

    # Dark inner bore opening slightly above z_crown body surface so circular dark hole reads sharply from all angles
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.0088, depth=0.0016, location=(0.0, 0.0, -0.0005))
    cavity = bpy.context.active_object
    cavity.name = f"{name}_BoreCavity"
    dark_mat = bpy.data.materials.new(f"{name}_CavityDark")
    dark_mat.use_nodes = True
    dark_bsdf = dark_mat.node_tree.nodes["Principled BSDF"]
    dark_bsdf.inputs["Base Color"].default_value = (0.008, 0.006, 0.004, 1.0)
    dark_bsdf.inputs["Roughness"].default_value = 0.92
    set_bsdf(dark_bsdf, "Specular", 0.08)
    dark_mat.diffuse_color = (0.02, 0.016, 0.012, 1.0)
    cavity.data.materials.append(dark_mat)
    cavity.parent = bore_ring
    return bore_ring


def build_coco_flower_cap(name="Coco_Flower_Cap", calyx_mat=None, meat_mat=None, seed=7):
    """
    Prunable 3D coconut flower (overlapping cupped 2-tier calyx rosette + woody stem twig + fibrous underside)
    whose local origin (0,0,0) sits flush on the Hero_Coconut crown shoulder so it levers & pops off cleanly!
    """
    if calyx_mat is None:
        calyx_mat = make_botanical_calyx_material(f"{name}_CalyxMat")
    if meat_mat is None:
        meat_mat = make_conical_cork_material(f"{name}_PithBase")

    rng = random.Random(seed)
    root = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(root)

    bm_c = bmesh.new()
    tiers = [
        (5, 0.0265, 0.0190, 0.0018, 0.15, 0.0032),  # 5 broad outer bracts curving smoothly over crown
        (3, 0.0175, 0.0140, 0.0046, 0.72, 0.0034),  # 3 tight inner bracts around stem base
    ]
    for n_bracts, r_len, r_wid, z_top, ang_off, thick in tiers:
        for k in range(n_bracts):
            ang = ang_off + k * (2.0 * math.pi / n_bracts) + rng.uniform(-0.14, 0.14)
            ca, sa = math.cos(ang), math.sin(ang)
            tx, ty = -sa, ca
            nu, nv = 6, 5
            top_grid, bot_grid = [], []
            for iu in range(nu + 1):
                u = iu / nu
                rr = 0.0042 + u * r_len
                w_env = r_wid * math.sin(max(0.08, u) * math.pi * 0.85) * (0.55 + 0.55 * u)
                z_hug = z_top - 0.0105 * (u ** 1.85) + 0.0018 * math.sin(u * math.pi)
                row_t, row_b = [], []
                for iv in range(nv + 1):
                    v_par = (iv / nv) * 2.0 - 1.0
                    cup = -0.0020 * (v_par ** 2) * u
                    edge_jag = 0.0016 * math.sin(v_par * 5.0 + k * 2.1) * (u ** 2)
                    px = (rr + edge_jag) * ca + (v_par * w_env) * tx
                    py = (rr + edge_jag) * sa + (v_par * w_env) * ty
                    pz = z_hug + cup
                    t_local = thick * (1.0 - 0.62 * (u ** 1.3))
                    row_t.append(bm_c.verts.new((px, py, pz + t_local)))
                    row_b.append(bm_c.verts.new((px, py, pz)))
                top_grid.append(row_t)
                bot_grid.append(row_b)

            for iu in range(nu):
                for iv in range(nv):
                    bm_c.faces.new((top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1]))
                    bm_c.faces.new((bot_grid[iu][iv], bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv]))
            for iv in range(nv):
                bm_c.faces.new((top_grid[nu][iv], bot_grid[nu][iv], bot_grid[nu][iv + 1], top_grid[nu][iv + 1]))
            for iu in range(nu):
                bm_c.faces.new((top_grid[iu][0], bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0]))
                bm_c.faces.new((top_grid[iu][nv], top_grid[iu + 1][nv], bot_grid[iu + 1][nv], bot_grid[iu][nv]))

    # Natural slightly curved woody stem stub rising upward out of calyx center
    prev_ring = None
    stem_steps = 7
    for s in range(stem_steps + 1):
        t = s / stem_steps
        sx = 0.0045 * (t ** 1.4)
        sy = -0.0022 * (t ** 1.3)
        sz = 0.0025 + t * 0.0195
        sr = 0.0066 * (1.0 - 0.24 * t)
        ring = [bm_c.verts.new((sx + sr * math.cos(2 * math.pi * i / 12),
                                sy + sr * math.sin(2 * math.pi * i / 12), sz)) for i in range(12)]
        if prev_ring is not None:
            for i in range(12):
                inext = (i + 1) % 12
                bm_c.faces.new((prev_ring[i], prev_ring[inext], ring[inext], ring[i]))
        prev_ring = ring
    bm_c.faces.new(prev_ring)

    bmesh.ops.recalc_face_normals(bm_c, faces=bm_c.faces)
    me_c = bpy.data.meshes.new(f"{name}_Mesh")
    bm_c.to_mesh(me_c)
    bm_c.free()

    cap_obj = bpy.data.objects.new(f"{name}_BracRosette", me_c)
    bpy.context.scene.collection.objects.link(cap_obj)
    cap_obj.data.materials.append(calyx_mat)
    set_smooth(cap_obj, 50.0)
    cap_obj.parent = root

    # Fresh pruned pale-pith underside disc so flying/table-resting flower cap is watertight
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.0175, depth=0.0024, location=(0.0, 0.0, 0.0012))
    under = bpy.context.active_object
    under.name = f"{name}_CutUnderside"
    under.data.materials.append(meat_mat)
    set_smooth(under, 45.0)
    under.parent = root

    return root


def make_conical_cork_material(name="Conical_Cork_Pith"):
    """Creamy-white coconut meat warming gently toward golden-tan fibrous pith at the tapered tip."""
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.94, 0.90, 0.78, 1.0)
    mat.roughness = 0.36
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.42
    set_bsdf(bsdf, "Subsurface", 0.28)
    set_bsdf(bsdf, "Subsurface Scale", 0.003)
    set_bsdf(bsdf, "Coat", 0.14)
    set_bsdf(bsdf, "Coat Roughness", 0.25)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 95.0
    noise.inputs["Detail"].default_value = 8.0
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])

    z_grad = nt.nodes.new("ShaderNodeMapRange")
    z_grad.clamp = True
    z_grad.inputs["From Min"].default_value = 0.004
    z_grad.inputs["From Max"].default_value = 0.038
    nt.links.new(sep.outputs["Z"], z_grad.inputs["Value"])

    # Combine vertical position + fibrous noise
    comb = nt.nodes.new("ShaderNodeMath")
    comb.operation = "MULTIPLY_ADD"
    comb.inputs[1].default_value = 0.78
    nt.links.new(z_grad.outputs["Result"], comb.inputs[0])
    n_mul = nt.nodes.new("ShaderNodeMath")
    n_mul.operation = "MULTIPLY"
    n_mul.inputs[1].default_value = 0.22
    nt.links.new(noise.outputs["Fac"], n_mul.inputs[0])
    nt.links.new(n_mul.outputs["Value"], comb.inputs[2])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.15
    ramp.color_ramp.elements[0].color = (0.76, 0.62, 0.36, 1.0)  # golden-tan coir tip
    e_mid = ramp.color_ramp.elements.new(0.45)
    e_mid.color = (0.91, 0.87, 0.72, 1.0)
    ramp.color_ramp.elements[2].position = 0.82
    ramp.color_ramp.elements[2].color = (0.96, 0.94, 0.87, 1.0)  # creamy white coconut crown flesh
    nt.links.new(comb.outputs["Value"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.22
    bump.inputs["Distance"].default_value = 0.0012
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def build_conical_cork(name="Coconut_Conical_Cork", cork_mat=None):
    """
    Shape-matched tapered conical-ogive coconut core plug (matches the curved spear blade inner profile of
    build_brazilian_furador(): z=0.0 pointed tip -> z=0.044m chamfered crown top, nested flush inside U-gouge!).
    """
    if cork_mat is None:
        cork_mat = make_conical_cork_material("Conical_Cork_Pith")

    root = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(root)

    bm = bmesh.new()
    # Profile exactly follows the inner channel envelope of the first 48mm of build_brazilian_furador()
    profile = [
        (0.0000, 0.0006),
        (0.0025, 0.0016),
        (0.0080, 0.0028),
        (0.0155, 0.0044),
        (0.0245, 0.0061),
        (0.0340, 0.0077),
        (0.0420, 0.0089),
        (0.0465, 0.0094),
        (0.0480, 0.0086),
    ]
    n_seg = 28
    rings = []
    for z, r in profile:
        ring = []
        for i in range(n_seg):
            ang = 2.0 * math.pi * i / n_seg
            # Subtle helical shear ripple so the bored cork feels organic and hand-twisted
            rip = 1.0 + 0.032 * math.cos(3.0 * ang + z * 95.0)
            rr = r * rip
            ring.append(bm.verts.new((rr * math.cos(ang), rr * math.sin(ang), z)))
        rings.append(ring)

    for j in range(len(rings) - 1):
        for i in range(n_seg):
            inext = (i + 1) % n_seg
            bm.faces.new((rings[j][i], rings[j][inext], rings[j + 1][inext], rings[j + 1][i]))

    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()

    cork_obj = bpy.data.objects.new(f"{name}_MeshObj", me)
    bpy.context.scene.collection.objects.link(cork_obj)
    cork_obj.data.materials.append(cork_mat)
    set_smooth(cork_obj, 50.0)
    cork_obj.parent = root
    return root


def load_prunable_hero_coconut(
    name="Hero_Coconut",
    stem="miami_coconut_fresh",
    target_height=0.158,
    meat_mat=None,
    calyx_mat=None,
):
    """
    Load the Hunyuan3D-2.1 full-PBR hero coconut with its top stem smoothly domed/pruned beneath a separate
    Coco_Flower_Cap rigid body, exposing a creamy-white fibrous crown patch once the Furador pops the flower off!
    Returns (hero_coco_root, bore_ring, flower_cap).
    """
    asset_dir = os.path.join(AI_ASSETS_DIR, stem)
    obj_path = os.path.join(asset_dir, f"{stem}.obj")

    root = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(root)

    before = set(bpy.data.objects)
    bpy.ops.wm.obj_import(filepath=obj_path)
    meshes = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    body = meshes[0]
    body.name = f"{name}_Body"
    set_smooth(body, 55.0)

    bpy.context.view_layer.update()
    pts = [body.matrix_world @ Vector(c) for c in body.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    sc = target_height / max(1e-6, (mx - mn).z)
    body.scale = (sc, sc, sc)
    bpy.context.view_layer.update()
    pts = [body.matrix_world @ Vector(c) for c in body.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    body.location += Vector((-(mn.x + mx.x) * 0.5, -(mn.y + mx.y) * 0.5, -mn.z))
    bpy.ops.object.select_all(action="DESELECT")
    body.select_set(True)
    bpy.context.view_layer.objects.active = body
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Gently flatten/dome out the baked stem stub above z = 0.1365 - 2.3*(x^2+y^2) so the flower cap swaps seamlessly
    bm = bmesh.new()
    bm.from_mesh(body.data)
    top_verts = []
    for v in bm.verts:
        r2 = v.co.x * v.co.x + v.co.y * v.co.y
        z_cap = 0.1368 - 2.2 * r2
        if v.co.z > z_cap:
            v.co.z = z_cap
            top_verts.append(v)
        elif v.co.z > 0.128 and r2 < 0.0012:
            top_verts.append(v)
    if top_verts:
        bmesh.ops.smooth_vert(bm, verts=top_verts, factor=0.55, use_axis_x=False, use_axis_y=False, use_axis_z=True)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(body.data)
    bm.free()

    body.parent = root
    hero_mat = make_prunable_coconut_material(stem=stem)
    body.data.materials.clear()
    body.data.materials.append(hero_mat)

    bore_ring = build_recessed_bore_cavity(name, meat_mat=meat_mat, z_crown=0.1364)
    bore_ring.parent = root

    flower_cap = build_coco_flower_cap("Coco_Flower_Cap", calyx_mat=calyx_mat)
    return root, bore_ring, flower_cap


def set_bsdf(bsdf, name, value):
    aliases = {
        "Transmission": ["Transmission Weight", "Transmission"],
        "Coat": ["Coat Weight", "Clearcoat"],
        "Coat Roughness": ["Coat Roughness", "Clearcoat Roughness"],
        "Subsurface": ["Subsurface Weight", "Subsurface"],
        "Subsurface Scale": ["Subsurface Scale"],
        "Specular": ["Specular IOR Level", "Specular"],
    }
    for cand in aliases.get(name, [name]):
        if cand in bsdf.inputs:
            bsdf.inputs[cand].default_value = value
            return


def set_smooth(obj, angle_deg=40.0):
    if obj.type != "MESH" or not obj.data:
        return
    for p in obj.data.polygons:
        p.use_smooth = True
    if hasattr(obj.data, "use_auto_smooth"):
        obj.data.use_auto_smooth = True
        obj.data.auto_smooth_angle = math.radians(angle_deg)


def make_photoreal_coconut_material(name="Botanical_Green_Coconut", seed=0.0, ripeness=0.0):
    """
    Professional botanical young green coconut shader matched to IMG_5081.jpeg & IMG_0050.jpeg:
    - ZERO plastic mirror clearcoat; natural matte-satin waxy plant epidermis (roughness 0.50-0.80)
    - Pole-to-pole botanical hue gradient (pale yellow-green crown -> rich olive-chartreuse body)
    - Fine vertical fibrous skin striations
    - Natural brown wind-rub scuff streaks & irregular tan patches
    - Tiny dark-brown organic lenticel freckles & subtle pale surface bloom
    """
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Specular", 0.32)
    set_bsdf(bsdf, "Coat", 0.04)          # barely perceptible natural cuticle wax, NEVER plastic!
    set_bsdf(bsdf, "Coat Roughness", 0.42)
    set_bsdf(bsdf, "Subsurface", 0.04)
    set_bsdf(bsdf, "Subsurface Scale", 0.004)

    tc = nt.nodes.new("ShaderNodeTexCoord")

    # Seed offset so every coconut is organically unique
    mp_seed = nt.nodes.new("ShaderNodeMapping")
    mp_seed.inputs["Location"].default_value = (seed * 3.7, seed * 5.3, seed * 2.1)
    nt.links.new(tc.outputs["Object"], mp_seed.inputs["Vector"])

    # Separate Z (normalized 0 at bottom -> 0.15 at crown) for botanical crown/tip gradient
    sep_z = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep_z.inputs["Vector"])
    z_norm = nt.nodes.new("ShaderNodeMapRange")
    z_norm.clamp = True
    z_norm.inputs["From Min"].default_value = 0.0
    z_norm.inputs["From Max"].default_value = 0.145
    nt.links.new(sep_z.outputs["Z"], z_norm.inputs["Value"])

    # 1. Broad botanical mottling (sun-ripened chartreuse-olive variations like IMG_5081)
    macro_noise = nt.nodes.new("ShaderNodeTexNoise")
    macro_noise.inputs["Scale"].default_value = 9.0
    macro_noise.inputs["Detail"].default_value = 7.0
    macro_noise.inputs["Roughness"].default_value = 0.65
    nt.links.new(mp_seed.outputs["Vector"], macro_noise.inputs["Vector"])

    # Combine vertical botanical gradient + macro mottling
    grad_mix = nt.nodes.new("ShaderNodeMath")
    grad_mix.operation = "MULTIPLY_ADD"
    grad_mix.inputs[1].default_value = 0.38
    nt.links.new(z_norm.outputs["Result"], grad_mix.inputs[0])
    nt.links.new(macro_noise.outputs["Fac"], grad_mix.inputs[2])

    base_ramp = nt.nodes.new("ShaderNodeValToRGB")
    # Rich natural Miami green coconut palette (matched to IMG_5081 & IMG_0050)
    r_shift = ripeness * 0.045
    base_ramp.color_ramp.elements[0].position = 0.22
    base_ramp.color_ramp.elements[0].color = (0.062 + r_shift, 0.135, 0.014, 1.0)  # deep botanical olive green
    e1 = base_ramp.color_ramp.elements.new(0.54)
    e1.color = (0.135 + r_shift, 0.225, 0.022, 1.0)  # authentic fresh Miami green coconut
    e2 = base_ramp.color_ramp.elements.new(0.80)
    e2.color = (0.245 + r_shift, 0.305, 0.040, 1.0)  # sun-warmed chartreuse shoulder
    base_ramp.color_ramp.elements[3].position = 0.96
    base_ramp.color_ramp.elements[3].color = (0.35, 0.35, 0.085, 1.0)  # pale yellow-green crown
    nt.links.new(grad_mix.outputs["Value"], base_ramp.inputs["Fac"])

    # 2. Longitudinal fibrous striations (stretched vertically along Z)
    mp_fib = nt.nodes.new("ShaderNodeMapping")
    mp_fib.inputs["Scale"].default_value = (44.0, 44.0, 5.2)
    mp_fib.inputs["Location"].default_value = (seed * 2.3, seed * 4.1, 0.0)
    nt.links.new(tc.outputs["Object"], mp_fib.inputs["Vector"])

    fib_noise = nt.nodes.new("ShaderNodeTexNoise")
    fib_noise.inputs["Scale"].default_value = 3.4
    fib_noise.inputs["Detail"].default_value = 10.0
    fib_noise.inputs["Roughness"].default_value = 0.74
    nt.links.new(mp_fib.outputs["Vector"], fib_noise.inputs["Vector"])

    fib_mix = nt.nodes.new("ShaderNodeMix")
    fib_mix.data_type = "RGBA"
    fib_mix.blend_type = "MULTIPLY"
    fib_mix.inputs["Factor"].default_value = 0.28
    nt.links.new(base_ramp.outputs["Color"], fib_mix.inputs[6])
    fib_ramp = nt.nodes.new("ShaderNodeValToRGB")
    fib_ramp.color_ramp.elements[0].position = 0.28
    fib_ramp.color_ramp.elements[0].color = (0.60, 0.58, 0.44, 1.0)
    fib_ramp.color_ramp.elements[1].position = 0.72
    fib_ramp.color_ramp.elements[1].color = (1.0, 1.0, 0.95, 1.0)
    nt.links.new(fib_noise.outputs["Fac"], fib_ramp.inputs["Fac"])
    nt.links.new(fib_ramp.outputs["Color"], fib_mix.inputs[7])

    # 3. Natural brown wind-rub scuff marks & dry tan patches (clearly readable like IMG_5081 & IMG_0050!)
    mp_scuff = nt.nodes.new("ShaderNodeMapping")
    mp_scuff.inputs["Scale"].default_value = (14.0, 14.0, 6.0)
    mp_scuff.inputs["Location"].default_value = (seed * 7.1 + 1.4, seed * 3.2, seed * 1.9)
    nt.links.new(tc.outputs["Object"], mp_scuff.inputs["Vector"])

    scuff_noise = nt.nodes.new("ShaderNodeTexNoise")
    scuff_noise.inputs["Scale"].default_value = 2.5
    scuff_noise.inputs["Detail"].default_value = 12.0
    scuff_noise.inputs["Roughness"].default_value = 0.78
    scuff_noise.inputs["Distortion"].default_value = 1.6
    nt.links.new(mp_scuff.outputs["Vector"], scuff_noise.inputs["Vector"])

    scuff_mask = nt.nodes.new("ShaderNodeValToRGB")
    scuff_mask.color_ramp.elements[0].position = 0.56
    scuff_mask.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    scuff_mask.color_ramp.elements[1].position = 0.69
    scuff_mask.color_ramp.elements[1].color = (0.86, 0.86, 0.86, 1.0)
    nt.links.new(scuff_noise.outputs["Fac"], scuff_mask.inputs["Fac"])

    scuff_mix = nt.nodes.new("ShaderNodeMix")
    scuff_mix.data_type = "RGBA"
    scuff_mix.inputs[7].default_value = (0.135, 0.085, 0.026, 1.0)  # dry weathered tropical husk brown
    nt.links.new(scuff_mask.outputs["Color"], scuff_mix.inputs["Factor"])
    nt.links.new(fib_mix.outputs[2], scuff_mix.inputs[6])

    # 4. Fine organic dark-brown lenticel freckles & tiny speckles (exact detail from IMG_0050.jpeg!)
    vor_speck = nt.nodes.new("ShaderNodeTexVoronoi")
    vor_speck.inputs["Scale"].default_value = 135.0
    nt.links.new(mp_seed.outputs["Vector"], vor_speck.inputs["Vector"])

    speck_cluster = nt.nodes.new("ShaderNodeTexNoise")
    speck_cluster.inputs["Scale"].default_value = 16.0
    speck_cluster.inputs["Detail"].default_value = 4.0
    nt.links.new(mp_seed.outputs["Vector"], speck_cluster.inputs["Vector"])

    speck_ramp = nt.nodes.new("ShaderNodeValToRGB")
    speck_ramp.color_ramp.elements[0].position = 0.0
    speck_ramp.color_ramp.elements[0].color = (1.0, 1.0, 1.0, 1.0)
    speck_ramp.color_ramp.elements[1].position = 0.17
    speck_ramp.color_ramp.elements[1].color = (0.0, 0.0, 0.0, 1.0)
    nt.links.new(vor_speck.outputs["Distance"], speck_ramp.inputs["Fac"])

    speck_gate = nt.nodes.new("ShaderNodeMath")
    speck_gate.operation = "MULTIPLY"
    nt.links.new(speck_ramp.outputs["Color"], speck_gate.inputs[0])
    clust_ramp = nt.nodes.new("ShaderNodeValToRGB")
    clust_ramp.color_ramp.elements[0].position = 0.40
    clust_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    clust_ramp.color_ramp.elements[1].position = 0.68
    clust_ramp.color_ramp.elements[1].color = (0.85, 0.85, 0.85, 1.0)
    nt.links.new(speck_cluster.outputs["Fac"], clust_ramp.inputs["Fac"])
    nt.links.new(clust_ramp.outputs["Color"], speck_gate.inputs[1])

    speck_mix = nt.nodes.new("ShaderNodeMix")
    speck_mix.data_type = "RGBA"
    speck_mix.inputs[7].default_value = (0.045, 0.028, 0.009, 1.0)  # deep botanical freckle brown
    nt.links.new(speck_gate.outputs["Value"], speck_mix.inputs["Factor"])
    nt.links.new(scuff_mix.outputs[2], speck_mix.inputs[6])

    # 5. Subtle pale dusty-chalky surface bloom (breaks up any CG uniformity, very visible in IMG_5081!)
    bloom_noise = nt.nodes.new("ShaderNodeTexNoise")
    bloom_noise.inputs["Scale"].default_value = 14.0
    bloom_noise.inputs["Detail"].default_value = 6.0
    nt.links.new(mp_seed.outputs["Vector"], bloom_noise.inputs["Vector"])
    bloom_ramp = nt.nodes.new("ShaderNodeValToRGB")
    bloom_ramp.color_ramp.elements[0].position = 0.56
    bloom_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    bloom_ramp.color_ramp.elements[1].position = 0.84
    bloom_ramp.color_ramp.elements[1].color = (0.20, 0.20, 0.20, 1.0)
    nt.links.new(bloom_noise.outputs["Fac"], bloom_ramp.inputs["Fac"])

    final_col = nt.nodes.new("ShaderNodeMix")
    final_col.data_type = "RGBA"
    final_col.inputs[7].default_value = (0.48, 0.50, 0.34, 1.0)  # soft dusty pale bloom
    nt.links.new(bloom_ramp.outputs["Color"], final_col.inputs["Factor"])
    nt.links.new(speck_mix.outputs[2], final_col.inputs[6])
    nt.links.new(final_col.outputs[2], bsdf.inputs["Base Color"])

    # 6. Realistic matte-satin organic roughness (0.50 on clean rind -> 0.88 on dry brown scuffs!)
    r_base = nt.nodes.new("ShaderNodeMapRange")
    r_base.inputs["From Min"].default_value = 0.25
    r_base.inputs["From Max"].default_value = 0.78
    r_base.inputs["To Min"].default_value = 0.48
    r_base.inputs["To Max"].default_value = 0.70
    nt.links.new(fib_noise.outputs["Fac"], r_base.inputs["Value"])

    r_scuff = nt.nodes.new("ShaderNodeMath")
    r_scuff.operation = "MULTIPLY_ADD"
    r_scuff.inputs[1].default_value = 0.24
    nt.links.new(scuff_mask.outputs["Color"], r_scuff.inputs[0])
    nt.links.new(r_base.outputs["Result"], r_scuff.inputs[2])
    nt.links.new(r_scuff.outputs["Value"], bsdf.inputs["Roughness"])

    # 7. Multi-scale botanical bump (macro organic waviness + fine vertical fibers + rough scuffs)
    bump_fib = nt.nodes.new("ShaderNodeBump")
    bump_fib.inputs["Strength"].default_value = 0.22
    bump_fib.inputs["Distance"].default_value = 0.0022
    nt.links.new(fib_noise.outputs["Fac"], bump_fib.inputs["Height"])

    bump_scuff = nt.nodes.new("ShaderNodeBump")
    bump_scuff.inputs["Strength"].default_value = 0.38
    bump_scuff.inputs["Distance"].default_value = 0.0030
    nt.links.new(scuff_mask.outputs["Color"], bump_scuff.inputs["Height"])
    nt.links.new(bump_fib.outputs["Normal"], bump_scuff.inputs["Normal"])
    nt.links.new(bump_scuff.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_botanical_calyx_material(name="Botanical_Calyx"):
    """Organic green-to-weathered-brown overlapping coconut calyx bracts (matched to IMG_5081 & IMG_5072)."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.28, 0.22, 0.08, 1.0)
    mat.roughness = 0.78
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.78
    set_bsdf(bsdf, "Specular", 0.25)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    # Radial distance from center stem drives green base -> dry cinnamon-brown outer edge!
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    x2 = nt.nodes.new("ShaderNodeMath"); x2.operation = "MULTIPLY"
    nt.links.new(sep.outputs["X"], x2.inputs[0]); nt.links.new(sep.outputs["X"], x2.inputs[1])
    y2 = nt.nodes.new("ShaderNodeMath"); y2.operation = "MULTIPLY"
    nt.links.new(sep.outputs["Y"], y2.inputs[0]); nt.links.new(sep.outputs["Y"], y2.inputs[1])
    r2 = nt.nodes.new("ShaderNodeMath"); r2.operation = "ADD"
    nt.links.new(x2.outputs["Value"], r2.inputs[0]); nt.links.new(y2.outputs["Value"], r2.inputs[1])
    rad = nt.nodes.new("ShaderNodeMath"); rad.operation = "SQRT"
    nt.links.new(r2.outputs["Value"], rad.inputs[0])

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 55.0
    noise.inputs["Detail"].default_value = 9.0
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])

    # Combine radius + woody fibrous noise
    mix_f = nt.nodes.new("ShaderNodeMath")
    mix_f.operation = "MULTIPLY_ADD"
    mix_f.inputs[1].default_value = 24.0
    nt.links.new(rad.outputs["Value"], mix_f.inputs[0])
    nt.links.new(noise.outputs["Fac"], mix_f.inputs[2])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.45
    ramp.color_ramp.elements[0].color = (0.14, 0.20, 0.032, 1.0)   # fleshy olive-green base
    e1 = ramp.color_ramp.elements.new(0.80)
    e1.color = (0.19, 0.13, 0.042, 1.0)                            # woody tan mid-bract
    ramp.color_ramp.elements[2].position = 1.0
    ramp.color_ramp.elements[2].color = (0.095, 0.055, 0.020, 1.0) # dry dark weathered edge
    nt.links.new(mix_f.outputs["Value"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.45
    bump.inputs["Distance"].default_value = 0.0025
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def build_realistic_coconut(name, skin_mat, calyx_mat, meat_mat=None, has_bore=False, seed=0):
    """
    Authentic Miami green young coconut geometry (matched to IMG_5081, IMG_5071, IMG_5072):
    - Distinctive 3-sided rounded triangular cross-section (3 soft ridges + subtle valleys)
    - Broad flattened crown shoulder tapering down to a gently pinched 3-lobed bottom tip
    - Cupped, overlapping organic rosette of calyx bracts hugging the crown shoulder + woody stalk
    """
    rng = random.Random(seed + 17)
    root = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(root)

    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=64, v_segments=40, radius=1.0)
    phase3 = rng.uniform(0.0, 2.0 * math.pi)
    for v in bm.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        theta = math.atan2(y, x)
        # Signature 3-faceted rounded triangular ridge profile of real Cocos nucifera!
        # Strongest in middle & lower taper, softening at the broad crown shoulder
        ridge_env = math.pow(max(0.0, 1.0 - z * z), 0.7) * (0.75 + 0.35 * max(0.0, -z))
        lobe3 = 1.0 + 0.068 * ridge_env * math.cos(3.0 * theta + phase3)
        asym = 1.0 + 0.018 * math.sin(2.0 * theta + phase3 * 0.7)
        # Broad shoulder (z > 0), tapered rounded-triangular base (z < 0)
        if z >= 0.0:
            # Slightly flattened broad top crown around calyx
            profile_r = 1.0 - 0.04 * (z ** 2)
            z_shaped = 0.88 * z + 0.12 * math.sin(z * math.pi * 0.5)
            # Subtle dimple right under calyx at top pole
            if z > 0.88:
                z_shaped -= 0.035 * ((z - 0.88) / 0.12) ** 2
        else:
            # Classic coconut gentle lower taper to a softly pinched 3-lobed blossom tip
            nz = -z
            profile_r = 1.0 - 0.20 * (nz ** 1.65)
            z_shaped = -1.04 * (nz ** 0.96)
            # Subtle pinched umbilicus dimple at very bottom
            if nz > 0.90:
                z_shaped += 0.025 * ((nz - 0.90) / 0.10) ** 2

        # Organic micro-waviness so silhouette is never mathematical
        wav = 1.0 + 0.008 * math.sin(5.0 * theta + 4.0 * z)
        rx = 0.063 * lobe3 * asym * profile_r * wav
        ry = 0.063 * lobe3 * asym * profile_r * wav
        rz = 0.072

        # Shift bottom to z = 0.0 cleanly
        v.co = Vector((x * rx, y * ry, (z_shaped + 1.02) * rz))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()

    body = bpy.data.objects.new(f"{name}_Body", me)
    bpy.context.scene.collection.objects.link(body)
    body.data.materials.append(skin_mat)
    set_smooth(body, 55.0)
    body.parent = root

    # Cupped overlapping organic calyx rosette (hugging the crown curve flush!)
    calyx_root = bpy.data.objects.new(f"{name}_Calyx_Rosette", None)
    bpy.context.scene.collection.objects.link(calyx_root)
    calyx_root.parent = root

    bm_c = bmesh.new()
    # Two concentric overlapping tiers of curved shell-like bracts (3 inner + 5 outer, hugging the shoulder)
    tiers = [
        (5, 0.034, 0.022, 0.139, 0.0, 0.0032),   # outer broad cupped bracts
        (3, 0.023, 0.017, 0.1425, 0.62, 0.0036), # inner tighter cupped bracts
    ]
    for n_bracts, r_len, r_wid, z_top, ang_off, thick in tiers:
        for k in range(n_bracts):
            ang = ang_off + k * (2.0 * math.pi / n_bracts) + rng.uniform(-0.14, 0.14)
            ca, sa = math.cos(ang), math.sin(ang)
            tx, ty = -sa, ca
            # Sculpted curved cupped bract patch (6 radial x 5 angular grid, extruded for thickness)
            nu, nv = 6, 5
            top_grid = []
            bot_grid = []
            for iu in range(nu + 1):
                u = iu / nu  # 0 at stem center -> 1 at outer bract lip
                rr = 0.005 + u * r_len
                # Width envelope: fan-shaped organic bract with slightly wavy outer edge
                w_env = r_wid * math.sin(max(0.08, u) * math.pi * 0.85) * (0.55 + 0.55 * u)
                # Curve downward smoothly to hug the curved coconut shoulder!
                z_hug = z_top - 0.0155 * (u ** 1.85) + 0.0022 * math.sin(u * math.pi)
                row_t, row_b = [], []
                for iv in range(nv + 1):
                    v_par = (iv / nv) * 2.0 - 1.0  # -1..+1 across bract width
                    # Subtle organic cupping + tattered wave along outer edge
                    cup = -0.0025 * (v_par ** 2) * u
                    edge_jagged = 0.0018 * math.sin(v_par * 5.0 + k * 2.1) * (u ** 2)
                    px = (rr + edge_jagged) * ca + (v_par * w_env) * tx
                    py = (rr + edge_jagged) * sa + (v_par * w_env) * ty
                    pz = z_hug + cup
                    t_local = thick * (1.0 - 0.65 * (u ** 1.3))
                    row_t.append(bm_c.verts.new((px, py, pz + t_local)))
                    row_b.append(bm_c.verts.new((px, py, pz)))
                top_grid.append(row_t)
                bot_grid.append(row_b)

            for iu in range(nu):
                for iv in range(nv):
                    bm_c.faces.new((top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1]))
                    bm_c.faces.new((bot_grid[iu][iv], bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv]))
            # Stitch perimeter rim
            for iv in range(nv):
                bm_c.faces.new((top_grid[nu][iv], bot_grid[nu][iv], bot_grid[nu][iv + 1], top_grid[nu][iv + 1]))
            for iu in range(nu):
                bm_c.faces.new((top_grid[iu][0], bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0]))
                bm_c.faces.new((top_grid[iu][nv], top_grid[iu + 1][nv], bot_grid[iu + 1][nv], bot_grid[iu][nv]))

    # Natural slightly curved woody stem stub rising out of center of calyx rosette
    stem_steps = 6
    prev_ring = None
    for s in range(stem_steps + 1):
        t = s / stem_steps
        sx = 0.004 * (t ** 1.5)
        sy = -0.0025 * (t ** 1.4)
        sz = 0.141 + t * 0.017
        sr = 0.0068 * (1.0 - 0.22 * t)
        ring = [bm_c.verts.new((sx + sr * math.cos(2 * math.pi * i / 12),
                                sy + sr * math.sin(2 * math.pi * i / 12), sz)) for i in range(12)]
        if prev_ring is not None:
            for i in range(12):
                inext = (i + 1) % 12
                bm_c.faces.new((prev_ring[i], prev_ring[inext], ring[inext], ring[i]))
        prev_ring = ring
    bm_c.faces.new(prev_ring)

    bmesh.ops.recalc_face_normals(bm_c, faces=bm_c.faces)
    me_c = bpy.data.meshes.new(f"{name}_Calyx_Mesh")
    bm_c.to_mesh(me_c)
    bm_c.free()
    calyx_obj = bpy.data.objects.new(f"{name}_Calyx", me_c)
    bpy.context.scene.collection.objects.link(calyx_obj)
    calyx_obj.data.materials.append(calyx_mat)
    set_smooth(calyx_obj, 50.0)
    calyx_obj.parent = calyx_root

    bore_ring = None
    if has_bore and meat_mat is not None:
        # Pale-ivory fleshy bored crown revealed after calyx pops off & Furador bores!
        bpy.ops.mesh.primitive_torus_add(
            major_radius=0.0115, minor_radius=0.0042,
            major_segments=32, minor_segments=14,
            location=(0.0, 0.0, 0.1405)
        )
        bore_ring = bpy.context.active_object
        bore_ring.name = f"{name}_WhiteMeatRim"
        bore_ring.data.materials.append(meat_mat)
        set_smooth(bore_ring, 45.0)
        bore_ring.parent = root

        bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.0092, depth=0.007, location=(0.0, 0.0, -0.0018))
        cavity = bpy.context.active_object
        cavity.name = f"{name}_BoreCavity"
        dark_mat = bpy.data.materials.new(f"{name}_CavityDark")
        dark_mat.use_nodes = True
        dark_mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.015, 0.012, 0.008, 1.0)
        dark_mat.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.85
        cavity.data.materials.append(dark_mat)
        cavity.parent = bore_ring

    return root, calyx_root, bore_ring


def build_brazilian_furador(name, steel_mat):
    """
    Exact Brazilian INOX Furador de Coco (matched to IMG_0050, IMG_0051, IMG_0052):
    - Total length: 163 mm (z=0.0 sharp spear tip -> z=0.163 T-handle top)
    - T-handle bar: 80 mm wide along X, 9.2 mm diameter stainless cylinder, welded T-fillet
    - Slim upper neck: z=0.122..0.158, 11 mm OD flaring cleanly into the U-channel gouge
    - Curved semi-cylindrical U-gouge spear blade: z=0.0..0.124, max width ~24 mm at z=0.095,
      smoothly tapering to a sharp pointed leaf-spear tip at z=0.0, wall thickness 1.6 mm
    - Authentic 5.2 mm circular push-out hole punched cleanly through the center of the U-gouge (z=0.072)!
    """
    root = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(root)

    # 1. Curved semi-cylindrical U-gouge blade + flared neck (open trough facing -Y, convex back +Y)
    bm = bmesh.new()
    # Parametric profile along Z from tip (0.0) to weld collar (0.158)
    # Each row: (z, half_angle_rad, radius_m, thickness_m)
    # Near tip: narrow sharp trough; belly (z=0.065..0.105): wide 24mm U-gouge; neck (z=0.125..0.158): full closed tube!
    rows_spec = [
        (0.000, 0.12, 0.0012, 0.0006),
        (0.006, 0.55, 0.0030, 0.0011),
        (0.016, 0.88, 0.0052, 0.0014),
        (0.032, 1.15, 0.0078, 0.0016),
        (0.052, 1.35, 0.0102, 0.0017),
        (0.074, 1.48, 0.0118, 0.0018),
        (0.096, 1.54, 0.0124, 0.0018),  # widest belly (~24.8 mm wide!)
        (0.112, 1.50, 0.0114, 0.0018),
        (0.122, 1.40, 0.0086, 0.0018),  # flared shoulder pinch into slim neck!
        (0.130, 1.32, 0.0064, 0.0019),
        (0.144, 1.30, 0.0056, 0.0020),
        (0.158, 1.30, 0.0056, 0.0020),
    ]

    n_arc = 20
    outer_grid = []
    inner_grid = []
    for z, ha, rad, thk in rows_spec:
        # Keep convex spine aligned near y = +0.0055 so neck flows smoothly into the back of the gouge!
        y_center = 0.0056 - rad
        o_row, i_row = [], []
        for j in range(n_arc + 1):
            t = (j / n_arc) * 2.0 - 1.0  # -1..+1 across U-channel arc
            ang = t * ha  # 0 = back spine (+Y), +/-ha = cutting edges facing -Y
            ox = rad * math.sin(ang)
            oy = y_center + rad * math.cos(ang)
            ir = max(0.0004, rad - thk)
            ix = ir * math.sin(ang)
            iy = y_center + ir * math.cos(ang)
            o_row.append(bm.verts.new((ox, oy, z)))
            i_row.append(bm.verts.new((ix, iy, z)))
        outer_grid.append(o_row)
        inner_grid.append(i_row)

    nr = len(rows_spec)
    for r in range(nr - 1):
        for j in range(n_arc):
            bm.faces.new((outer_grid[r][j], outer_grid[r][j + 1], outer_grid[r + 1][j + 1], outer_grid[r + 1][j]))
            bm.faces.new((inner_grid[r][j], inner_grid[r + 1][j], inner_grid[r + 1][j + 1], inner_grid[r][j + 1]))
        # Stitch left & right sharp cutting edges along the U-channel
        bm.faces.new((outer_grid[r][0], outer_grid[r + 1][0], inner_grid[r + 1][0], inner_grid[r][0]))
        bm.faces.new((outer_grid[r][n_arc], inner_grid[r][n_arc], inner_grid[r + 1][n_arc], outer_grid[r + 1][n_arc]))

    # Cap tip & top end
    for j in range(n_arc):
        bm.faces.new((outer_grid[0][j], inner_grid[0][j], inner_grid[0][j + 1], outer_grid[0][j + 1]))
        bm.faces.new((outer_grid[nr - 1][j], outer_grid[nr - 1][j + 1], inner_grid[nr - 1][j + 1], inner_grid[nr - 1][j]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me_blade = bpy.data.meshes.new(f"{name}_Blade_Mesh")
    bm.to_mesh(me_blade)
    bm.free()

    blade_obj = bpy.data.objects.new(f"{name}_Blade", me_blade)
    bpy.context.scene.collection.objects.link(blade_obj)
    blade_obj.data.materials.append(steel_mat)
    set_smooth(blade_obj, 42.0)
    blade_obj.parent = root

    # Punch the authentic 5.2 mm circular center vent hole through the curved U-gouge at z = 0.076!
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.0027, depth=0.04, location=(0.0, 0.0, 0.076))
    cutter = bpy.context.active_object
    cutter.rotation_euler = Euler((math.radians(90.0), 0.0, 0.0), "XYZ")
    bpy.ops.object.transform_apply(rotation=True)

    bool_mod = blade_obj.modifiers.new("HoleCut", "BOOLEAN")
    bool_mod.operation = "DIFFERENCE"
    bool_mod.solver = "EXACT"
    bool_mod.object = cutter
    bpy.context.view_layer.objects.active = blade_obj
    bpy.ops.object.modifier_apply(modifier="HoleCut")
    bpy.data.objects.remove(cutter, do_unlink=True)
    set_smooth(blade_obj, 42.0)

    # 2. Slim brushed stainless horizontal T-handle bar (80 mm wide, 9.2 mm OD, beveled ends, z = 0.1585)
    bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.0046, depth=0.080, location=(0.0, 0.0, 0.1585))
    tbar = bpy.context.active_object
    tbar.name = f"{name}_TBar"
    tbar.rotation_euler = Euler((0.0, math.radians(90.0), 0.0), "XYZ")
    bpy.ops.object.transform_apply(rotation=True)
    bev = tbar.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.0009
    bev.segments = 2
    tbar.data.materials.append(steel_mat)
    set_smooth(tbar, 40.0)
    tbar.parent = root

    # 3. Sleek TIG weld bead collar tucked flush where neck meets T-bar (matched to IMG_0050/0051)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=14, radius=0.0054, location=(0.0, 0.0005, 0.155))
    weld = bpy.context.active_object
    weld.name = f"{name}_WeldFillet"
    weld.scale = (0.95, 0.78, 0.62)
    weld.data.materials.append(steel_mat)
    set_smooth(weld, 50.0)
    weld.parent = root

    return root


if __name__ == "__main__":
    # Quick local studio macro test render of the new coconut + new Furador de Coco!
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 28
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 640
    scene.render.resolution_y = 480
    scene.render.resolution_percentage = 100
    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass

    # Warm sunlight + soft sky world (NO harsh square plastic reflections!)
    world = bpy.data.worlds.new("MacroTestWorld")
    scene.world = world
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.78, 0.72, 0.62, 1.0)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.85

    sun = bpy.data.lights.new("Sun", type="SUN")
    sun.energy = 3.8
    sun.color = (1.0, 0.90, 0.75)
    sun.angle = math.radians(4.5)
    sun_o = bpy.data.objects.new("Sun", sun)
    scene.collection.objects.link(sun_o)
    sun_o.rotation_euler = Euler((math.radians(52), math.radians(-20), math.radians(-35)), "XYZ")

    # Neutral wood floor
    bpy.ops.mesh.primitive_plane_add(size=1.2, location=(0, 0, 0))
    floor = bpy.context.active_object
    fm = bpy.data.materials.new("Floor")
    fm.use_nodes = True
    fm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.28, 0.21, 0.14, 1.0)
    fm.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.75
    floor.data.materials.append(fm)

    # Brushed INOX steel material
    steel = bpy.data.materials.new("INOX_Steel")
    steel.use_nodes = True
    sb = steel.node_tree.nodes["Principled BSDF"]
    sb.inputs["Base Color"].default_value = (0.85, 0.86, 0.88, 1.0)
    sb.inputs["Metallic"].default_value = 0.96
    sb.inputs["Roughness"].default_value = 0.20

    # Place 2 varied photoreal coconuts + 2 views of the new Brazilian Furador de Coco!
    c1, _, _ = build_realistic_coconut("Coco_Hero", make_photoreal_coconut_material("C1", seed=1.2, ripeness=0.0), make_botanical_calyx_material("Cal1"), seed=1)
    c1.location = (-0.085, 0.0, 0.0)
    c1.rotation_euler = Euler((0.18, 0.12, 0.4), "XYZ")

    c2, _, _ = build_realistic_coconut("Coco_Ripe", make_photoreal_coconut_material("C2", seed=4.7, ripeness=0.65), make_botanical_calyx_material("Cal2"), seed=4)
    c2.location = (-0.015, 0.12, 0.0)
    c2.rotation_euler = Euler((-0.14, 0.22, 1.9), "XYZ")

    # Furador standing upright (front concave view) and angled (side convex profile)
    f1 = build_brazilian_furador("Furador_Front", steel)
    f1.location = (0.048, -0.015, 0.005)
    f1.rotation_euler = Euler((0.0, 0.0, math.radians(15)), "XYZ")

    f2 = build_brazilian_furador("Furador_Back", steel)
    f2.location = (0.118, 0.015, 0.005)
    f2.rotation_euler = Euler((0.0, 0.0, math.radians(155)), "XYZ")

    cam_d = bpy.data.cameras.new("Cam")
    cam_d.lens = 55.0
    cam_o = bpy.data.objects.new("Cam", cam_d)
    scene.collection.objects.link(cam_o)
    cam_o.location = (0.015, -0.44, 0.17)
    cam_o.rotation_euler = (Vector((0.015, 0.01, 0.085)) - cam_o.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam_o

    out_png = "/home/antigravity/sourcecoco_studio/previews/macro_coco_furador_test.png"
    scene.render.filepath = out_png
    bpy.ops.render.render(write_still=True)
    print("SAVED MACRO TEST:", out_png)
