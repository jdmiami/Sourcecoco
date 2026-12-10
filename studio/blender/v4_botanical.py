"""
Source Coco v4 — Museum-Grade Botanical *Cocos nucifera* Palm & Hero Prop Modeler
Blender 4.0.2 Python — Zero GPU.ai spend (100% local CPU Cycles / bmesh).

Exports:
1. build_hero_coconut_palm(collection, manifest=None, trunk_base=(-0.42, 0.36, -0.82), hero_coconut_rig=None)
   - Sculpted S-curved ringed palm trunk with flared fibrous root bole, oblique annular leaf-scar ridges,
     longitudinal bark fissures, vertex-baked AO/crevice attributes, and PBR bark maps.
   - Layered botanical crownshaft: 16 overlapping curved petiole leaf-bases (boots) in 137.5° Fibonacci
     phyllotaxis + draped alpha-woven fibrous stipule burlap sheets + 180+ real 3D criss-cross woven fibers
     and hanging frayed coir tendrils (ZERO primitive cylinders!).
   - Authentic gnarled coconut spadix (inflorescence): cracked woody boat-shaped spathe bract behind a
     thick arched, ridged woody peduncle with swollen node-collars splitting into 12+ curved, tapering
     knotty woody rachillae (with spiraled floral button-scar bumps, unfertilized button-coconuts, and
     long hanging dry-tipped panicle whips extending past the coconuts, matched to Miami harvest photos).
   - 3 clustered Hunyuan3D-2.1 full-PBR Miami green coconuts embraced by cupped woody calyx sockets;
     hanging_coconuts[0] is the cleanly detachable prunable hero coconut with abscission snap collar.
   - 12 lush multi-tier arching pinnate fronds (52–60 V-folded reduplicate lanceolate leaflets per frond)
     with translucent backlit botanical leaf shaders.
2. build_background_palm_tree(collection, name, base_loc, height=5.8, lean_deg=14.0, yaw_deg=0.0, seed=1, manifest=None)
   - Lightweight yet full-3D coastal *Cocos nucifera* palms for the 3D Miami beachfront grove.
3. build_v4_hero_props(collection, manifest=None, palm_info=None)
   - Prunable Miami green hero coconut + removable Coco_Flower_Cap_Rig + recessed bore cavity +
     48 mm tapered white-pith Coconut_Conical_Cork_Rig, Brazilian INOX Furador de Coco,
     brushed 304 steel Pitcher + Tasting Cup, and 32 oz Ball® Wide Mouth Mason Jar (re-pivoted lid
     at exact bottom z=0, clear IOR 1.51 glass with Ball® embossing, micro-bubbles, and real 3D
     chilled condensation dew droplets on lower jar & pitcher).

CLI:
  blender -b --python v4_botanical.py -- --test-render /home/antigravity/sourcecoco_studio/previews/v4_palm_macro.png
  blender -b --python v4_botanical.py -- --test-props /home/antigravity/sourcecoco_studio/previews/v4_props_macro.png
"""

import json
import math
import os
import random
import sys

import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

STUDIO_DIR = "/home/antigravity/sourcecoco_studio"
AI_ASSETS_DIR = os.path.join(STUDIO_DIR, "ai_assets")
PROPS_DIR = os.path.join(STUDIO_DIR, "props")
TEX_DIR = os.path.join(STUDIO_DIR, "textures")
REPO_ASSETS = "/home/antigravity/jdmiami/Sourcecoco/assets"
DEFAULT_MANIFEST = os.path.join(STUDIO_DIR, "v4_assets", "manifest.json")


# ---------------------------------------------------------------------------
# COLLECTION, MANIFEST & SHADER UTILITIES
# ---------------------------------------------------------------------------
def _get_col(collection):
    return collection if collection is not None else bpy.context.scene.collection


def _link_only(obj, collection):
    col = _get_col(collection)
    if obj.name not in col.objects:
        col.objects.link(obj)
    for other in list(obj.users_collection):
        if other != col:
            other.objects.unlink(obj)
    return obj


def _new_empty(name, collection, loc=(0.0, 0.0, 0.0), rot_euler=(0.0, 0.0, 0.0), parent=None):
    emp = bpy.data.objects.new(name, None)
    emp.empty_display_size = 0.04
    _link_only(emp, collection)
    emp.location = Vector(loc)
    emp.rotation_euler = Euler(rot_euler, "XYZ")
    if parent is not None:
        emp.parent = parent
    return emp


def _new_mesh_obj(name, bm, collection, mat=None, smooth_angle=50.0, parent=None, subsurf_levels=0):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    _link_only(obj, collection)
    if mat is not None:
        if isinstance(mat, (list, tuple)):
            for m in mat:
                obj.data.materials.append(m)
        else:
            obj.data.materials.append(mat)
    set_smooth(obj, smooth_angle)
    if subsurf_levels > 0:
        sub = obj.modifiers.new("Subsurf", "SUBSURF")
        sub.levels = subsurf_levels
        sub.render_levels = subsurf_levels
    if parent is not None:
        obj.parent = parent
    return obj


def set_bsdf(bsdf, name, value):
    aliases = {
        "Transmission": ["Transmission Weight", "Transmission"],
        "Coat": ["Coat Weight", "Clearcoat"],
        "Coat Roughness": ["Coat Roughness", "Clearcoat Roughness"],
        "Subsurface": ["Subsurface Weight", "Subsurface"],
        "Subsurface Scale": ["Subsurface Scale"],
        "Specular": ["Specular IOR Level", "Specular"],
        "Emission Color": ["Emission Color", "Emission"],
        "Anisotropic": ["Anisotropic"],
        "Anisotropic Rotation": ["Anisotropic Rotation"],
    }
    for cand in aliases.get(name, [name]):
        if cand in bsdf.inputs:
            bsdf.inputs[cand].default_value = value
            return


def set_smooth(obj, angle_deg=42.0):
    if obj.type != "MESH" or not obj.data:
        return
    mesh = obj.data
    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    if hasattr(mesh, "use_auto_smooth"):
        mesh.use_auto_smooth = True
        mesh.auto_smooth_angle = math.radians(angle_deg)


def load_image(path, colorspace="sRGB"):
    if not path or not os.path.isfile(path):
        return None
    img = bpy.data.images.load(path, check_existing=True)
    try:
        img.colorspace_settings.name = colorspace
    except Exception:
        pass
    return img


def load_manifest(manifest=None):
    if isinstance(manifest, dict):
        return manifest
    path = manifest if isinstance(manifest, str) else DEFAULT_MANIFEST
    if path and os.path.isfile(path):
        try:
            with open(path, "r") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}


def _find_manifest_texture(manifest_dict, candidate_keys, channel_keys):
    """Flexibly look up an upgraded PBR map in manifest.json regardless of minor schema nesting."""
    if not manifest_dict:
        return None
    tex_root = manifest_dict.get("textures", manifest_dict)
    if not isinstance(tex_root, dict):
        return None
    for k in candidate_keys:
        entry = tex_root.get(k)
        if isinstance(entry, str) and os.path.isfile(entry):
            return entry
        if isinstance(entry, dict):
            for ck in channel_keys:
                p = entry.get(ck)
                if isinstance(p, str) and os.path.isfile(p):
                    return p
    return None


def _hash3(x, y, z):
    """Deterministic smooth-ish pseudo-noise in [-1, 1] for organic bmesh displacement."""
    s = math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453
    return (s - math.floor(s)) * 2.0 - 1.0


def _fbm_trig(u, v, seed=0.0):
    """Smooth C-infinity multi-octave trigonometric organic displacement in [-1, 1]."""
    a = math.sin(u * 2.0 + v * 3.1 + seed * 1.7) * 0.50
    b = math.cos(u * 5.0 - v * 7.3 + seed * 3.3) * 0.30
    c = math.sin(u * 11.0 + v * 13.7 + seed * 5.1) * 0.20
    return a + b + c


def _eval_cubic_bezier(p0, p1, p2, p3, t):
    mt = 1.0 - t
    pos = (
        (mt ** 3) * p0
        + 3.0 * (mt ** 2) * t * p1
        + 3.0 * mt * (t ** 2) * p2
        + (t ** 3) * p3
    )
    tan = (
        3.0 * (mt ** 2) * (p1 - p0)
        + 6.0 * mt * t * (p2 - p1)
        + 3.0 * (t ** 2) * (p3 - p2)
    )
    if tan.length < 1e-8:
        tan = Vector((0.0, 0.0, 1.0))
    else:
        tan.normalize()
    return pos, tan


def _parallel_frame(tan, ref_prev=None):
    """Compute orthonormal (side, up) frame perpendicular to tangent without flipping."""
    if ref_prev is not None:
        side = ref_prev - tan * ref_prev.dot(tan)
        if side.length > 1e-5:
            side.normalize()
            up = tan.cross(side).normalized()
            return side, up
    ref = Vector((0.0, 1.0, 0.0)) if abs(tan.y) < 0.90 else Vector((1.0, 0.0, 0.0))
    side = tan.cross(ref).normalized()
    up = side.cross(tan).normalized()
    return side, up


def _world_pt(loc, rot_euler, local_pt):
    mat = Matrix.Translation(Vector(loc)) @ Euler(rot_euler, "XYZ").to_matrix().to_4x4()
    return mat @ Vector(local_pt)


def _import_glb_parts(glb_path, prefix, collection, parent_empty=None):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=glb_path)
    created = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in created if o.type == "MESH"]
    empties = [o for o in created if o.type != "MESH"]

    for m in meshes:
        mw = m.matrix_world.copy()
        m.parent = None
        m.matrix_world = mw
        m.name = f"{prefix}_{m.name}"
        _link_only(m, collection)
        set_smooth(m, 36.0)
        if parent_empty is not None:
            m.parent = parent_empty

    for e in empties:
        bpy.data.objects.remove(e, do_unlink=True)

    return meshes


# ---------------------------------------------------------------------------
# BOTANICAL & HERO PROP PBR MATERIALS (Cycles Photoreal)
# ---------------------------------------------------------------------------
def make_palm_bark_material(manifest=None, name="V4_Palm_Bark_PBR"):
    """
    Weathered ringed *Cocos nucifera* trunk bark shader:
    - Uses Poly Haven 2048x4096 `palm_tree_bark` (diffuse, normal_gl, roughness, ao) from manifest.json if present,
      falling back to local CC0 bark_diff/bark_nra.
    - Modulated by vertex color 'BotanicalAttr' (R=ring ridge vs dark recessed scar crevice,
      G=trunk height transition to warm cinnamon upper crown, B=root-bole earthy darkening).
    """
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mf = load_manifest(manifest)

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.34, 0.29, 0.23, 1.0)
    mat.roughness = 0.86
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Specular", 0.24)
    set_bsdf(bsdf, "Coat", 0.0)

    # Resolve bark textures (prioritize real ringed Poly Haven `palm_tree_bark`!)
    diff_path = _find_manifest_texture(
        mf,
        ["palm_tree_bark", "palm_bark", "bark"],
        ["diffuse", "albedo", "diff", "color"],
    ) or os.path.join(REPO_ASSETS, "bark_diff.jpg")
    norm_path = _find_manifest_texture(mf, ["palm_tree_bark", "palm_bark", "bark"], ["normal_gl", "normal", "nor", "norm"])
    rough_path = _find_manifest_texture(mf, ["palm_tree_bark", "palm_bark", "bark"], ["roughness", "rough"])
    ao_path = _find_manifest_texture(mf, ["palm_tree_bark", "palm_bark", "bark"], ["ao"])
    nra_path = os.path.join(REPO_ASSETS, "bark_nra.png")

    is_ringed_2x4 = "palm_tree_bark" in (diff_path or "")

    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    # 2048x4096 palm_tree_bark wraps cleanly 1x circumferentially and ~0.55x along arc_len*2.1
    mp.inputs["Scale"].default_value = (0.55, 0.42, 1.0) if is_ringed_2x4 else (1.5, 1.6, 1.0)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

    diff_img = load_image(diff_path, "sRGB")
    tex_diff = nt.nodes.new("ShaderNodeTexImage")
    if diff_img:
        tex_diff.image = diff_img
    nt.links.new(mp.outputs["Vector"], tex_diff.inputs["Vector"])

    hsv = nt.nodes.new("ShaderNodeHueSaturation")
    hsv.inputs["Hue"].default_value = 0.496
    hsv.inputs["Saturation"].default_value = 0.96 if is_ringed_2x4 else 0.84
    hsv.inputs["Value"].default_value = 0.86 if is_ringed_2x4 else 0.72
    nt.links.new(tex_diff.outputs["Color"], hsv.inputs["Color"])

    # Vertex attribute: R = ring ridge (1.0) vs recessed ring scar crevice (0.0), G = trunk height t, B = root dampness
    vattr = nt.nodes.new("ShaderNodeAttribute")
    vattr.attribute_name = "BotanicalAttr"
    sep_va = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])

    # Darken recessed leaf-scar crevices and add sun-bleached highlight on ring lips
    crevice_ramp = nt.nodes.new("ShaderNodeValToRGB")
    crevice_ramp.color_ramp.elements[0].position = 0.12
    crevice_ramp.color_ramp.elements[0].color = (0.42, 0.36, 0.29, 1.0)
    e_mid = crevice_ramp.color_ramp.elements.new(0.55)
    e_mid.color = (0.90, 0.88, 0.84, 1.0)
    crevice_ramp.color_ramp.elements[2].position = 0.92
    crevice_ramp.color_ramp.elements[2].color = (1.10, 1.07, 1.01, 1.0)
    nt.links.new(sep_va.outputs["Red"], crevice_ramp.inputs["Fac"])

    mul_crev = nt.nodes.new("ShaderNodeMix")
    mul_crev.data_type = "RGBA"
    mul_crev.blend_type = "MULTIPLY"
    mul_crev.inputs["Factor"].default_value = 0.88
    nt.links.new(hsv.outputs["Color"], mul_crev.inputs[6])
    nt.links.new(crevice_ramp.outputs["Color"], mul_crev.inputs[7])

    # Warm cinnamon-brown transition toward upper crown where old stipules clasp
    crown_mask = nt.nodes.new("ShaderNodeMapRange")
    crown_mask.clamp = True
    crown_mask.inputs["From Min"].default_value = 0.72
    crown_mask.inputs["From Max"].default_value = 0.96
    crown_mask.inputs["To Min"].default_value = 0.0
    crown_mask.inputs["To Max"].default_value = 0.62
    nt.links.new(sep_va.outputs["Green"], crown_mask.inputs["Value"])

    mix_crown = nt.nodes.new("ShaderNodeMix")
    mix_crown.data_type = "RGBA"
    mix_crown.inputs[7].default_value = (0.145, 0.088, 0.044, 1.0)
    nt.links.new(crown_mask.outputs["Result"], mix_crown.inputs["Factor"])
    nt.links.new(mul_crev.outputs[2], mix_crown.inputs[6])

    # Subtle vertical longitudinal bark striations
    mp_str = nt.nodes.new("ShaderNodeMapping")
    mp_str.inputs["Scale"].default_value = (28.0, 28.0, 4.5)
    nt.links.new(tc.outputs["Object"], mp_str.inputs["Vector"])
    fib_noise = nt.nodes.new("ShaderNodeTexNoise")
    fib_noise.inputs["Scale"].default_value = 3.2
    fib_noise.inputs["Detail"].default_value = 10.0
    fib_noise.inputs["Roughness"].default_value = 0.72
    nt.links.new(mp_str.outputs["Vector"], fib_noise.inputs["Vector"])

    # Darken root collar damp earthy zone (B channel)
    mix_root = nt.nodes.new("ShaderNodeMix")
    mix_root.data_type = "RGBA"
    mix_root.inputs[7].default_value = (0.095, 0.068, 0.044, 1.0)
    nt.links.new(sep_va.outputs["Blue"], mix_root.inputs["Factor"])
    nt.links.new(mix_crown.outputs[2], mix_root.inputs[6])

    # Normal + Roughness + AO
    if norm_path and rough_path:
        t_norm = nt.nodes.new("ShaderNodeTexImage")
        t_norm.image = load_image(norm_path, "Non-Color")
        nt.links.new(mp.outputs["Vector"], t_norm.inputs["Vector"])

        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 1.65
        nt.links.new(t_norm.outputs["Color"], nmap.inputs["Color"])

        t_rough = nt.nodes.new("ShaderNodeTexImage")
        t_rough.image = load_image(rough_path, "Non-Color")
        nt.links.new(mp.outputs["Vector"], t_rough.inputs["Vector"])
        rmap = nt.nodes.new("ShaderNodeMapRange")
        rmap.clamp = True
        rmap.inputs["To Min"].default_value = 0.76
        rmap.inputs["To Max"].default_value = 0.96
        nt.links.new(t_rough.outputs["Color"], rmap.inputs["Value"])
        nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

        if ao_path:
            t_ao = nt.nodes.new("ShaderNodeTexImage")
            t_ao.image = load_image(ao_path, "Non-Color")
            nt.links.new(mp.outputs["Vector"], t_ao.inputs["Vector"])
            ao_mix = nt.nodes.new("ShaderNodeMix")
            ao_mix.data_type = "RGBA"
            ao_mix.blend_type = "MULTIPLY"
            ao_mix.inputs["Factor"].default_value = 0.58
            nt.links.new(mix_root.outputs[2], ao_mix.inputs[6])
            nt.links.new(t_ao.outputs["Color"], ao_mix.inputs[7])
            nt.links.new(ao_mix.outputs[2], bsdf.inputs["Base Color"])
        else:
            nt.links.new(mix_root.outputs[2], bsdf.inputs["Base Color"])
        base_norm_out = nmap.outputs["Normal"]
    else:
        nra = nt.nodes.new("ShaderNodeTexImage")
        nra.image = load_image(nra_path, "Non-Color")
        nt.links.new(mp.outputs["Vector"], nra.inputs["Vector"])

        ao_mix = nt.nodes.new("ShaderNodeMix")
        ao_mix.data_type = "RGBA"
        ao_mix.blend_type = "MULTIPLY"
        ao_mix.inputs["Factor"].default_value = 0.65
        nt.links.new(mix_root.outputs[2], ao_mix.inputs[6])
        nt.links.new(nra.outputs["Alpha"], ao_mix.inputs[7])
        nt.links.new(ao_mix.outputs[2], bsdf.inputs["Base Color"])

        sep_nra = nt.nodes.new("ShaderNodeSeparateColor")
        nt.links.new(nra.outputs["Color"], sep_nra.inputs["Color"])

        rmap = nt.nodes.new("ShaderNodeMapRange")
        rmap.clamp = True
        rmap.inputs["To Min"].default_value = 0.78
        rmap.inputs["To Max"].default_value = 0.96
        nt.links.new(sep_nra.outputs["Blue"], rmap.inputs["Value"])
        nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

        comb_n = nt.nodes.new("ShaderNodeCombineColor")
        comb_n.inputs["Blue"].default_value = 1.0
        nt.links.new(sep_nra.outputs["Red"], comb_n.inputs["Red"])
        nt.links.new(sep_nra.outputs["Green"], comb_n.inputs["Green"])

        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 1.55
        nt.links.new(comb_n.outputs["Color"], nmap.inputs["Color"])
        base_norm_out = nmap.outputs["Normal"]

    bmp_fib = nt.nodes.new("ShaderNodeBump")
    bmp_fib.inputs["Strength"].default_value = 0.26
    bmp_fib.inputs["Distance"].default_value = 0.0025
    nt.links.new(fib_noise.outputs["Fac"], bmp_fib.inputs["Height"])
    nt.links.new(base_norm_out, bmp_fib.inputs["Normal"])
    nt.links.new(bmp_fib.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_petiole_sheath_material(manifest=None, name="V4_Palm_Petiole_Sheath"):
    """
    Overlapping clasping petiole leaf-bases (boots):
    Drives weathered dark fibrous boots with Poly Haven 2K `palm_bark` PBR maps (diffuse, normal_gl,
    roughness, ao) rotated longitudinally, transitioning seamlessly into fibrous olive-yellow-green
    upper live clasping petiole sheaths via vertex attribute 'BotanicalAttr'.
    """
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mf = load_manifest(manifest)

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.18, 0.14, 0.06, 1.0)
    mat.roughness = 0.78
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Specular", 0.24)
    set_bsdf(bsdf, "Subsurface", 0.04)
    set_bsdf(bsdf, "Subsurface Scale", 0.0025)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    vattr = nt.nodes.new("ShaderNodeAttribute")
    vattr.attribute_name = "BotanicalAttr"
    sep_va = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])
    # R = youth (0=old woody boot, 1=live green petiole), G = distance along petiole, B = fibrous edge fray

    # Strong longitudinal wood-fiber striations along UV V (length of petiole)
    mp_fib = nt.nodes.new("ShaderNodeMapping")
    mp_fib.inputs["Scale"].default_value = (44.0, 5.0, 1.0)
    nt.links.new(tc.outputs["UV"], mp_fib.inputs["Vector"])

    fib_n = nt.nodes.new("ShaderNodeTexNoise")
    fib_n.inputs["Scale"].default_value = 4.2
    fib_n.inputs["Detail"].default_value = 12.0
    fib_n.inputs["Roughness"].default_value = 0.80
    nt.links.new(mp_fib.outputs["Vector"], fib_n.inputs["Vector"])

    # Load Poly Haven 2K dark fibrous `palm_bark` maps rotated 90 deg so ridges run along petiole length!
    pb_diff = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["diffuse", "albedo", "diff"])
    pb_norm = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["normal_gl", "normal"])
    pb_rgh = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["roughness", "rough"])
    pb_ao = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["ao"])

    mp_pb = nt.nodes.new("ShaderNodeMapping")
    mp_pb.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(90.0))
    mp_pb.inputs["Scale"].default_value = (1.6, 2.2, 1.0)
    nt.links.new(tc.outputs["UV"], mp_pb.inputs["Vector"])

    if pb_diff and pb_norm:
        t_diff = nt.nodes.new("ShaderNodeTexImage")
        t_diff.image = load_image(pb_diff, "sRGB")
        nt.links.new(mp_pb.outputs["Vector"], t_diff.inputs["Vector"])

        hsv_old = nt.nodes.new("ShaderNodeHueSaturation")
        hsv_old.inputs["Hue"].default_value = 0.492
        hsv_old.inputs["Saturation"].default_value = 1.22
        hsv_old.inputs["Value"].default_value = 0.56
        nt.links.new(t_diff.outputs["Color"], hsv_old.inputs["Color"])
        old_col_out = hsv_old.outputs["Color"]

        if pb_ao:
            t_ao = nt.nodes.new("ShaderNodeTexImage")
            t_ao.image = load_image(pb_ao, "Non-Color")
            nt.links.new(mp_pb.outputs["Vector"], t_ao.inputs["Vector"])
            ao_m = nt.nodes.new("ShaderNodeMix")
            ao_m.data_type = "RGBA"
            ao_m.blend_type = "MULTIPLY"
            ao_m.inputs["Factor"].default_value = 0.65
            nt.links.new(old_col_out, ao_m.inputs[6])
            nt.links.new(t_ao.outputs["Color"], ao_m.inputs[7])
            old_col_out = ao_m.outputs[2]

        t_nor = nt.nodes.new("ShaderNodeTexImage")
        t_nor.image = load_image(pb_norm, "Non-Color")
        nt.links.new(mp_pb.outputs["Vector"], t_nor.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 1.55
        nt.links.new(t_nor.outputs["Color"], nmap.inputs["Color"])
        base_norm = nmap.outputs["Normal"]
    else:
        old_ramp = nt.nodes.new("ShaderNodeValToRGB")
        old_ramp.color_ramp.elements[0].position = 0.22
        old_ramp.color_ramp.elements[0].color = (0.052, 0.030, 0.015, 1.0)
        e_m = old_ramp.color_ramp.elements.new(0.58)
        e_m.color = (0.125, 0.075, 0.034, 1.0)
        old_ramp.color_ramp.elements[2].position = 0.88
        old_ramp.color_ramp.elements[2].color = (0.21, 0.14, 0.064, 1.0)
        nt.links.new(fib_n.outputs["Fac"], old_ramp.inputs["Fac"])
        old_col_out = old_ramp.outputs["Color"]
        base_norm = None

    # Live upper clasping petiole color (rich fibrous olive-ochre -> warm yellow-green rib)
    live_ramp = nt.nodes.new("ShaderNodeValToRGB")
    live_ramp.color_ramp.elements[0].position = 0.20
    live_ramp.color_ramp.elements[0].color = (0.095, 0.125, 0.020, 1.0)
    e_l = live_ramp.color_ramp.elements.new(0.55)
    e_l.color = (0.195, 0.230, 0.036, 1.0)
    live_ramp.color_ramp.elements[2].position = 0.88
    live_ramp.color_ramp.elements[2].color = (0.28, 0.275, 0.058, 1.0)
    nt.links.new(fib_n.outputs["Fac"], live_ramp.inputs["Fac"])

    # Multiply subtle bark grain into live green petiole too so it never looks flat CG
    live_grain = nt.nodes.new("ShaderNodeMix")
    live_grain.data_type = "RGBA"
    live_grain.blend_type = "MULTIPLY"
    live_grain.inputs["Factor"].default_value = 0.42
    nt.links.new(live_ramp.outputs["Color"], live_grain.inputs[6])
    nt.links.new(old_col_out, live_grain.inputs[7])

    g_boost = nt.nodes.new("ShaderNodeMath")
    g_boost.operation = "MULTIPLY_ADD"
    g_boost.inputs[1].default_value = 0.72
    g_boost.inputs[2].default_value = 0.28
    nt.links.new(sep_va.outputs["Green"], g_boost.inputs[0])

    youth_fac = nt.nodes.new("ShaderNodeMath")
    youth_fac.operation = "MULTIPLY"
    nt.links.new(sep_va.outputs["Red"], youth_fac.inputs[0])
    nt.links.new(g_boost.outputs["Value"], youth_fac.inputs[1])

    col_mix = nt.nodes.new("ShaderNodeMix")
    col_mix.data_type = "RGBA"
    nt.links.new(youth_fac.outputs["Value"], col_mix.inputs["Factor"])
    nt.links.new(old_col_out, col_mix.inputs[6])
    nt.links.new(live_grain.outputs[2], col_mix.inputs[7])

    # Darken ragged fibrous margins (B channel) to deep roasted coir brown
    edge_mix = nt.nodes.new("ShaderNodeMix")
    edge_mix.data_type = "RGBA"
    edge_mix.inputs[7].default_value = (0.055, 0.030, 0.014, 1.0)
    nt.links.new(sep_va.outputs["Blue"], edge_mix.inputs["Factor"])
    nt.links.new(col_mix.outputs[2], edge_mix.inputs[6])
    nt.links.new(edge_mix.outputs[2], bsdf.inputs["Base Color"])

    rmap = nt.nodes.new("ShaderNodeMapRange")
    rmap.clamp = True
    rmap.inputs["To Min"].default_value = 0.90
    rmap.inputs["To Max"].default_value = 0.56
    nt.links.new(youth_fac.outputs["Value"], rmap.inputs["Value"])
    nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.55
    bump.inputs["Distance"].default_value = 0.0028
    nt.links.new(fib_n.outputs["Fac"], bump.inputs["Height"])
    if base_norm is not None:
        nt.links.new(base_norm, bump.inputs["Normal"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_stipule_matting_material(manifest=None, name="V4_Palm_Stipule_Burlap", use_alpha_weave=True):
    """
    Genuine criss-cross woven dark-brown fibrous coconut palm burlap/netting (*stipules*):
    - Uses 2048x2048 `palm_stipule_fiber` PBR set (albedo, normal_gl, roughness, alpha) from manifest.json
      when available, falling back to dual ±42° procedural burlap lattice with alpha cutout gaps.
    """
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mf = load_manifest(manifest)

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.14, 0.08, 0.035, 1.0)
    mat.roughness = 0.90
    if use_alpha_weave and hasattr(mat, "blend_method"):
        mat.blend_method = "CLIP"
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.88
    set_bsdf(bsdf, "Specular", 0.18)

    tc = nt.nodes.new("ShaderNodeTexCoord")

    stip_alb = _find_manifest_texture(mf, ["palm_stipule_fiber", "palm_stipule", "stipule"], ["albedo", "diffuse", "diff", "color"])
    stip_nor = _find_manifest_texture(mf, ["palm_stipule_fiber", "palm_stipule", "stipule"], ["normal_gl", "normal", "norm"])
    stip_rgh = _find_manifest_texture(mf, ["palm_stipule_fiber", "palm_stipule", "stipule"], ["roughness", "rough"])
    stip_alp = _find_manifest_texture(mf, ["palm_stipule_fiber", "palm_stipule", "stipule"], ["alpha"])

    if stip_alb and stip_nor:
        mp = nt.nodes.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (2.4, 2.4, 1.0) if use_alpha_weave else (3.0, 3.0, 1.0)
        nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

        t_al = nt.nodes.new("ShaderNodeTexImage")
        t_al.image = load_image(stip_alb, "sRGB")
        nt.links.new(mp.outputs["Vector"], t_al.inputs["Vector"])

        hsv = nt.nodes.new("ShaderNodeHueSaturation")
        hsv.inputs["Saturation"].default_value = 0.92
        hsv.inputs["Value"].default_value = 0.68
        nt.links.new(t_al.outputs["Color"], hsv.inputs["Color"])
        nt.links.new(hsv.outputs["Color"], bsdf.inputs["Base Color"])

        t_nr = nt.nodes.new("ShaderNodeTexImage")
        t_nr.image = load_image(stip_nor, "Non-Color")
        nt.links.new(mp.outputs["Vector"], t_nr.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 1.65
        nt.links.new(t_nr.outputs["Color"], nmap.inputs["Color"])
        nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])

        if stip_rgh:
            t_rg = nt.nodes.new("ShaderNodeTexImage")
            t_rg.image = load_image(stip_rgh, "Non-Color")
            nt.links.new(mp.outputs["Vector"], t_rg.inputs["Vector"])
            rmap = nt.nodes.new("ShaderNodeMapRange")
            rmap.clamp = True
            rmap.inputs["To Min"].default_value = 0.82
            rmap.inputs["To Max"].default_value = 0.96
            nt.links.new(t_rg.outputs["Color"], rmap.inputs["Value"])
            nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

        if use_alpha_weave and stip_alp:
            t_ap = nt.nodes.new("ShaderNodeTexImage")
            t_ap.image = load_image(stip_alp, "Non-Color")
            nt.links.new(mp.outputs["Vector"], t_ap.inputs["Vector"])

            vattr = nt.nodes.new("ShaderNodeAttribute")
            vattr.attribute_name = "BotanicalAttr"
            sep_va = nt.nodes.new("ShaderNodeSeparateColor")
            nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])

            alp_mul = nt.nodes.new("ShaderNodeMath")
            alp_mul.operation = "MULTIPLY"
            nt.links.new(t_ap.outputs["Color"], alp_mul.inputs[0])
            nt.links.new(sep_va.outputs["Red"], alp_mul.inputs[1])

            alp_ramp = nt.nodes.new("ShaderNodeValToRGB")
            alp_ramp.color_ramp.elements[0].position = 0.18
            alp_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
            alp_ramp.color_ramp.elements[1].position = 0.42
            alp_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
            nt.links.new(alp_mul.outputs["Value"], alp_ramp.inputs["Fac"])
            nt.links.new(alp_ramp.outputs["Color"], bsdf.inputs["Alpha"])
    else:
        # Procedural fallback criss-cross burlap
        mp_a = nt.nodes.new("ShaderNodeMapping")
        mp_a.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(42.0))
        mp_a.inputs["Scale"].default_value = (14.0, 3.0, 1.0)
        nt.links.new(tc.outputs["UV"], mp_a.inputs["Vector"])

        mp_b = nt.nodes.new("ShaderNodeMapping")
        mp_b.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(-42.0))
        mp_b.inputs["Scale"].default_value = (14.0, 3.0, 1.0)
        nt.links.new(tc.outputs["UV"], mp_b.inputs["Vector"])

        w_a = nt.nodes.new("ShaderNodeTexWave")
        w_a.wave_type = "BANDS"
        w_a.bands_direction = "X"
        w_a.inputs["Scale"].default_value = 3.2
        w_a.inputs["Distortion"].default_value = 3.8
        w_a.inputs["Detail"].default_value = 6.0
        nt.links.new(mp_a.outputs["Vector"], w_a.inputs["Vector"])

        w_b = nt.nodes.new("ShaderNodeTexWave")
        w_b.wave_type = "BANDS"
        w_b.bands_direction = "X"
        w_b.inputs["Scale"].default_value = 3.0
        w_b.inputs["Distortion"].default_value = 4.1
        w_b.inputs["Detail"].default_value = 6.0
        nt.links.new(mp_b.outputs["Vector"], w_b.inputs["Vector"])

        grid_max = nt.nodes.new("ShaderNodeMath")
        grid_max.operation = "MAXIMUM"
        nt.links.new(w_a.outputs["Fac"], grid_max.inputs[0])
        nt.links.new(w_b.outputs["Fac"], grid_max.inputs[1])

        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.20
        ramp.color_ramp.elements[0].color = (0.045, 0.024, 0.011, 1.0)
        e1 = ramp.color_ramp.elements.new(0.55)
        e1.color = (0.125, 0.068, 0.030, 1.0)
        ramp.color_ramp.elements[2].position = 0.88
        ramp.color_ramp.elements[2].color = (0.24, 0.145, 0.065, 1.0)
        nt.links.new(grid_max.outputs["Value"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.78
        bump.inputs["Distance"].default_value = 0.0025
        nt.links.new(grid_max.outputs["Value"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

        if use_alpha_weave:
            vattr = nt.nodes.new("ShaderNodeAttribute")
            vattr.attribute_name = "BotanicalAttr"
            sep_va = nt.nodes.new("ShaderNodeSeparateColor")
            nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])
            alpha_raw = nt.nodes.new("ShaderNodeMath")
            alpha_raw.operation = "MULTIPLY"
            nt.links.new(grid_max.outputs["Value"], alpha_raw.inputs[0])
            nt.links.new(sep_va.outputs["Red"], alpha_raw.inputs[1])
            alpha_ramp = nt.nodes.new("ShaderNodeValToRGB")
            alpha_ramp.color_ramp.elements[0].position = 0.24
            alpha_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
            alpha_ramp.color_ramp.elements[1].position = 0.44
            alpha_ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
            nt.links.new(alpha_raw.outputs["Value"], alpha_ramp.inputs["Fac"])
            nt.links.new(alpha_ramp.outputs["Color"], bsdf.inputs["Alpha"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_spadix_woody_material(manifest=None, name="V4_Coconut_Spadix_Woody"):
    """
    Authentic gnarled *Cocos nucifera* inflorescence spadix & knotty rachilla shader
    (matched directly to IMG_5081.jpeg & IMG_5071.jpeg):
    - Layered Poly Haven 2K `palm_bark` fibrous micro-normal + rich weathered olive-ochre-brown woody mottling
    - Dark roasted woody floral button-scar notches & weathered cinnamon-umber whip tips.
    """
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mf = load_manifest(manifest)

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.24, 0.20, 0.07, 1.0)
    mat.roughness = 0.68
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Specular", 0.26)
    set_bsdf(bsdf, "Subsurface", 0.03)
    set_bsdf(bsdf, "Subsurface Scale", 0.002)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    vattr = nt.nodes.new("ShaderNodeAttribute")
    vattr.attribute_name = "BotanicalAttr"
    sep_va = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])

    mp_str = nt.nodes.new("ShaderNodeMapping")
    mp_str.inputs["Scale"].default_value = (22.0, 3.2, 1.0)
    nt.links.new(tc.outputs["UV"], mp_str.inputs["Vector"])

    fib_n = nt.nodes.new("ShaderNodeTexNoise")
    fib_n.inputs["Scale"].default_value = 5.5
    fib_n.inputs["Detail"].default_value = 12.0
    fib_n.inputs["Roughness"].default_value = 0.78
    nt.links.new(mp_str.outputs["Vector"], fib_n.inputs["Vector"])

    blotch = nt.nodes.new("ShaderNodeTexNoise")
    blotch.inputs["Scale"].default_value = 22.0
    blotch.inputs["Detail"].default_value = 8.0
    blotch.inputs["Distortion"].default_value = 1.2
    nt.links.new(tc.outputs["Object"], blotch.inputs["Vector"])

    # Combine distal dryness (R) + organic woody weathering blotches
    dry_fac = nt.nodes.new("ShaderNodeMath")
    dry_fac.operation = "MULTIPLY_ADD"
    dry_fac.inputs[1].default_value = 0.72
    nt.links.new(sep_va.outputs["Red"], dry_fac.inputs[0])
    b_mul = nt.nodes.new("ShaderNodeMath")
    b_mul.operation = "MULTIPLY"
    b_mul.inputs[1].default_value = 0.36
    nt.links.new(blotch.outputs["Fac"], b_mul.inputs[0])
    nt.links.new(b_mul.outputs["Value"], dry_fac.inputs[2])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.16
    ramp.color_ramp.elements[0].color = (0.135, 0.175, 0.028, 1.0)   # rich natural olive-green peduncle base
    e1 = ramp.color_ramp.elements.new(0.42)
    e1.color = (0.245, 0.220, 0.050, 1.0)                             # sun-warmed ochre-olive rachilla (IMG_5081!)
    e2 = ramp.color_ramp.elements.new(0.68)
    e2.color = (0.165, 0.105, 0.036, 1.0)                             # weathered woody cinnamon-tan stalk
    ramp.color_ramp.elements[3].position = 0.90
    ramp.color_ramp.elements[3].color = (0.068, 0.038, 0.015, 1.0)    # dry dark umber whip tip
    nt.links.new(dry_fac.outputs["Value"], ramp.inputs["Fac"])

    # Darken floral button-scar notches & woody collars strongly (G channel)
    scar_mix = nt.nodes.new("ShaderNodeMix")
    scar_mix.data_type = "RGBA"
    scar_mix.inputs[7].default_value = (0.052, 0.030, 0.012, 1.0)
    nt.links.new(sep_va.outputs["Green"], scar_mix.inputs["Factor"])
    nt.links.new(ramp.outputs["Color"], scar_mix.inputs[6])

    # Layer weathered bark micro-patina & fibrous dark grooves
    pb_diff = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["diffuse", "albedo", "diff"])
    pb_norm = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["normal_gl", "normal"])

    mp_pb = nt.nodes.new("ShaderNodeMapping")
    mp_pb.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(90.0))
    mp_pb.inputs["Scale"].default_value = (1.4, 2.6, 1.0)
    nt.links.new(tc.outputs["UV"], mp_pb.inputs["Vector"])

    col_src = scar_mix.outputs[2]
    base_norm = None
    if pb_diff and pb_norm:
        t_pd = nt.nodes.new("ShaderNodeTexImage")
        t_pd.image = load_image(pb_diff, "sRGB")
        nt.links.new(mp_pb.outputs["Vector"], t_pd.inputs["Vector"])

        patina = nt.nodes.new("ShaderNodeMix")
        patina.data_type = "RGBA"
        patina.blend_type = "MULTIPLY"
        patina.inputs["Factor"].default_value = 0.42
        nt.links.new(col_src, patina.inputs[6])
        nt.links.new(t_pd.outputs["Color"], patina.inputs[7])
        col_src = patina.outputs[2]

        t_pn = nt.nodes.new("ShaderNodeTexImage")
        t_pn.image = load_image(pb_norm, "Non-Color")
        nt.links.new(mp_pb.outputs["Vector"], t_pn.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 0.95
        nt.links.new(t_pn.outputs["Color"], nmap.inputs["Color"])
        base_norm = nmap.outputs["Normal"]

    fib_mul = nt.nodes.new("ShaderNodeMix")
    fib_mul.data_type = "RGBA"
    fib_mul.blend_type = "MULTIPLY"
    fib_mul.inputs["Factor"].default_value = 0.34
    nt.links.new(col_src, fib_mul.inputs[6])
    fib_r = nt.nodes.new("ShaderNodeValToRGB")
    fib_r.color_ramp.elements[0].position = 0.25
    fib_r.color_ramp.elements[0].color = (0.48, 0.44, 0.34, 1.0)
    fib_r.color_ramp.elements[1].position = 0.78
    fib_r.color_ramp.elements[1].color = (1.06, 1.03, 0.95, 1.0)
    nt.links.new(fib_n.outputs["Fac"], fib_r.inputs["Fac"])
    nt.links.new(fib_r.outputs["Color"], fib_mul.inputs[7])
    nt.links.new(fib_mul.outputs[2], bsdf.inputs["Base Color"])

    rmap = nt.nodes.new("ShaderNodeMapRange")
    rmap.clamp = True
    rmap.inputs["To Min"].default_value = 0.58
    rmap.inputs["To Max"].default_value = 0.90
    nt.links.new(dry_fac.outputs["Value"], rmap.inputs["Value"])
    nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.62
    bump.inputs["Distance"].default_value = 0.0024
    nt.links.new(fib_n.outputs["Fac"], bump.inputs["Height"])
    if base_norm is not None:
        nt.links.new(base_norm, bump.inputs["Normal"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_spathe_bract_material(manifest=None, name="V4_Coconut_Spathe_Woody"):
    """Residual cracked woody boat-shaped spathe bract driven by 2K palm_bark normal & weathered wood grain."""
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mf = load_manifest(manifest)

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.14, 0.085, 0.038, 1.0)
    mat.roughness = 0.88
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.88
    set_bsdf(bsdf, "Specular", 0.20)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    vattr = nt.nodes.new("ShaderNodeAttribute")
    vattr.attribute_name = "BotanicalAttr"
    sep_va = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])

    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.wave_type = "BANDS"
    wave.bands_direction = "X"
    wave.inputs["Scale"].default_value = 22.0
    wave.inputs["Distortion"].default_value = 2.4
    wave.inputs["Detail"].default_value = 7.0
    nt.links.new(tc.outputs["UV"], wave.inputs["Vector"])

    wood_n = nt.nodes.new("ShaderNodeTexNoise")
    wood_n.inputs["Scale"].default_value = 42.0
    wood_n.inputs["Detail"].default_value = 10.0
    nt.links.new(tc.outputs["UV"], wood_n.inputs["Vector"])

    pb_diff = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["diffuse", "albedo", "diff"])
    pb_norm = _find_manifest_texture(mf, ["palm_bark", "palm_tree_bark"], ["normal_gl", "normal"])
    mp_pb = nt.nodes.new("ShaderNodeMapping")
    mp_pb.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(90.0))
    mp_pb.inputs["Scale"].default_value = (1.5, 2.2, 1.0)
    nt.links.new(tc.outputs["UV"], mp_pb.inputs["Vector"])

    col_mix = nt.nodes.new("ShaderNodeMix")
    col_mix.data_type = "RGBA"
    col_mix.inputs[6].default_value = (0.095, 0.056, 0.026, 1.0)  # weathered dark bark exterior
    col_mix.inputs[7].default_value = (0.26, 0.165, 0.072, 1.0)   # warm golden-tan fibrous inner canoe
    nt.links.new(sep_va.outputs["Red"], col_mix.inputs["Factor"])

    col_src = col_mix.outputs[2]
    base_norm = None
    if pb_diff and pb_norm:
        t_pd = nt.nodes.new("ShaderNodeTexImage")
        t_pd.image = load_image(pb_diff, "sRGB")
        nt.links.new(mp_pb.outputs["Vector"], t_pd.inputs["Vector"])
        m_pd = nt.nodes.new("ShaderNodeMix")
        m_pd.data_type = "RGBA"
        m_pd.blend_type = "MULTIPLY"
        m_pd.inputs["Factor"].default_value = 0.65
        nt.links.new(col_src, m_pd.inputs[6])
        nt.links.new(t_pd.outputs["Color"], m_pd.inputs[7])
        col_src = m_pd.outputs[2]

        t_pn = nt.nodes.new("ShaderNodeTexImage")
        t_pn.image = load_image(pb_norm, "Non-Color")
        nt.links.new(mp_pb.outputs["Vector"], t_pn.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 1.65
        nt.links.new(t_pn.outputs["Color"], nmap.inputs["Color"])
        base_norm = nmap.outputs["Normal"]

    mul_w = nt.nodes.new("ShaderNodeMix")
    mul_w.data_type = "RGBA"
    mul_w.blend_type = "MULTIPLY"
    mul_w.inputs["Factor"].default_value = 0.32
    nt.links.new(col_src, mul_w.inputs[6])
    w_ramp = nt.nodes.new("ShaderNodeValToRGB")
    w_ramp.color_ramp.elements[0].position = 0.20
    w_ramp.color_ramp.elements[0].color = (0.48, 0.43, 0.36, 1.0)
    w_ramp.color_ramp.elements[1].position = 0.85
    w_ramp.color_ramp.elements[1].color = (1.08, 1.04, 0.96, 1.0)
    nt.links.new(wave.outputs["Fac"], w_ramp.inputs["Fac"])
    nt.links.new(w_ramp.outputs["Color"], mul_w.inputs[7])
    nt.links.new(mul_w.outputs[2], bsdf.inputs["Base Color"])

    b_comb = nt.nodes.new("ShaderNodeMath")
    b_comb.operation = "MULTIPLY_ADD"
    b_comb.inputs[1].default_value = 0.55
    nt.links.new(wave.outputs["Fac"], b_comb.inputs[0])
    wn_s = nt.nodes.new("ShaderNodeMath")
    wn_s.operation = "MULTIPLY"
    wn_s.inputs[1].default_value = 0.45
    nt.links.new(wood_n.outputs["Fac"], wn_s.inputs[0])
    nt.links.new(wn_s.outputs["Value"], b_comb.inputs[2])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.65
    bump.inputs["Distance"].default_value = 0.0028
    nt.links.new(b_comb.outputs["Value"], bump.inputs["Height"])
    if base_norm is not None:
        nt.links.new(base_norm, bump.inputs["Normal"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_palm_frond_material(manifest=None, name="V4_Palm_Frond_Botanical", age_tint=0.0):
    """
    Translucent sunlit *Cocos nucifera* pinnate frond shader:
    - Uses 2048x2048 `palm_frond_leaflet` PBR maps (albedo, normal_gl, roughness, sss) from manifest.json
      aligned to leaflet UV (U=0.5 raised golden-green central midrib, V=0..1 base to tip), blended with
      organic object-space variegation, sun-weathered leaflet tips, and woody-green rachis spine!
    - Principled BSDF (Subsurface + waxy satin cuticle) mixed with golden-lime Translucent BSDF
      so golden-hour sunlight filters luminously through every overlapping canopy leaflet!
    """
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mf = load_manifest(manifest)

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.11, 0.30, 0.04, 1.0)
    mat.roughness = 0.34
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Specular", 0.38)
    set_bsdf(bsdf, "Coat", 0.16)
    set_bsdf(bsdf, "Coat Roughness", 0.24)
    set_bsdf(bsdf, "Subsurface", 0.22)
    set_bsdf(bsdf, "Subsurface Scale", 0.005)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep_uv = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["UV"], sep_uv.inputs["Vector"])

    vattr = nt.nodes.new("ShaderNodeAttribute")
    vattr.attribute_name = "BotanicalAttr"
    sep_va = nt.nodes.new("ShaderNodeSeparateColor")
    nt.links.new(vattr.outputs["Color"], sep_va.inputs["Color"])

    # Broad subtle leaf variegation in world/object space so adjacent leaflets differ organically
    macro_n = nt.nodes.new("ShaderNodeTexNoise")
    macro_n.inputs["Scale"].default_value = 4.5
    macro_n.inputs["Detail"].default_value = 4.0
    nt.links.new(tc.outputs["Object"], macro_n.inputs["Vector"])

    fr_alb = _find_manifest_texture(mf, ["palm_frond_leaflet", "palm_frond"], ["albedo", "diffuse", "diff", "color"])
    fr_nor = _find_manifest_texture(mf, ["palm_frond_leaflet", "palm_frond"], ["normal_gl", "normal", "norm"])
    fr_rgh = _find_manifest_texture(mf, ["palm_frond_leaflet", "palm_frond"], ["roughness", "rough"])
    fr_sss = _find_manifest_texture(mf, ["palm_frond_leaflet", "palm_frond"], ["sss"])

    if fr_alb and fr_nor:
        t_al = nt.nodes.new("ShaderNodeTexImage")
        t_al.image = load_image(fr_alb, "sRGB")
        nt.links.new(tc.outputs["UV"], t_al.inputs["Vector"])

        hsv = nt.nodes.new("ShaderNodeHueSaturation")
        hsv.inputs["Hue"].default_value = 0.50 - age_tint * 0.035
        hsv.inputs["Saturation"].default_value = 1.05 - age_tint * 0.08
        hsv.inputs["Value"].default_value = 0.92 + age_tint * 0.12
        nt.links.new(t_al.outputs["Color"], hsv.inputs["Color"])

        # Subtle organic tonal modulation across leaflets
        var_ramp = nt.nodes.new("ShaderNodeValToRGB")
        var_ramp.color_ramp.elements[0].position = 0.25
        var_ramp.color_ramp.elements[0].color = (0.76, 0.80, 0.72, 1.0)
        var_ramp.color_ramp.elements[1].position = 0.82
        var_ramp.color_ramp.elements[1].color = (1.18, 1.15, 0.96, 1.0)
        nt.links.new(macro_n.outputs["Fac"], var_ramp.inputs["Fac"])

        var_mul = nt.nodes.new("ShaderNodeMix")
        var_mul.data_type = "RGBA"
        var_mul.blend_type = "MULTIPLY"
        var_mul.inputs["Factor"].default_value = 0.62
        nt.links.new(hsv.outputs["Color"], var_mul.inputs[6])
        nt.links.new(var_ramp.outputs["Color"], var_mul.inputs[7])
        blade_col_out = var_mul.outputs[2]

        t_nr = nt.nodes.new("ShaderNodeTexImage")
        t_nr.image = load_image(fr_nor, "Non-Color")
        nt.links.new(tc.outputs["UV"], t_nr.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = 0.85
        nt.links.new(t_nr.outputs["Color"], nmap.inputs["Color"])
        norm_out = nmap.outputs["Normal"]

        if fr_rgh:
            t_rg = nt.nodes.new("ShaderNodeTexImage")
            t_rg.image = load_image(fr_rgh, "Non-Color")
            nt.links.new(tc.outputs["UV"], t_rg.inputs["Vector"])
            rmap = nt.nodes.new("ShaderNodeMapRange")
            rmap.clamp = True
            rmap.inputs["To Min"].default_value = 0.26
            rmap.inputs["To Max"].default_value = 0.44
            nt.links.new(t_rg.outputs["Color"], rmap.inputs["Value"])
            nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])
        else:
            bsdf.inputs["Roughness"].default_value = 0.34
    else:
        u_sub = nt.nodes.new("ShaderNodeMath")
        u_sub.operation = "SUBTRACT"
        u_sub.inputs[1].default_value = 0.5
        nt.links.new(sep_uv.outputs["X"], u_sub.inputs[0])
        u_abs = nt.nodes.new("ShaderNodeMath")
        u_abs.operation = "ABSOLUTE"
        nt.links.new(u_sub.outputs["Value"], u_abs.inputs[0])

        midrib_mask = nt.nodes.new("ShaderNodeMapRange")
        midrib_mask.clamp = True
        midrib_mask.inputs["From Min"].default_value = 0.095
        midrib_mask.inputs["From Max"].default_value = 0.015
        nt.links.new(u_abs.outputs["Value"], midrib_mask.inputs["Value"])

        mp_vein = nt.nodes.new("ShaderNodeMapping")
        mp_vein.inputs["Scale"].default_value = (42.0, 3.0, 1.0)
        nt.links.new(tc.outputs["UV"], mp_vein.inputs["Vector"])
        vein_n = nt.nodes.new("ShaderNodeTexNoise")
        vein_n.inputs["Scale"].default_value = 4.2
        vein_n.inputs["Detail"].default_value = 6.0
        nt.links.new(mp_vein.outputs["Vector"], vein_n.inputs["Vector"])

        blade_ramp = nt.nodes.new("ShaderNodeValToRGB")
        blade_ramp.color_ramp.elements[0].position = 0.25
        blade_ramp.color_ramp.elements[0].color = (0.032 + age_tint * 0.03, 0.135, 0.014, 1.0)
        e_b1 = blade_ramp.color_ramp.elements.new(0.62)
        e_b1.color = (0.072 + age_tint * 0.04, 0.205, 0.020, 1.0)
        blade_ramp.color_ramp.elements[2].position = 0.90
        blade_ramp.color_ramp.elements[2].color = (0.145 + age_tint * 0.05, 0.265, 0.028, 1.0)
        nt.links.new(macro_n.outputs["Fac"], blade_ramp.inputs["Fac"])

        mid_mix = nt.nodes.new("ShaderNodeMix")
        mid_mix.data_type = "RGBA"
        mid_mix.inputs[7].default_value = (0.29, 0.37, 0.055, 1.0)
        nt.links.new(midrib_mask.outputs["Result"], mid_mix.inputs["Factor"])
        nt.links.new(blade_ramp.outputs["Color"], mid_mix.inputs[6])
        blade_col_out = mid_mix.outputs[2]

        rmap = nt.nodes.new("ShaderNodeMapRange")
        rmap.clamp = True
        rmap.inputs["To Min"].default_value = 0.28
        rmap.inputs["To Max"].default_value = 0.44
        nt.links.new(vein_n.outputs["Fac"], rmap.inputs["Value"])
        nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])

        bump = nt.nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = 0.16
        bump.inputs["Distance"].default_value = 0.0012
        nt.links.new(vein_n.outputs["Fac"], bump.inputs["Height"])
        norm_out = bump.outputs["Normal"]

    # Subtle weathered golden-brown dry leaflet tips (B channel)
    tip_mix = nt.nodes.new("ShaderNodeMix")
    tip_mix.data_type = "RGBA"
    tip_mix.inputs[7].default_value = (0.28, 0.19, 0.048, 1.0)
    nt.links.new(sep_va.outputs["Blue"], tip_mix.inputs["Factor"])
    nt.links.new(blade_col_out, tip_mix.inputs[6])

    # Rachis spine color (R == 1.0): woody brown petiole base -> golden-olive heavy rachis -> green tip
    rach_ramp = nt.nodes.new("ShaderNodeValToRGB")
    rach_ramp.color_ramp.elements[0].position = 0.02
    rach_ramp.color_ramp.elements[0].color = (0.15, 0.095, 0.036, 1.0)
    e_r1 = rach_ramp.color_ramp.elements.new(0.22)
    e_r1.color = (0.27, 0.29, 0.048, 1.0)
    rach_ramp.color_ramp.elements[2].position = 0.78
    rach_ramp.color_ramp.elements[2].color = (0.17, 0.28, 0.032, 1.0)
    nt.links.new(sep_uv.outputs["Y"], rach_ramp.inputs["Fac"])

    final_col = nt.nodes.new("ShaderNodeMix")
    final_col.data_type = "RGBA"
    nt.links.new(sep_va.outputs["Red"], final_col.inputs["Factor"])
    nt.links.new(tip_mix.outputs[2], final_col.inputs[6])
    nt.links.new(rach_ramp.outputs["Color"], final_col.inputs[7])
    nt.links.new(final_col.outputs[2], bsdf.inputs["Base Color"])
    nt.links.new(norm_out, bsdf.inputs["Normal"])

    # Golden-green backlighting translucency (modulated by SSS map when available, disabled on rachis)
    inv_r = nt.nodes.new("ShaderNodeMath")
    inv_r.operation = "SUBTRACT"
    inv_r.inputs[0].default_value = 1.0
    nt.links.new(sep_va.outputs["Red"], inv_r.inputs[1])

    if fr_sss:
        t_sss = nt.nodes.new("ShaderNodeTexImage")
        t_sss.image = load_image(fr_sss, "Non-Color")
        nt.links.new(tc.outputs["UV"], t_sss.inputs["Vector"])
        sss_mul = nt.nodes.new("ShaderNodeMath")
        sss_mul.operation = "MULTIPLY"
        nt.links.new(inv_r.outputs["Value"], sss_mul.inputs[0])
        nt.links.new(t_sss.outputs["Color"], sss_mul.inputs[1])
        trans_fac = nt.nodes.new("ShaderNodeMath")
        trans_fac.operation = "MULTIPLY"
        trans_fac.inputs[1].default_value = 0.34
        nt.links.new(sss_mul.outputs["Value"], trans_fac.inputs[0])
    else:
        trans_fac = nt.nodes.new("ShaderNodeMath")
        trans_fac.operation = "MULTIPLY"
        trans_fac.inputs[1].default_value = 0.28
        nt.links.new(inv_r.outputs["Value"], trans_fac.inputs[0])

    translucent = nt.nodes.new("ShaderNodeBsdfTranslucent")
    translucent.inputs["Color"].default_value = (0.28, 0.50, 0.045, 1.0)
    nt.links.new(norm_out, translucent.inputs["Normal"])

    sh_mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(trans_fac.outputs["Value"], sh_mix.inputs["Fac"])
    nt.links.new(bsdf.outputs["BSDF"], sh_mix.inputs[1])
    nt.links.new(translucent.outputs["BSDF"], sh_mix.inputs[2])
    nt.links.new(sh_mix.outputs["Shader"], out.inputs["Surface"])
    return mat


def make_botanical_calyx_material(name="V4_Botanical_Calyx"):
    """Organic olive-green-to-weathered-cinnamon overlapping coconut calyx bracts."""
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.26, 0.20, 0.07, 1.0)
    mat.roughness = 0.76
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.76
    set_bsdf(bsdf, "Specular", 0.24)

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

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 58.0
    noise.inputs["Detail"].default_value = 9.0
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])

    mix_f = nt.nodes.new("ShaderNodeMath")
    mix_f.operation = "MULTIPLY_ADD"
    mix_f.inputs[1].default_value = 24.0
    nt.links.new(rad.outputs["Value"], mix_f.inputs[0])
    nt.links.new(noise.outputs["Fac"], mix_f.inputs[2])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.42
    ramp.color_ramp.elements[0].color = (0.145, 0.21, 0.032, 1.0)
    e1 = ramp.color_ramp.elements.new(0.76)
    e1.color = (0.20, 0.135, 0.042, 1.0)
    ramp.color_ramp.elements[2].position = 1.0
    ramp.color_ramp.elements[2].color = (0.095, 0.055, 0.020, 1.0)
    nt.links.new(mix_f.outputs["Value"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.46
    bump.inputs["Distance"].default_value = 0.0024
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_hy3d_coconut_material(
    stem="miami_coconut_fresh",
    prunable=False,
    hsv_hue=0.504,
    hsv_sat=1.14,
    hsv_val=0.86,
):
    """Hunyuan3D-2.1 full-PBR Miami green coconut shader (+ fibrous white-pith crown reveal when prunable)."""
    asset_dir = os.path.join(AI_ASSETS_DIR, stem)
    tag = "Prunable" if prunable else f"Cluster_{int(hsv_hue*1000)}_{int(hsv_sat*100)}_{int(hsv_val*100)}"
    mat_name = f"V4_{stem}_{tag}"
    existing = bpy.data.materials.get(mat_name)
    if existing is not None:
        return existing

    mat = bpy.data.materials.new(mat_name)
    mat.use_nodes = True
    mat.diffuse_color = (0.24, 0.50, 0.11, 1.0) if "fresh" in stem else (0.45, 0.47, 0.14, 1.0)
    mat.roughness = 0.56
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Metallic"].default_value = 0.0
    set_bsdf(bsdf, "Specular", 0.30)
    set_bsdf(bsdf, "Coat", 0.02)
    set_bsdf(bsdf, "Coat Roughness", 0.45)
    set_bsdf(bsdf, "Subsurface", 0.035)
    set_bsdf(bsdf, "Subsurface Scale", 0.003)

    albedo = nt.nodes.new("ShaderNodeTexImage")
    albedo.image = load_image(os.path.join(asset_dir, f"{stem}.jpg"), "sRGB")

    hsv = nt.nodes.new("ShaderNodeHueSaturation")
    hsv.inputs["Hue"].default_value = hsv_hue
    hsv.inputs["Saturation"].default_value = hsv_sat
    hsv.inputs["Value"].default_value = hsv_val
    nt.links.new(albedo.outputs["Color"], hsv.inputs["Color"])

    rough_tex = nt.nodes.new("ShaderNodeTexImage")
    rough_tex.image = load_image(os.path.join(asset_dir, f"{stem}_roughness.jpg"), "Non-Color")
    rmap = nt.nodes.new("ShaderNodeMapRange")
    rmap.inputs["From Min"].default_value = 0.0
    rmap.inputs["From Max"].default_value = 1.0
    rmap.inputs["To Min"].default_value = 0.46
    rmap.inputs["To Max"].default_value = 0.88
    nt.links.new(rough_tex.outputs["Color"], rmap.inputs["Value"])

    bw = nt.nodes.new("ShaderNodeRGBToBW")
    nt.links.new(albedo.outputs["Color"], bw.inputs["Color"])
    bmp = nt.nodes.new("ShaderNodeBump")
    bmp.inputs["Strength"].default_value = 0.25
    bmp.inputs["Distance"].default_value = 0.0024
    nt.links.new(bw.outputs["Val"], bmp.inputs["Height"])

    if not prunable:
        nt.links.new(hsv.outputs["Color"], bsdf.inputs["Base Color"])
        nt.links.new(rmap.outputs["Result"], bsdf.inputs["Roughness"])
        nt.links.new(bmp.outputs["Normal"], bsdf.inputs["Normal"])
    else:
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

        crown_noise = nt.nodes.new("ShaderNodeTexNoise")
        crown_noise.inputs["Scale"].default_value = 140.0
        crown_noise.inputs["Detail"].default_value = 10.0
        crown_noise.inputs["Roughness"].default_value = 0.78
        nt.links.new(tc.outputs["Object"], crown_noise.inputs["Vector"])

        skin_noise = nt.nodes.new("ShaderNodeTexNoise")
        skin_noise.inputs["Scale"].default_value = 28.0
        skin_noise.inputs["Detail"].default_value = 6.0
        skin_noise.inputs["Roughness"].default_value = 0.65
        nt.links.new(tc.outputs["Object"], skin_noise.inputs["Vector"])

        speck_noise = nt.nodes.new("ShaderNodeTexNoise")
        speck_noise.inputs["Scale"].default_value = 190.0
        speck_noise.inputs["Detail"].default_value = 8.0
        speck_noise.inputs["Roughness"].default_value = 0.72
        nt.links.new(tc.outputs["Object"], speck_noise.inputs["Vector"])

        n_off = nt.nodes.new("ShaderNodeMath")
        n_off.operation = "MULTIPLY_ADD"
        n_off.inputs[1].default_value = 0.0042
        nt.links.new(crown_noise.outputs["Fac"], n_off.inputs[0])
        nt.links.new(rad.outputs["Value"], n_off.inputs[2])

        # 1. Clean procedural fresh green shoulder (erases 100% of baked brown calyx decals z>=0.110, r<=0.052)
        z_erase = nt.nodes.new("ShaderNodeMapRange")
        z_erase.clamp = True
        z_erase.inputs["From Min"].default_value = 0.110
        z_erase.inputs["From Max"].default_value = 0.124
        nt.links.new(sep.outputs["Z"], z_erase.inputs["Value"])

        r_erase = nt.nodes.new("ShaderNodeMapRange")
        r_erase.clamp = True
        r_erase.inputs["From Min"].default_value = 0.052
        r_erase.inputs["From Max"].default_value = 0.036
        nt.links.new(n_off.outputs["Value"], r_erase.inputs["Value"])

        calyx_erase_mask = nt.nodes.new("ShaderNodeMath")
        calyx_erase_mask.operation = "MULTIPLY"
        nt.links.new(r_erase.outputs["Result"], calyx_erase_mask.inputs[0])
        nt.links.new(z_erase.outputs["Result"], calyx_erase_mask.inputs[1])

        green_ramp = nt.nodes.new("ShaderNodeValToRGB")
        green_ramp.color_ramp.elements[0].position = 0.25
        green_ramp.color_ramp.elements[0].color = (0.115, 0.255, 0.028, 1.0)
        green_ramp.color_ramp.elements[1].position = 0.78
        green_ramp.color_ramp.elements[1].color = (0.175, 0.345, 0.045, 1.0)
        nt.links.new(skin_noise.outputs["Fac"], green_ramp.inputs["Fac"])

        speck_ramp = nt.nodes.new("ShaderNodeValToRGB")
        speck_ramp.color_ramp.elements[0].position = 0.72
        speck_ramp.color_ramp.elements[0].color = (1.0, 1.0, 1.0, 1.0)
        speck_ramp.color_ramp.elements[1].position = 0.86
        speck_ramp.color_ramp.elements[1].color = (0.48, 0.42, 0.24, 1.0)
        nt.links.new(speck_noise.outputs["Fac"], speck_ramp.inputs["Fac"])

        green_specked = nt.nodes.new("ShaderNodeMix")
        green_specked.data_type = "RGBA"
        green_specked.blend_type = "MULTIPLY"
        green_specked.inputs["Factor"].default_value = 0.35
        nt.links.new(green_ramp.outputs["Color"], green_specked.inputs[6])
        nt.links.new(speck_ramp.outputs["Color"], green_specked.inputs[7])

        mix_clean_green = nt.nodes.new("ShaderNodeMix")
        mix_clean_green.data_type = "RGBA"
        nt.links.new(calyx_erase_mask.outputs["Value"], mix_clean_green.inputs["Factor"])
        nt.links.new(hsv.outputs["Color"], mix_clean_green.inputs[6])
        nt.links.new(green_specked.outputs[2], mix_clean_green.inputs[7])

        # 2. Natural matte calyx scar (r<=0.024, z>=0.126) matching IMG_0050/IMG_5073 (NO glow!)
        z_scar = nt.nodes.new("ShaderNodeMapRange")
        z_scar.clamp = True
        z_scar.inputs["From Min"].default_value = 0.126
        z_scar.inputs["From Max"].default_value = 0.132
        nt.links.new(sep.outputs["Z"], z_scar.inputs["Value"])

        collar_rad = nt.nodes.new("ShaderNodeMapRange")
        collar_rad.clamp = True
        collar_rad.inputs["From Min"].default_value = 0.0290
        collar_rad.inputs["From Max"].default_value = 0.0210
        nt.links.new(n_off.outputs["Value"], collar_rad.inputs["Value"])

        collar_mask = nt.nodes.new("ShaderNodeMath")
        collar_mask.operation = "MULTIPLY"
        nt.links.new(collar_rad.outputs["Result"], collar_mask.inputs[0])
        nt.links.new(z_scar.outputs["Result"], collar_mask.inputs[1])

        scar_rad = nt.nodes.new("ShaderNodeMapRange")
        scar_rad.clamp = True
        scar_rad.inputs["From Min"].default_value = 0.0235
        scar_rad.inputs["From Max"].default_value = 0.0155
        nt.links.new(n_off.outputs["Value"], scar_rad.inputs["Value"])

        scar_mask = nt.nodes.new("ShaderNodeMath")
        scar_mask.operation = "MULTIPLY"
        nt.links.new(scar_rad.outputs["Result"], scar_mask.inputs[0])
        nt.links.new(z_scar.outputs["Result"], scar_mask.inputs[1])

        center_rad = nt.nodes.new("ShaderNodeMapRange")
        center_rad.clamp = True
        center_rad.inputs["From Min"].default_value = 0.0125
        center_rad.inputs["From Max"].default_value = 0.0050
        nt.links.new(n_off.outputs["Value"], center_rad.inputs["Value"])

        center_mask = nt.nodes.new("ShaderNodeMath")
        center_mask.operation = "MULTIPLY"
        nt.links.new(center_rad.outputs["Result"], center_mask.inputs[0])
        nt.links.new(z_scar.outputs["Result"], center_mask.inputs[1])

        pith_ramp = nt.nodes.new("ShaderNodeValToRGB")
        pith_ramp.color_ramp.elements[0].position = 0.28
        pith_ramp.color_ramp.elements[0].color = (0.34, 0.31, 0.17, 1.0)
        pith_ramp.color_ramp.elements[1].position = 0.72
        pith_ramp.color_ramp.elements[1].color = (0.44, 0.40, 0.23, 1.0)
        nt.links.new(crown_noise.outputs["Fac"], pith_ramp.inputs["Fac"])

        center_ramp = nt.nodes.new("ShaderNodeValToRGB")
        center_ramp.color_ramp.elements[0].position = 0.25
        center_ramp.color_ramp.elements[0].color = (0.20, 0.12, 0.048, 1.0)
        center_ramp.color_ramp.elements[1].position = 0.72
        center_ramp.color_ramp.elements[1].color = (0.29, 0.19, 0.075, 1.0)
        nt.links.new(crown_noise.outputs["Fac"], center_ramp.inputs["Fac"])

        mix_collar = nt.nodes.new("ShaderNodeMix")
        mix_collar.data_type = "RGBA"
        mix_collar.inputs[7].default_value = (0.20, 0.32, 0.06, 1.0)
        nt.links.new(collar_mask.outputs["Value"], mix_collar.inputs["Factor"])
        nt.links.new(mix_clean_green.outputs[2], mix_collar.inputs[6])

        mix_scar = nt.nodes.new("ShaderNodeMix")
        mix_scar.data_type = "RGBA"
        nt.links.new(scar_mask.outputs["Value"], mix_scar.inputs["Factor"])
        nt.links.new(mix_collar.outputs[2], mix_scar.inputs[6])
        nt.links.new(pith_ramp.outputs["Color"], mix_scar.inputs[7])

        mix_center = nt.nodes.new("ShaderNodeMix")
        mix_center.data_type = "RGBA"
        nt.links.new(center_mask.outputs["Value"], mix_center.inputs["Factor"])
        nt.links.new(mix_scar.outputs[2], mix_center.inputs[6])
        nt.links.new(center_ramp.outputs["Color"], mix_center.inputs[7])
        nt.links.new(mix_center.outputs[2], bsdf.inputs["Base Color"])

        # Matte roughness/specular/coat/SSS suppression on scar & erased shoulder
        mix_r = nt.nodes.new("ShaderNodeMix")
        mix_r.data_type = "FLOAT"
        mix_r.inputs[3].default_value = 0.88
        nt.links.new(scar_mask.outputs["Value"], mix_r.inputs["Factor"])
        nt.links.new(rmap.outputs["Result"], mix_r.inputs[2])
        nt.links.new(mix_r.outputs[0], bsdf.inputs["Roughness"])

        for cands, base_val, scar_val in (
            (("Specular IOR Level", "Specular"), 0.30, 0.09),
            (("Coat Weight", "Clearcoat"), 0.02, 0.0),
            (("Subsurface Weight", "Subsurface"), 0.035, 0.0),
        ):
            sock = next((bsdf.inputs[k] for k in cands if k in bsdf.inputs), None)
            if sock is not None:
                mnode = nt.nodes.new("ShaderNodeMix")
                mnode.data_type = "FLOAT"
                mnode.inputs[2].default_value = base_val
                mnode.inputs[3].default_value = scar_val
                nt.links.new(scar_mask.outputs["Value"], mnode.inputs["Factor"])
                nt.links.new(mnode.outputs[0], sock)

        # Attenuate old baked albedo bump across calyx_erase_mask, apply fibrous scar bump
        inv_erase = nt.nodes.new("ShaderNodeMath")
        inv_erase.operation = "SUBTRACT"
        inv_erase.inputs[0].default_value = 1.0
        nt.links.new(calyx_erase_mask.outputs["Value"], inv_erase.inputs[1])

        bmp_strength = nt.nodes.new("ShaderNodeMath")
        bmp_strength.operation = "MULTIPLY"
        bmp_strength.inputs[1].default_value = 0.25
        nt.links.new(inv_erase.outputs["Value"], bmp_strength.inputs[0])
        nt.links.new(bmp_strength.outputs["Value"], bmp.inputs["Strength"])

        pith_bmp_str = nt.nodes.new("ShaderNodeMath")
        pith_bmp_str.operation = "MULTIPLY"
        pith_bmp_str.inputs[1].default_value = 0.28
        nt.links.new(scar_mask.outputs["Value"], pith_bmp_str.inputs[0])

        bmp_pith = nt.nodes.new("ShaderNodeBump")
        bmp_pith.inputs["Distance"].default_value = 0.0018
        nt.links.new(pith_bmp_str.outputs["Value"], bmp_pith.inputs["Strength"])
        nt.links.new(crown_noise.outputs["Fac"], bmp_pith.inputs["Height"])
        nt.links.new(bmp.outputs["Normal"], bmp_pith.inputs["Normal"])
        nt.links.new(bmp_pith.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_coconut_meat_material(name="V4_Coconut_White_Meat"):
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.96, 0.94, 0.85, 1.0)
    mat.roughness = 0.28
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.95, 0.93, 0.86, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.28
    set_bsdf(bsdf, "Subsurface", 0.35)
    set_bsdf(bsdf, "Subsurface Scale", 0.003)
    set_bsdf(bsdf, "Coat", 0.26)
    set_bsdf(bsdf, "Coat Roughness", 0.14)
    return mat


def make_conical_cork_material(name="V4_Conical_Cork_Pith"):
    """Moist matte coconut pith warming to toasted golden-tan coir at the tapered spear tip (zero glow!)."""
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.62, 0.56, 0.42, 1.0)
    mat.roughness = 0.74
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.74
    set_bsdf(bsdf, "Specular", 0.14)
    set_bsdf(bsdf, "Subsurface", 0.05)
    set_bsdf(bsdf, "Subsurface Scale", 0.002)
    set_bsdf(bsdf, "Coat", 0.02)
    set_bsdf(bsdf, "Coat Roughness", 0.42)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 110.0
    noise.inputs["Detail"].default_value = 8.0
    nt.links.new(tc.outputs["Object"], noise.inputs["Vector"])

    z_grad = nt.nodes.new("ShaderNodeMapRange")
    z_grad.clamp = True
    z_grad.inputs["From Min"].default_value = 0.004
    z_grad.inputs["From Max"].default_value = 0.038
    nt.links.new(sep.outputs["Z"], z_grad.inputs["Value"])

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
    ramp.color_ramp.elements[0].color = (0.34, 0.21, 0.09, 1.0)
    e_mid = ramp.color_ramp.elements.new(0.48)
    e_mid.color = (0.48, 0.42, 0.27, 1.0)
    ramp.color_ramp.elements[2].position = 0.84
    ramp.color_ramp.elements[2].color = (0.56, 0.52, 0.38, 1.0)
    nt.links.new(comb.outputs["Value"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.28
    bump.inputs["Distance"].default_value = 0.0014
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_brushed_steel_material(name="V4_Brushed_304_Steel", roughness=0.20, tint=(0.85, 0.86, 0.88), aniso=0.62):
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (*tint, 1.0)
    mat.metallic = 0.92
    mat.roughness = roughness
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (*tint, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.97
    set_bsdf(bsdf, "Anisotropic", aniso)
    set_bsdf(bsdf, "Anisotropic Rotation", 0.25)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (14.0, 14.0, 280.0)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])

    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 4.2
    noise.inputs["Detail"].default_value = 6.0
    noise.inputs["Roughness"].default_value = 0.65
    nt.links.new(mp.outputs["Vector"], noise.inputs["Vector"])

    r_map = nt.nodes.new("ShaderNodeMapRange")
    r_map.inputs["From Min"].default_value = 0.25
    r_map.inputs["From Max"].default_value = 0.75
    r_map.inputs["To Min"].default_value = max(0.08, roughness - 0.055)
    r_map.inputs["To Max"].default_value = min(0.42, roughness + 0.075)
    nt.links.new(noise.outputs["Fac"], r_map.inputs["Value"])
    nt.links.new(r_map.outputs["Result"], bsdf.inputs["Roughness"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.032
    bump.inputs["Distance"].default_value = 0.0004
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_ball_glass_material(name="V4_Ball_SodaLime_Glass"):
    """Crisp 32 oz Ball® Wide Mouth soda-lime glass (IOR 1.51) with embossed logo bump & optical volume."""
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.80, 0.92, 0.88, 0.32)
    mat.roughness = 0.025
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.992, 0.998, 0.995, 1.0)
    bsdf.inputs["IOR"].default_value = 1.51
    set_bsdf(bsdf, "Transmission", 1.0)
    set_bsdf(bsdf, "Coat", 0.35)
    set_bsdf(bsdf, "Coat Roughness", 0.010)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    neg_y = nt.nodes.new("ShaderNodeMath")
    neg_y.operation = "MULTIPLY"
    neg_y.inputs[1].default_value = -1.0
    nt.links.new(sep.outputs["Y"], neg_y.inputs[0])

    atan = nt.nodes.new("ShaderNodeMath")
    atan.operation = "ARCTAN2"
    nt.links.new(sep.outputs["X"], atan.inputs[0])
    nt.links.new(neg_y.outputs["Value"], atan.inputs[1])

    u_map = nt.nodes.new("ShaderNodeMapRange")
    u_map.clamp = True
    u_map.inputs["From Min"].default_value = -0.80
    u_map.inputs["From Max"].default_value = 0.80
    nt.links.new(atan.outputs["Value"], u_map.inputs["Value"])

    v_map = nt.nodes.new("ShaderNodeMapRange")
    v_map.clamp = True
    v_map.inputs["From Min"].default_value = 0.022
    v_map.inputs["From Max"].default_value = 0.120
    nt.links.new(sep.outputs["Z"], v_map.inputs["Value"])

    comb = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(u_map.outputs["Result"], comb.inputs["X"])
    nt.links.new(v_map.outputs["Result"], comb.inputs["Y"])

    emboss_tex = nt.nodes.new("ShaderNodeTexImage")
    emboss_tex.image = load_image(os.path.join(TEX_DIR, "ball_emboss.png"), "Non-Color")
    emboss_tex.extension = "CLIP"
    nt.links.new(comb.outputs["Vector"], emboss_tex.inputs["Vector"])

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.62
    bump.inputs["Distance"].default_value = 0.0020
    nt.links.new(emboss_tex.outputs["Color"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    # Subtle chilled mist roughness gradient (very slight chill frost on lower jar, crisp crystal clear above)
    r_noise = nt.nodes.new("ShaderNodeTexNoise")
    r_noise.inputs["Scale"].default_value = 34.0
    r_noise.inputs["Detail"].default_value = 4.0
    nt.links.new(tc.outputs["Object"], r_noise.inputs["Vector"])
    r_map = nt.nodes.new("ShaderNodeMapRange")
    r_map.inputs["From Min"].default_value = 0.30
    r_map.inputs["From Max"].default_value = 0.75
    r_map.inputs["To Min"].default_value = 0.008
    r_map.inputs["To Max"].default_value = 0.030
    nt.links.new(r_noise.outputs["Fac"], r_map.inputs["Value"])
    nt.links.new(r_map.outputs["Result"], bsdf.inputs["Roughness"])

    vol = nt.nodes.new("ShaderNodeVolumeAbsorption")
    vol.inputs["Color"].default_value = (0.91, 0.975, 0.935, 1.0)
    vol.inputs["Density"].default_value = 1.35

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    nt.links.new(vol.outputs["Volume"], out.inputs["Volume"])
    return mat


def make_coconut_water_material(name="V4_Coco_Water_Liquid", milky=0.14):
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.93, 0.96, 0.94, 0.84)
    mat.roughness = 0.03
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.986, 0.990, 0.965, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.022
    bsdf.inputs["IOR"].default_value = 1.333
    set_bsdf(bsdf, "Transmission", 0.91)
    set_bsdf(bsdf, "Subsurface", 0.14)
    set_bsdf(bsdf, "Subsurface Scale", 0.006)
    set_bsdf(bsdf, "Coat", 0.45)
    set_bsdf(bsdf, "Coat Roughness", 0.01)

    vol_abs = nt.nodes.new("ShaderNodeVolumeAbsorption")
    vol_abs.inputs["Color"].default_value = (0.98, 0.986, 0.955, 1.0)
    vol_abs.inputs["Density"].default_value = 0.42

    vol_scat = nt.nodes.new("ShaderNodeVolumeScatter")
    vol_scat.inputs["Color"].default_value = (0.99, 0.99, 0.96, 1.0)
    vol_scat.inputs["Density"].default_value = milky * 15.0
    vol_scat.inputs["Anisotropy"].default_value = 0.56

    vol_add = nt.nodes.new("ShaderNodeAddShader")
    nt.links.new(vol_abs.outputs["Volume"], vol_add.inputs[0])
    nt.links.new(vol_scat.outputs["Volume"], vol_add.inputs[1])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    nt.links.new(vol_add.outputs["Shader"], out.inputs["Volume"])
    return mat


def make_dew_droplet_material(name="V4_Chilled_Dew_Droplet"):
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.95, 0.98, 1.0, 0.55)
    mat.roughness = 0.01
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.008
    bsdf.inputs["IOR"].default_value = 1.333
    set_bsdf(bsdf, "Transmission", 1.0)
    set_bsdf(bsdf, "Coat", 0.55)
    set_bsdf(bsdf, "Coat Roughness", 0.005)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_micro_bubble_material(name="V4_Micro_Bubble_Mat"):
    existing = bpy.data.materials.get(name)
    if existing is not None:
        return existing
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.98, 0.99, 1.0, 0.65)
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (1.0, 1.0, 1.0, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.025
    bsdf.inputs["IOR"].default_value = 1.02
    set_bsdf(bsdf, "Transmission", 0.88)
    set_bsdf(bsdf, "Specular", 0.95)
    return mat


# ---------------------------------------------------------------------------
# COCONUT MESH & CALYX BUILDERS (Used by both Hero Palm & Hero Props)
# ---------------------------------------------------------------------------
def _build_recessed_bore_cavity(name, collection, meat_mat, z_crown=0.1364, parent=None):
    """Ragged matte toasted-brown fibrous coir bore funnel & deep dark cavity aligned to Hero_Coconut opening."""
    # Called with z_crown = crown_z - 0.0004 (0.1364); rim sits at z_rim = crown_z - 0.0015 = z_crown - 0.0011
    z_rim = z_crown - 0.0011
    z_bot = z_rim - 0.0220
    fiber_mat = bpy.data.materials.get("V4_Bore_Husk_Fiber")
    if fiber_mat is None:
        fiber_mat = bpy.data.materials.new("V4_Bore_Husk_Fiber")
        fiber_mat.use_nodes = True
        fiber_mat.diffuse_color = (0.28, 0.16, 0.06, 1.0)
        fiber_mat.roughness = 0.94
        fnt = fiber_mat.node_tree
        fnt.nodes.clear()
        fout = fnt.nodes.new("ShaderNodeOutputMaterial")
        fbsdf = fnt.nodes.new("ShaderNodeBsdfPrincipled")
        fbsdf.inputs["Roughness"].default_value = 0.94
        set_bsdf(fbsdf, "Specular", 0.05)
        set_bsdf(fbsdf, "Coat", 0.0)
        set_bsdf(fbsdf, "Subsurface", 0.0)

        ftc = fnt.nodes.new("ShaderNodeTexCoord")
        fsep = fnt.nodes.new("ShaderNodeSeparateXYZ")
        fnt.links.new(ftc.outputs["Object"], fsep.inputs["Vector"])

        fnoise = fnt.nodes.new("ShaderNodeTexNoise")
        fnoise.inputs["Scale"].default_value = 185.0
        fnoise.inputs["Detail"].default_value = 10.0
        fnoise.inputs["Roughness"].default_value = 0.82
        fnt.links.new(ftc.outputs["Object"], fnoise.inputs["Vector"])

        fz = fnt.nodes.new("ShaderNodeMapRange")
        fz.clamp = True
        fz.inputs["From Min"].default_value = z_bot
        fz.inputs["From Max"].default_value = z_rim + 0.0005
        fnt.links.new(fsep.outputs["Z"], fz.inputs["Value"])

        fcomb = fnt.nodes.new("ShaderNodeMath")
        fcomb.operation = "MULTIPLY_ADD"
        fcomb.inputs[1].default_value = 0.80
        fnt.links.new(fz.outputs["Result"], fcomb.inputs[0])
        fn_mul = fnt.nodes.new("ShaderNodeMath")
        fn_mul.operation = "MULTIPLY"
        fn_mul.inputs[1].default_value = 0.20
        fnt.links.new(fnoise.outputs["Fac"], fn_mul.inputs[0])
        fnt.links.new(fn_mul.outputs["Value"], fcomb.inputs[2])

        framp = fnt.nodes.new("ShaderNodeValToRGB")
        framp.color_ramp.elements[0].position = 0.14
        framp.color_ramp.elements[0].color = (0.035, 0.018, 0.006, 1.0)
        fmid = framp.color_ramp.elements.new(0.55)
        fmid.color = (0.13, 0.068, 0.022, 1.0)
        framp.color_ramp.elements[2].position = 0.90
        framp.color_ramp.elements[2].color = (0.27, 0.145, 0.052, 1.0)
        fnt.links.new(fcomb.outputs["Value"], framp.inputs["Fac"])
        fnt.links.new(framp.outputs["Color"], fbsdf.inputs["Base Color"])

        fbmp = fnt.nodes.new("ShaderNodeBump")
        fbmp.inputs["Strength"].default_value = 0.42
        fbmp.inputs["Distance"].default_value = 0.0018
        fnt.links.new(fnoise.outputs["Fac"], fbmp.inputs["Height"])
        fnt.links.new(fbmp.outputs["Normal"], fbsdf.inputs["Normal"])
        fnt.links.new(fbsdf.outputs["BSDF"], fout.inputs["Surface"])

    bm_rim = bmesh.new()
    seg = 48
    rings = []
    # Tattered outer coir skirt resting gently over the r=0.0106m shell opening -> plunging deep inside
    ring_specs = [
        (0.0165, z_rim - 0.0004, 1.00),
        (0.0135, z_rim + 0.0003, 0.90),
        (0.0110, z_rim + 0.0006, 0.85),
        (0.0102, z_rim - 0.0016, 0.55),
        (0.0096, z_rim - 0.0055, 0.40),
        (0.0090, z_rim - 0.0110, 0.25),
        (0.0085, z_rim - 0.0165, 0.15),
        (0.0082, z_bot,          0.10),
    ]
    for r_base, zz, rip_w in ring_specs:
        ring = []
        for i in range(seg):
            ang = 2.0 * math.pi * i / seg
            r_rip = 1.0 + rip_w * (
                0.085 * math.sin(5.0 * ang) + 0.055 * math.cos(9.0 * ang) + 0.030 * math.sin(13.0 * ang)
            )
            rr = r_base * r_rip
            ring.append(bm_rim.verts.new((rr * math.cos(ang), rr * math.sin(ang), zz)))
        rings.append(ring)
    for k in range(len(rings) - 1):
        for i in range(seg):
            inext = (i + 1) % seg
            bm_rim.faces.new((rings[k][i], rings[k][inext], rings[k + 1][inext], rings[k + 1][i]))
    bore_ring = _new_mesh_obj(f"{name}_WhiteMeatRim", bm_rim, collection, mat=fiber_mat, smooth_angle=55.0, parent=parent)

    bm_cav = bmesh.new()
    bmesh.ops.create_cone(
        bm_cav, cap_ends=True, cap_tris=False, segments=32,
        radius1=0.0088, radius2=0.0088, depth=0.0012,
        matrix=Matrix.Translation((0.0, 0.0, z_rim - 0.0215)),
    )
    dark_mat = bpy.data.materials.get("V4_Bore_Cavity_Dark")
    if dark_mat is None:
        dark_mat = bpy.data.materials.new("V4_Bore_Cavity_Dark")
        dark_mat.use_nodes = True
        dark_bsdf = dark_mat.node_tree.nodes["Principled BSDF"]
        dark_bsdf.inputs["Base Color"].default_value = (0.003, 0.002, 0.0015, 1.0)
        dark_bsdf.inputs["Roughness"].default_value = 0.96
        set_bsdf(dark_bsdf, "Specular", 0.02)
        dark_mat.diffuse_color = (0.008, 0.006, 0.005, 1.0)
    _new_mesh_obj(f"{name}_BoreCavity", bm_cav, collection, mat=dark_mat, smooth_angle=45.0, parent=bore_ring)
    return bore_ring


def _add_calyx_rosette_to_bmesh(bm, z_offset=0.0, outer_scale=1.0, include_stem=True, stem_len=0.0195, seed=7):
    """Sculpt a 2-tier overlapping cupped organic calyx bract rosette (+ optional curved stem stub)."""
    rng = random.Random(seed)
    tiers = [
        (5, 0.0275 * outer_scale, 0.0195 * outer_scale, z_offset + 0.0018, 0.15, 0.0033),
        (3, 0.0185 * outer_scale, 0.0145 * outer_scale, z_offset + 0.0048, 0.72, 0.0036),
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
                z_hug = z_top - 0.0112 * (u ** 1.85) + 0.0018 * math.sin(u * math.pi)
                row_t, row_b = [], []
                for iv in range(nv + 1):
                    v_par = (iv / nv) * 2.0 - 1.0
                    cup = -0.0022 * (v_par ** 2) * u
                    edge_jag = 0.0017 * math.sin(v_par * 5.0 + k * 2.1) * (u ** 2)
                    px = (rr + edge_jag) * ca + (v_par * w_env) * tx
                    py = (rr + edge_jag) * sa + (v_par * w_env) * ty
                    pz = z_hug + cup
                    t_local = thick * (1.0 - 0.62 * (u ** 1.3))
                    row_t.append(bm.verts.new((px, py, pz + t_local)))
                    row_b.append(bm.verts.new((px, py, pz)))
                top_grid.append(row_t)
                bot_grid.append(row_b)

            for iu in range(nu):
                for iv in range(nv):
                    bm.faces.new((top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1]))
                    bm.faces.new((bot_grid[iu][iv], bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv]))
            for iv in range(nv):
                bm.faces.new((top_grid[nu][iv], bot_grid[nu][iv], bot_grid[nu][iv + 1], top_grid[nu][iv + 1]))
            for iu in range(nu):
                bm.faces.new((top_grid[iu][0], bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0]))
                bm.faces.new((top_grid[iu][nv], top_grid[iu + 1][nv], bot_grid[iu + 1][nv], bot_grid[iu][nv]))

    if include_stem:
        prev_ring = None
        stem_steps = 7
        for s in range(stem_steps + 1):
            t = s / stem_steps
            sx = 0.0042 * (t ** 1.4)
            sy = -0.0020 * (t ** 1.3)
            sz = z_offset + 0.0025 + t * stem_len
            sr = 0.0068 * (1.0 - 0.22 * t) * (1.0 + 0.07 * math.sin(t * math.pi * 4.0))
            ring = [
                bm.verts.new((sx + sr * math.cos(2 * math.pi * i / 12), sy + sr * math.sin(2 * math.pi * i / 12), sz))
                for i in range(12)
            ]
            if prev_ring is not None:
                for i in range(12):
                    inext = (i + 1) % 12
                    bm.faces.new((prev_ring[i], prev_ring[inext], ring[inext], ring[i]))
            prev_ring = ring
        bm.faces.new(prev_ring)


def _build_coco_flower_cap(name, collection, calyx_mat=None, pith_mat=None, seed=7):
    """Prunable multi-petal coconut flower cap whose local origin (0,0,0) sits flush on crown shoulder."""
    if calyx_mat is None:
        calyx_mat = make_botanical_calyx_material()
    if pith_mat is None:
        pith_mat = make_conical_cork_material()

    root = _new_empty(name, collection)
    bm_c = bmesh.new()
    _add_calyx_rosette_to_bmesh(bm_c, z_offset=0.0, outer_scale=1.06, include_stem=True, stem_len=0.0195, seed=seed)
    _new_mesh_obj(f"{name}_BractRosette", bm_c, collection, mat=calyx_mat, smooth_angle=50.0, parent=root)

    bm_u = bmesh.new()
    bmesh.ops.create_cone(
        bm_u, cap_ends=True, cap_tris=False, segments=28,
        radius1=0.0175, radius2=0.0175, depth=0.0024,
        matrix=Matrix.Translation((0.0, 0.0, 0.0012)),
    )
    _new_mesh_obj(f"{name}_CutUnderside", bm_u, collection, mat=pith_mat, smooth_angle=45.0, parent=root)
    return root


def _load_hy3d_coconut_mesh(
    name,
    collection,
    stem="miami_coconut_fresh",
    target_height=0.158,
    dome_crown=True,
    prunable_mat=False,
    hsv_hue=0.504,
    hsv_sat=1.14,
    hsv_val=0.86,
    parent=None,
):
    """Load Hunyuan3D-2.1 full-PBR Miami coconut normalized with bottom flush at local z=0, centered XY."""
    obj_path = os.path.join(AI_ASSETS_DIR, stem, f"{stem}.obj")
    before = set(bpy.data.objects)
    bpy.ops.wm.obj_import(filepath=obj_path)
    meshes = [o for o in bpy.data.objects if o not in before and o.type == "MESH"]
    body = meshes[0]
    body.name = f"{name}_Body"
    _link_only(body, collection)
    set_smooth(body, 55.0)

    bpy.context.view_layer.update()
    pts = [body.matrix_world @ Vector(c) for c in body.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    sc = target_height / max(1e-6, (mx.z - mn.z))

    # Apply normalization directly in mesh vertices (avoids bpy.ops.transform_apply selection quirks)
    mw = body.matrix_world.copy()
    norm_x = -(mn.x + mx.x) * 0.5
    norm_y = -(mn.y + mx.y) * 0.5
    norm_z = -mn.z
    bm = bmesh.new()
    bm.from_mesh(body.data)
    for v in bm.verts:
        wp = mw @ v.co
        v.co = Vector(((wp.x + norm_x) * sc, (wp.y + norm_y) * sc, (wp.z + norm_z) * sc))

    body.matrix_world = Matrix.Identity(4)

    crown_z = target_height * (0.1368 / 0.158)

    def _crown_profile_z(r):
        return crown_z - 1.50 * (r * r) - 0.0022 * math.exp(-(r * r) / (0.0145 * 0.0145))

    bm_plug = None
    if dome_crown:
        # 1. Weld split UV-island seam vertices first (BMesh preserves loop UVs!)
        bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=2e-4)
        bm.verts.ensure_lookup_table()
        bm.edges.ensure_lookup_table()
        bm.faces.ensure_lookup_table()

        # 2. Cleanly slice off overhanging mushroom stem & bumpy calyx at convex shoulder
        z_cut = crown_z - 0.0055
        bmesh.ops.bisect_plane(
            bm,
            geom=list(bm.verts) + list(bm.edges) + list(bm.faces),
            dist=1e-5,
            plane_co=(0.0, 0.0, z_cut),
            plane_no=(0.0, 0.0, 1.0),
            clear_outer=True,
        )
        bm.verts.ensure_lookup_table()
        bm.edges.ensure_lookup_table()
        bm.faces.ensure_lookup_table()

        # 3. Extract the single main closed boundary perimeter loop near z_cut via edge-walk
        cut_edges = [
            e for e in bm.edges
            if e.is_boundary and e.verts[0].co.z >= z_cut - 0.0015 and e.verts[1].co.z >= z_cut - 0.0015
        ]
        adj = {}
        for e in cut_edges:
            v0, v1 = e.verts[0], e.verts[1]
            adj.setdefault(v0, []).append(v1)
            adj.setdefault(v1, []).append(v0)

        visited = set()
        best_loop = []
        for sv in adj:
            if sv in visited:
                continue
            comp = []
            curr = sv
            prev = None
            while True:
                visited.add(curr)
                comp.append(curr)
                nxt = None
                for cand in adj.get(curr, ()):
                    if cand is not prev and cand not in visited:
                        nxt = cand
                        break
                if nxt is None:
                    break
                prev, curr = curr, nxt
            if len(comp) > len(best_loop):
                best_loop = comp

        assert len(best_loop) >= 16, f"Expected closed crown cut loop >=16 verts, got {len(best_loop)}"

        # Ensure CCW winding around +Z so bridged dome faces point outward (+Z)
        signed_area = sum(
            best_loop[i].co.x * best_loop[(i + 1) % len(best_loop)].co.y
            - best_loop[(i + 1) % len(best_loop)].co.x * best_loop[i].co.y
            for i in range(len(best_loop))
        )
        if signed_area < 0.0:
            best_loop.reverse()

        ring_specs = [
            (0.86, 0.0,    0.45),
            (0.70, 0.0,    0.80),
            (0.54, 0.0,    1.00),
            (0.42, 0.0145, 1.00),
            (0.0,  0.0106, 1.00),
        ]
        rings = []
        for scale_f, r_floor, t_blend in ring_specs:
            ring = []
            for vb in best_loop:
                rb = max(1e-4, math.hypot(vb.co.x, vb.co.y))
                ux, uy = vb.co.x / rb, vb.co.y / rb
                if scale_f > 0.0:
                    rr = max(r_floor, scale_f * rb) if r_floor > 0.0 else (scale_f * rb)
                else:
                    rr = r_floor
                zz = (1.0 - t_blend) * z_cut + t_blend * _crown_profile_z(rr)
                ring.append(bm.verts.new((rr * ux, rr * uy, zz)))
            rings.append(ring)

        n_loop = len(best_loop)
        prev_ring = best_loop
        for ring in rings:
            for i in range(n_loop):
                inext = (i + 1) % n_loop
                bm.faces.new((prev_ring[i], prev_ring[inext], ring[inext], ring[i]))
            prev_ring = ring

        if not prunable_mat:
            ring_in = [
                bm.verts.new((
                    0.0052 * (vb.co.x / max(1e-4, math.hypot(vb.co.x, vb.co.y))),
                    0.0052 * (vb.co.y / max(1e-4, math.hypot(vb.co.x, vb.co.y))),
                    _crown_profile_z(0.0052),
                ))
                for vb in best_loop
            ]
            for i in range(n_loop):
                inext = (i + 1) % n_loop
                bm.faces.new((prev_ring[i], prev_ring[inext], ring_in[inext], ring_in[i]))
            v_center = bm.verts.new((0.0, 0.0, _crown_profile_z(0.0)))
            for i in range(n_loop):
                inext = (i + 1) % n_loop
                bm.faces.new((ring_in[i], ring_in[inext], v_center))
        else:
            # Build flush Unbored_Plug disc hiding the r=0.0106m hole before f102
            bm_plug = bmesh.new()
            plug_seg = 48
            plug_radii = [0.0109, 0.0068, 0.0032]
            plug_rings = []
            for idx_r, pr in enumerate(plug_radii):
                dz_ov = 0.00008 if idx_r == 0 else 0.0
                pring = []
                for i in range(plug_seg):
                    ang = 2.0 * math.pi * i / plug_seg
                    pring.append(bm_plug.verts.new((pr * math.cos(ang), pr * math.sin(ang), _crown_profile_z(pr) + dz_ov)))
                plug_rings.append(pring)
            for k_r in range(len(plug_rings) - 1):
                for i in range(plug_seg):
                    inext = (i + 1) % plug_seg
                    bm_plug.faces.new((plug_rings[k_r][i], plug_rings[k_r][inext], plug_rings[k_r + 1][inext], plug_rings[k_r + 1][i]))
            p_ctr = bm_plug.verts.new((0.0, 0.0, _crown_profile_z(0.0)))
            for i in range(plug_seg):
                inext = (i + 1) % plug_seg
                bm_plug.faces.new((plug_rings[-1][i], plug_rings[-1][inext], p_ctr))

        # 4. Smooth welded shoulder transition band (keep inner r=0.0106m bore rim fixed)
        smooth_targets = list(best_loop) + list(rings[0]) + list(rings[1])
        for v in bm.verts:
            if z_cut - 0.0055 <= v.co.z <= z_cut + 0.0006 and math.hypot(v.co.x, v.co.y) > 0.020:
                smooth_targets.append(v)
        smooth_targets = list(dict.fromkeys(smooth_targets))
        for _ in range(2):
            bmesh.ops.smooth_vert(bm, verts=smooth_targets, factor=0.45, use_axis_x=True, use_axis_y=True, use_axis_z=True)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(body.data)
    bm.free()

    mat = make_hy3d_coconut_material(
        stem=stem, prunable=prunable_mat, hsv_hue=hsv_hue, hsv_sat=hsv_sat, hsv_val=hsv_val
    )
    body.data.materials.clear()
    body.data.materials.append(mat)
    set_smooth(body, 55.0)
    if parent is not None:
        body.parent = parent

    if bm_plug is not None:
        _new_mesh_obj(
            f"{name}_Unbored_Plug",
            bm_plug,
            collection,
            mat=mat,
            smooth_angle=55.0,
            parent=(parent if parent is not None else body),
        )

    return body, crown_z


# ---------------------------------------------------------------------------
# BOTANICAL GEOMETRY BUILDERS (Trunk, Crownshaft/Stipules, Spadix, Fronds)
# ---------------------------------------------------------------------------
def _append_gnarled_tube_to_bmesh(
    bm,
    uv_layer,
    col_layer,
    pts,
    radii,
    n_ring=14,
    ridge_count=5,
    ridge_amp=0.06,
    knot_period=0.0,
    knot_amp=0.0,
    dry_start=0.0,
    dry_end=1.0,
    seed=1.0,
    cap_start=False,
    cap_end=True,
    flatten_y=1.0,
):
    """
    Append an organically ridged, optionally knotty-bumped woody botanical branch along 3D polyline `pts`.
    `knot_period > 0` sculpts authentic spiraled Cocos nucifera floral button-scar bumps along rachillae!
    """
    n_pts = len(pts)
    if n_pts < 2:
        return

    # Cumulative arc lengths for clean UV V and periodic floral scars
    arc = [0.0]
    for i in range(1, n_pts):
        arc.append(arc[-1] + (pts[i] - pts[i - 1]).length)
    total_len = max(1e-6, arc[-1])

    rings = []
    ring_meta = []
    ref_side = None
    for i in range(n_pts):
        t = arc[i] / total_len
        if i == 0:
            tan = (pts[1] - pts[0]).normalized()
        elif i == n_pts - 1:
            tan = (pts[-1] - pts[-2]).normalized()
        else:
            tan = (pts[i + 1] - pts[i - 1]).normalized()
        side, up = _parallel_frame(tan, ref_side)
        ref_side = side

        r0 = radii[i]
        # Periodic spiraled floral button-scar bumps along rachillae!
        knot_bump = 0.0
        scar_dark = 0.0
        knot_ang = 0.0
        if knot_period > 1e-5 and 0.06 < t < 0.96:
            phase = (arc[i] / knot_period) * 2.0 * math.pi
            # Sharp localized bulge every knot_period
            bump_env = max(0.0, math.sin(phase)) ** 3
            knot_bump = knot_amp * bump_env
            scar_dark = min(1.0, bump_env * 1.15)
            knot_ang = math.floor(arc[i] / knot_period) * 2.39996 + seed * 3.1

        dryness = dry_start + (dry_end - dry_start) * t
        ring = []
        for k in range(n_ring):
            ang = 2.0 * math.pi * k / n_ring
            # Longitudinal woody ridges + organic twist
            ridge = 1.0 + ridge_amp * math.cos(ridge_count * ang + t * 4.5 + seed)
            gnarl = 1.0 + 0.045 * _fbm_trig(ang, t * 5.0, seed)
            # Localized asymmetric button-scar notch on one side of each node!
            ang_d = math.cos(ang - knot_ang)
            local_knot = knot_bump * max(0.0, ang_d) ** 2
            local_scar = scar_dark * (0.35 + 0.65 * max(0.0, ang_d))

            rx = (r0 * ridge * gnarl + local_knot) * math.cos(ang)
            ry = (r0 * ridge * gnarl + local_knot) * math.sin(ang) * flatten_y
            vpos = pts[i] + side * rx + up * ry
            ring.append((bm.verts.new(vpos), k / n_ring, arc[i] * 8.0, dryness, local_scar))
        rings.append(ring)
        ring_meta.append((dryness, scar_dark))

    for j in range(n_pts - 1):
        for k in range(n_ring):
            kn = (k + 1) % n_ring
            v0, u0, tv0, d0, s0 = rings[j][k]
            v1, u1, tv1, d1, s1 = rings[j][kn]
            v2, u2, tv2, d2, s2 = rings[j + 1][kn]
            v3, u3, tv3, d3, s3 = rings[j + 1][k]
            u1a = 1.0 if kn == 0 else u1
            u2a = 1.0 if kn == 0 else u2
            f = bm.faces.new((v0, v1, v2, v3))
            uvs = [(u0, tv0), (u1a, tv1), (u2a, tv2), (u3, tv3)]
            cols = [
                (d0, s0, 0.5, 1.0),
                (d1, s1, 0.5, 1.0),
                (d2, s2, 0.5, 1.0),
                (d3, s3, 0.5, 1.0),
            ]
            for lp, uv, col in zip(f.loops, uvs, cols):
                lp[uv_layer].uv = uv
                lp[col_layer] = col

    if cap_start:
        f0 = bm.faces.new([r[0] for r in reversed(rings[0])])
        for lp in f0.loops:
            lp[uv_layer].uv = (0.5, 0.0)
            lp[col_layer] = (dry_start, 0.4, 0.5, 1.0)
    if cap_end:
        f1 = bm.faces.new([r[0] for r in rings[-1]])
        for lp in f1.loops:
            lp[uv_layer].uv = (0.5, 1.0)
            lp[col_layer] = (dry_end, 0.5, 0.5, 1.0)


def _sample_bezier_chain(ctrl_pts, n_samples):
    """Sample a 4-point cubic Bezier curve into n_samples+1 evenly-parameterized Vector points."""
    p0, p1, p2, p3 = [Vector(p) for p in ctrl_pts]
    return [_eval_cubic_bezier(p0, p1, p2, p3, i / n_samples)[0] for i in range(n_samples + 1)]


def _build_ringed_palm_trunk(name, collection, p0, p1, p2, p3, r_base, r_top, n_steps, n_ring, n_scars, bark_mat, parent, subsurf=1, seed=1.0):
    """
    Build a curved *Cocos nucifera* trunk with flared fibrous root collar, asymmetric oblique
    leaf-scar annular ridges, longitudinal bark grooves, continuous UVs, and vertex-baked AO attributes.
    """
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    col_layer = bm.loops.layers.color.new("BotanicalAttr")

    rings = []
    ref_side = None
    arc_len = 0.0
    prev_pos = None

    for i in range(n_steps + 1):
        t = i / n_steps
        pos, tan = _eval_cubic_bezier(p0, p1, p2, p3, t)
        if prev_pos is not None:
            arc_len += (pos - prev_pos).length
        prev_pos = pos
        side, up = _parallel_frame(tan, ref_side)
        ref_side = side

        # Smooth natural botanical taper + flared fibrous root bole at bottom + subtle swell into crown
        taper = r_base * (1.0 - t) ** 0.72 + r_top * (1.0 - (1.0 - t) ** 0.72)
        root_flare = 1.0 + 0.42 * math.exp(-t * 14.0)
        crown_swell = 1.0 + 0.09 * math.exp(-((1.0 - t) * 7.5) ** 2)
        root_damp = max(0.0, min(1.0, math.exp(-t * 10.0) * 1.1))

        ring = []
        for k in range(n_ring):
            ang = 2.0 * math.pi * k / n_ring
            # Oblique tilted annular leaf-scar rings (each scar ring waves slightly around circumference!)
            ring_idx_approx = math.floor(t * n_scars)
            oblique = 0.16 * math.sin(ang + ring_idx_approx * 1.618 + seed)
            scar_phase = (t * n_scars + oblique) % 1.0  # 0..1 within one internode

            # Asymmetric botanical leaf-scar profile:
            # 0.00..0.16: recessed dark ring scar groove directly below detached frond base
            # 0.16..0.38: prominent raised woody leaf-scar ridge lip
            # 0.38..1.00: gently concave weathered internode bark
            if scar_phase < 0.18:
                u_s = scar_phase / 0.18
                scar_disp = -0.055 * math.sin(u_s * math.pi)
                ring_ao = 0.10 + 0.25 * (1.0 - math.sin(u_s * math.pi))
            elif scar_phase < 0.42:
                u_s = (scar_phase - 0.18) / 0.24
                scar_disp = 0.068 * math.sin(u_s * math.pi)
                ring_ao = 0.65 + 0.35 * math.sin(u_s * math.pi)
            else:
                u_s = (scar_phase - 0.42) / 0.58
                scar_disp = -0.014 * math.sin(u_s * math.pi)
                ring_ao = 0.52 + 0.14 * math.cos(u_s * math.pi)

            # Fade sharp rings into fibrous vertical buttresses near ground root bole
            scar_weight = min(1.0, max(0.15, (t - 0.06) * 5.0))
            root_lobe = (0.14 * math.sin(7.0 * ang + seed) + 0.07 * math.cos(13.0 * ang)) * math.exp(-t * 11.0)
            # Subtle organic gnarl & longitudinal bark crevices
            bark_gnarl = 0.024 * _fbm_trig(ang * 1.5, t * 14.0, seed) + 0.012 * math.sin(18.0 * ang + t * 5.0)

            r = taper * root_flare * crown_swell * (1.0 + scar_weight * scar_disp + root_lobe + bark_gnarl)
            vpos = pos + (side * math.cos(ang) + up * math.sin(ang)) * r
            ring.append((bm.verts.new(vpos), k / n_ring, arc_len * 2.1, ring_ao, t, root_damp))
        rings.append(ring)

    for j in range(n_steps):
        for k in range(n_ring):
            kn = (k + 1) % n_ring
            v0, u0, tv0, ao0, t0, rd0 = rings[j][k]
            v1, u1, tv1, ao1, t1, rd1 = rings[j][kn]
            v2, u2, tv2, ao2, t2, rd2 = rings[j + 1][kn]
            v3, u3, tv3, ao3, t3, rd3 = rings[j + 1][k]
            u1a = 1.0 if kn == 0 else u1
            u2a = 1.0 if kn == 0 else u2
            f = bm.faces.new((v0, v1, v2, v3))
            uvs = [(u0 * 2.0, tv0), (u1a * 2.0, tv1), (u2a * 2.0, tv2), (u3 * 2.0, tv3)]
            cols = [
                (ao0, t0, rd0, 1.0),
                (ao1, t1, rd1, 1.0),
                (ao2, t2, rd2, 1.0),
                (ao3, t3, rd3, 1.0),
            ]
            for lp, uv, col in zip(f.loops, uvs, cols):
                lp[uv_layer].uv = uv
                lp[col_layer] = col

    # Cap bottom & top cleanly
    f_bot = bm.faces.new([r[0] for r in reversed(rings[0])])
    for lp in f_bot.loops:
        lp[uv_layer].uv = (0.5, 0.0)
        lp[col_layer] = (0.2, 0.0, 1.0, 1.0)
    f_top = bm.faces.new([r[0] for r in rings[-1]])
    for lp in f_top.loops:
        lp[uv_layer].uv = (0.5, 1.0)
        lp[col_layer] = (0.4, 1.0, 0.0, 1.0)

    return _new_mesh_obj(name, bm, collection, mat=bark_mat, smooth_angle=55.0, parent=parent, subsurf_levels=subsurf)


def _build_layered_crownshaft_and_stipules(
    name,
    collection,
    p0,
    p1,
    p2,
    p3,
    petiole_mat,
    stipule_sheet_mat,
    stipule_fiber_mat,
    parent,
    seed=11,
):
    """
    Build an authentic layered *Cocos nucifera* crownshaft (ZERO smooth cylinders or stiff paper collars!):
    1) 18 tightly clasping, ribbed, fibrous petiole leaf-bases spiraling in 137.5° Fibonacci phyllotaxis:
       lower older boots clasp snugly with rugged jagged woody rims; upper live petioles taper smoothly
       into ribbed olive-green frond stems!
    2) 14 overlapping draped 2K alpha-woven fibrous stipule burlap sheets hugging tightly across petiole
       junctions so real criss-cross coconut netting wraps organically around the crown!
    3) 240 ultra-fine hairline 3D coir fibers (0.45..1.05 mm) & wispy backlit hanging fiber hairs!
    """
    rng = random.Random(seed)
    crown_root = _new_empty(name, collection, parent=parent)

    pos_top, tan_top = _eval_cubic_bezier(p0, p1, p2, p3, 1.0)
    crown_axis = tan_top.normalized()
    side_axis, up_axis = _parallel_frame(crown_axis)

    def crown_center(s):
        """s in [0..1]: 0.0 = lower crown boots (t=0.80), 0.50 = trunk top p3, 1.0 = inner crown apex (+0.26m)."""
        if s <= 0.50:
            t_tr = 0.80 + (s / 0.50) * 0.20
            c, tn = _eval_cubic_bezier(p0, p1, p2, p3, t_tr)
            return c, tn
        u_ext = (s - 0.50) / 0.50
        c = pos_top + crown_axis * (u_ext * 0.25)
        return c, crown_axis

    # --- 1. 18 Tightly Clasping, Fibrously Ribbed Petiole Leaf-Bases (Boots) ---
    bm_boots = bmesh.new()
    uv_b = bm_boots.loops.layers.uv.new("UVMap")
    col_b = bm_boots.loops.layers.color.new("BotanicalAttr")

    n_boots = 18
    golden_angle = math.radians(137.508)
    for b_idx in range(n_boots):
        frac = b_idx / max(1, n_boots - 1)
        s_start = 0.02 + frac * 0.62
        ang_center = b_idx * golden_angle + rng.uniform(-0.10, 0.10)
        youth = max(0.0, min(1.0, (frac - 0.22) / 0.65))

        nu, nv = 12, 12
        wrap_half = math.radians(74.0 - 12.0 * frac)
        boot_len = 0.115 + 0.115 * frac + rng.uniform(-0.010, 0.010)
        # Tight natural hugging on lower old boots (only ~1.2 cm outward lip); upper live petioles curve gracefully out!
        flare_out = 0.012 + 0.072 * (frac ** 1.55) + rng.uniform(-0.005, 0.006)
        rad_dir = (side_axis * math.cos(ang_center) + up_axis * math.sin(ang_center)).normalized()

        outer_grid = []
        inner_grid = []
        for iu in range(nu + 1):
            u = iu / nu
            s_cur = min(1.0, s_start + u * (boot_len / 0.52))
            cc, tnc = crown_center(s_cur)
            r_layer = 0.079 + 0.009 * math.sin(frac * math.pi) + 0.003 * (b_idx % 3)
            flare = flare_out * (u ** 1.85)
            # Smooth botanical taper: broad clasping base (1.0) -> slender ribbed petiole waist (0.24) at top!
            w_scale = 1.0 - (0.76 if youth > 0.35 else 0.52) * (u ** 1.15)
            keel_thick = (0.013 + 0.008 * u) * (0.75 + 0.35 * youth)

            row_o, row_i = [], []
            for iv in range(nv + 1):
                vp = (iv / nv) * 2.0 - 1.0
                a_loc = ang_center + vp * wrap_half * w_scale
                r_vec = (side_axis * math.cos(a_loc) + up_axis * math.sin(a_loc)).normalized()
                edge_f = abs(vp)

                # Rugged organic longitudinal ribs + irregular torn woody top rim (ZERO flat geometric cut edge!)
                rib_flutes = 0.0022 * math.cos(vp * 7.0 * math.pi) * (0.35 + 0.65 * u)
                top_jag = (0.014 * (1.0 - youth) + 0.005) * (0.5 + 0.5 * math.sin(vp * 5.2 + b_idx * 1.9)) * (u ** 2.2)
                gnarl = 0.0032 * _fbm_trig(a_loc * 3.5, u * 5.5, b_idx * 2.1)
                local_thick = keel_thick * (1.0 - 0.82 * (edge_f ** 1.5)) * (1.0 - 0.45 * (u ** 2) * (1.0 - youth))
                keel_bump = 0.0065 * math.exp(-((vp * 3.0) ** 2)) * (0.35 + 0.65 * u)

                p_in = (
                    cc
                    + r_vec * (r_layer + gnarl * 0.4)
                    + rad_dir * (flare * (1.0 - 0.40 * (edge_f ** 2)))
                    + tnc * (-top_jag)
                )
                p_out = p_in + r_vec * (local_thick + keel_bump + rib_flutes + gnarl * 0.5)

                fray = max(0.0, min(1.0, (edge_f - 0.48) * 2.1 + (1.0 - youth) * 0.32 + (u ** 3) * (1.0 - youth) * 0.45))
                row_o.append((bm_boots.verts.new(p_out), (iv / nv), u, youth, u, fray))
                row_i.append((bm_boots.verts.new(p_in), (iv / nv), u, youth * 0.80, u, fray))
            outer_grid.append(row_o)
            inner_grid.append(row_i)

        def _add_quad(a, b, c, d):
            f = bm_boots.faces.new((a[0], b[0], c[0], d[0]))
            for lp, it in zip(f.loops, (a, b, c, d)):
                lp[uv_b].uv = (it[1], it[2])
                lp[col_b] = (it[3], it[4], it[5], 1.0)

        for iu in range(nu):
            for iv in range(nv):
                _add_quad(outer_grid[iu][iv], outer_grid[iu][iv + 1], outer_grid[iu + 1][iv + 1], outer_grid[iu + 1][iv])
                _add_quad(inner_grid[iu][iv], inner_grid[iu + 1][iv], inner_grid[iu + 1][iv + 1], inner_grid[iu][iv + 1])
        for iv in range(nv):
            _add_quad(outer_grid[nu][iv], outer_grid[nu][iv + 1], inner_grid[nu][iv + 1], inner_grid[nu][iv])
            _add_quad(outer_grid[0][iv], inner_grid[0][iv], inner_grid[0][iv + 1], outer_grid[0][iv + 1])
        for iu in range(nu):
            _add_quad(outer_grid[iu][0], outer_grid[iu + 1][0], inner_grid[iu + 1][0], inner_grid[iu][0])
            _add_quad(outer_grid[iu][nv], inner_grid[iu][nv], inner_grid[iu + 1][nv], outer_grid[iu + 1][nv])

    _new_mesh_obj(
        f"{name}_PetioleBoots", bm_boots, collection, mat=petiole_mat, smooth_angle=52.0, parent=crown_root
    )

    # --- 2. 14 Prominent Draped Alpha-Woven Fibrous Stipule Burlap Sheets ---
    # Hugging snugly OVER and between the clasping petiole margins so authentic criss-cross palm burlap reads clearly!
    bm_st = bmesh.new()
    uv_st = bm_st.loops.layers.uv.new("UVMap")
    col_st = bm_st.loops.layers.color.new("BotanicalAttr")

    n_wraps = 14
    for w_idx in range(n_wraps):
        frac = w_idx / max(1, n_wraps - 1)
        s0 = 0.03 + frac * 0.56
        h_span = 0.145 + rng.uniform(0.02, 0.075)
        a_mid = w_idx * golden_angle * 1.08 + 0.35 + rng.uniform(-0.2, 0.2)
        a_half = math.radians(rng.uniform(78.0, 128.0))
        nu, nv = 10, 14
        grid = []
        for iu in range(nu + 1):
            u = iu / nu
            s_cur = min(0.98, s0 + u * (h_span / 0.52))
            cc, tnc = crown_center(s_cur)
            # Rides cleanly across the outside of lower boots (r ~0.096..0.112) & tucks between upper petioles!
            r_wrap = 0.097 + 0.011 * (1.0 - u) ** 1.4 + 0.014 * frac
            row = []
            for iv in range(nv + 1):
                vp = (iv / nv) * 2.0 - 1.0
                a_loc = a_mid + vp * a_half
                r_vec = (side_axis * math.cos(a_loc) + up_axis * math.sin(a_loc)).normalized()
                crinkle = 0.0045 * _fbm_trig(a_loc * 3.8, u * 5.2, w_idx * 2.7)
                hem_drop = -0.026 * (1.0 - u) * (0.45 + 0.55 * math.sin(vp * 6.0 + w_idx * 1.9))
                p = cc + r_vec * (r_wrap + crinkle) + tnc * hem_drop
                ef = min(1.0, u * 3.8) * min(1.0, (1.0 - abs(vp)) * 3.8)
                row.append((bm_st.verts.new(p), (iv / nv) * 1.4, u * 1.15, max(0.18, ef)))
            grid.append(row)
        for iu in range(nu):
            for iv in range(nv):
                a, b, c, d = grid[iu][iv], grid[iu][iv + 1], grid[iu + 1][iv + 1], grid[iu + 1][iv]
                f = bm_st.faces.new((a[0], b[0], c[0], d[0]))
                for lp, it in zip(f.loops, (a, b, c, d)):
                    lp[uv_st].uv = (it[1], it[2])
                    lp[col_st] = (it[3], 0.5, 0.5, 1.0)

    _new_mesh_obj(
        f"{name}_StipuleBurlapWraps", bm_st, collection, mat=stipule_sheet_mat, smooth_angle=60.0, parent=crown_root
    )

    # --- 3. 240 Ultra-Fine Hairline 3D Criss-Cross Coir Fibers & Delicate Hanging Wisps ---
    bm_fib = bmesh.new()
    uv_f = bm_fib.loops.layers.uv.new("UVMap")
    col_f = bm_fib.loops.layers.color.new("BotanicalAttr")

    # 3a) 165 fine diagonal interwoven coir strands (0.45..1.05 mm hairline — zero blocky confetti!)
    for f_idx in range(165):
        direction = 1.0 if (f_idx % 2 == 0) else -1.0
        s_lo = rng.uniform(0.03, 0.58)
        s_hi = min(0.92, s_lo + rng.uniform(0.12, 0.30))
        a_start = rng.uniform(0.0, 2.0 * math.pi)
        a_sweep = direction * rng.uniform(0.85, 2.10)
        r_off = rng.uniform(0.097, 0.114)
        ribbon_w = rng.uniform(0.00045, 0.00105)
        segs = 8
        prev_pair = None
        for i in range(segs + 1):
            u = i / segs
            s_cur = s_lo + (s_hi - s_lo) * u
            cc, tnc = crown_center(s_cur)
            ang = a_start + a_sweep * u
            r_vec = (side_axis * math.cos(ang) + up_axis * math.sin(ang)).normalized()
            bulge = 0.004 * math.sin(u * math.pi) + 0.0025 * math.sin(ang * 6.0 + f_idx)
            pt = cc + r_vec * (r_off + bulge)
            w_dir = (tnc * 0.72 + tnc.cross(r_vec) * (0.68 * direction)).normalized()
            v0 = bm_fib.verts.new(pt - w_dir * ribbon_w)
            v1 = bm_fib.verts.new(pt + w_dir * ribbon_w)
            if prev_pair is not None:
                f = bm_fib.faces.new((prev_pair[0], prev_pair[1], v1, v0))
                for lp in f.loops:
                    lp[uv_f].uv = (u, 0.5)
                    lp[col_f] = (1.0, 0.5, 0.5, 1.0)
            prev_pair = (v0, v1)

    # 3b) 75 delicate wispy hanging coir fiber hairs draping softly from torn lower burlap margins
    for h_idx in range(75):
        s_anchor = rng.uniform(0.03, 0.36)
        ang = rng.uniform(0.0, 2.0 * math.pi)
        cc, tnc = crown_center(s_anchor)
        r_vec = (side_axis * math.cos(ang) + up_axis * math.sin(ang)).normalized()
        t_vec = tnc.cross(r_vec).normalized()
        r_start = rng.uniform(0.096, 0.112)
        drop_len = rng.uniform(0.045, 0.125)
        wisp_w = rng.uniform(0.00038, 0.00085)
        drift_t = rng.uniform(-0.022, 0.022)
        drift_r = rng.uniform(0.004, 0.022)
        segs = 6
        prev_pair = None
        for i in range(segs + 1):
            u = i / segs
            p = (
                cc
                + r_vec * (r_start + drift_r * (u ** 1.4))
                + t_vec * (drift_t * u + 0.005 * math.sin(u * 6.0 + h_idx))
                + Vector((0.0, 0.0, -drop_len * (u ** 1.15)))
            )
            ww = wisp_w * (1.0 - 0.70 * u)
            v0 = bm_fib.verts.new(p - t_vec * ww)
            v1 = bm_fib.verts.new(p + t_vec * ww)
            if prev_pair is not None:
                f = bm_fib.faces.new((prev_pair[0], prev_pair[1], v1, v0))
                for lp in f.loops:
                    lp[uv_f].uv = (u, 0.5)
                    lp[col_f] = (1.0, 0.5, 0.5, 1.0)
            prev_pair = (v0, v1)

    _new_mesh_obj(
        f"{name}_Woven3DFibers", bm_fib, collection, mat=stipule_fiber_mat, smooth_angle=60.0, parent=crown_root
    )
    return crown_root


def _build_spathe_bract(name, collection, spathe_mat, parent):
    """
    Build a slender, deeply-grooved, organically weathered residual woody boat-shaped coconut spathe bract
    curving steeply upward-and-backward behind the peduncle axil (natural subtle framing, zero bulky horn!).
    """
    bm = bmesh.new()
    uv_l = bm.loops.layers.uv.new("UVMap")
    col_l = bm.loops.layers.color.new("BotanicalAttr")

    # Slender woody canoe bract emerging just behind peduncle, curving upward-back-right behind the spadix
    c0 = Vector((-0.045, 0.042, 0.032))
    c1 = Vector((0.025, 0.045, 0.105))
    c2 = Vector((0.115, 0.035, 0.145))
    c3 = Vector((0.185, 0.015, 0.118))

    nu, nv = 22, 14
    out_grid, in_grid = [], []
    ref_side = None
    for iu in range(nu + 1):
        u = iu / nu
        pos, tan = _eval_cubic_bezier(c0, c1, c2, c3, u)
        side, up = _parallel_frame(tan, ref_side)
        ref_side = side

        # Slender boat-hull profile (~55% sleeker than before, tapering to a sharp weathered woody beak)
        hull_r = 0.0055 + 0.0165 * (math.sin(u * math.pi) ** 0.78) * (1.0 - 0.22 * u)
        thick = 0.0028 * (1.0 - 0.55 * (u ** 1.3))
        arc_half = math.radians(92.0 * (0.40 + 0.60 * math.sin(u * math.pi)))

        row_o, row_i = [], []
        for iv in range(nv + 1):
            vp = (iv / nv) * 2.0 - 1.0
            ang = vp * arc_half
            radial = (up * math.cos(ang) + side * math.sin(ang)).normalized()
            keel_ridge = 0.0014 * math.cos(vp * 11.0 * math.pi) * math.sin(u * math.pi)
            rim_crack = 0.0035 * math.sin(u * 13.0 + vp * 4.5) * (abs(vp) ** 1.8)
            p_in = pos + radial * (hull_r + rim_crack)
            p_out = pos + radial * (hull_r + thick + keel_ridge + rim_crack)
            row_o.append((bm.verts.new(p_out), iv / nv, u))
            row_i.append((bm.verts.new(p_in), iv / nv, u))
        out_grid.append(row_o)
        in_grid.append(row_i)

    for iu in range(nu):
        for iv in range(nv):
            fo = bm.faces.new((out_grid[iu][iv][0], out_grid[iu + 1][iv][0], out_grid[iu + 1][iv + 1][0], out_grid[iu][iv + 1][0]))
            for lp, it in zip(fo.loops, (out_grid[iu][iv], out_grid[iu + 1][iv], out_grid[iu + 1][iv + 1], out_grid[iu][iv + 1])):
                lp[uv_l].uv = (it[1], it[2])
                lp[col_l] = (0.0, 0.5, 0.5, 1.0)
            fi = bm.faces.new((in_grid[iu][iv][0], in_grid[iu][iv + 1][0], in_grid[iu + 1][iv + 1][0], in_grid[iu + 1][iv][0]))
            for lp, it in zip(fi.loops, (in_grid[iu][iv], in_grid[iu][iv + 1], in_grid[iu + 1][iv + 1], in_grid[iu + 1][iv])):
                lp[uv_l].uv = (it[1], it[2])
                lp[col_l] = (1.0, 0.5, 0.5, 1.0)
    for iu in range(nu):
        for edge_i in (0, nv):
            a, b = out_grid[iu][edge_i], out_grid[iu + 1][edge_i]
            c, d = in_grid[iu + 1][edge_i], in_grid[iu][edge_i]
            verts = (a[0], b[0], c[0], d[0]) if edge_i == nv else (a[0], d[0], c[0], b[0])
            fm = bm.faces.new(verts)
            for lp in fm.loops:
                lp[uv_l].uv = (0.5, iu / nu)
                lp[col_l] = (0.45, 0.5, 0.5, 1.0)

    return _new_mesh_obj(name, bm, collection, mat=spathe_mat, smooth_angle=45.0, parent=parent, subsurf_levels=1)


def _build_pinnate_frond(
    name,
    collection,
    origin,
    yaw_deg,
    pitch_deg,
    roll_deg,
    length,
    n_pairs,
    frond_mat,
    parent,
    droop_scale=1.0,
    arch_lift=0.14,
    leaflet_segs=6,
    leaflet_max_len=0.40,
    leaflet_max_w=0.0175,
    age=0.35,
    seed=1,
    is_hero=True,
):
    """
    Build a lush 3D arching pinnate *Cocos nucifera* frond:
    - Tapered D-section woody arching rachis with subtle natural gravity twist.
    - 2 * n_pairs individually angled, reduplicate V-folded ('^') lanceolate drooping leaflets
      with prominent central midrib ridge, organic waviness, and clean UV + BotanicalAttr channels.
    """
    rng = random.Random(seed)
    root = _new_empty(
        name,
        collection,
        loc=origin,
        rot_euler=(math.radians(pitch_deg), math.radians(roll_deg), math.radians(yaw_deg)),
        parent=parent,
    )

    bm = bmesh.new()
    uv_l = bm.loops.layers.uv.new("UVMap")
    col_l = bm.loops.layers.color.new("BotanicalAttr")

    # 1. Arched tapering 3D woody rachis along +X with upward arch -> graceful gravity droop
    spine_steps = 22 if is_hero else 12
    n_rseg = 12 if is_hero else 6
    twist_total = math.radians(rng.uniform(-14.0, 14.0))

    def eval_rachis(t):
        if t < 0.0:
            x = t * length
            z = t * length * 0.65
            return Vector((x, 0.0, z))
        x = t * length
        y = 0.025 * length * math.sin(t * math.pi) * (1.0 if (seed % 2 == 0) else -1.0) * 0.45
        z = arch_lift * length * math.sin(t * math.pi * 0.68) - 0.30 * droop_scale * length * (t ** 2.15)
        return Vector((x, y, z))

    t_samples = ([-0.012] if is_hero else [-0.010]) + [i / spine_steps for i in range(spine_steps + 1)]
    r_rings = []
    ref_side = None
    for t in t_samples:
        pos = eval_rachis(t)
        p_next = eval_rachis(min(1.0, t + 0.012))
        p_prev = eval_rachis(max(-0.015, t - 0.012))
        tan = (p_next - p_prev).normalized()
        side, up = _parallel_frame(tan, ref_side)
        ref_side = side

        t_pos = max(0.0, t)
        tw = twist_total * (t_pos ** 1.3)
        ct, st = math.cos(tw), math.sin(tw)
        s_tw = side * ct + up * st
        u_tw = -side * st + up * ct

        # Broad clasping woody base tapering smoothly to whip-thin rachis tip
        rx_r = (0.0145 if is_hero else 0.026) * ((1.0 - 0.86 * t_pos) ** 1.15) * (length / 1.35)
        rz_r = rx_r * (0.85 if t_pos > 0.15 else 1.08)
        # Keep UV v=0.0 (dark woody brown) while emerging through the stipules (t < 0.055), grading to olive outside!
        uv_v = max(0.0, min(1.0, (t - 0.055) / 0.945))
        ring = []
        for k in range(n_rseg):
            a = 2.0 * math.pi * k / n_rseg
            ca, sa = math.cos(a), math.sin(a)
            keel = 1.14 if sa > 0.3 else 0.92
            vpos = pos + s_tw * (rx_r * ca) + u_tw * (rz_r * sa * keel)
            ring.append((bm.verts.new(vpos), k / n_rseg, uv_v))
        r_rings.append(ring)

    for j in range(len(r_rings) - 1):
        for k in range(n_rseg):
            kn = (k + 1) % n_rseg
            v0, u0, tv0 = r_rings[j][k]
            v1, u1, tv1 = r_rings[j][kn]
            v2, u2, tv2 = r_rings[j + 1][kn]
            v3, u3, tv3 = r_rings[j + 1][k]
            f = bm.faces.new((v0, v1, v2, v3))
            for lp, uv in zip(f.loops, ((u0, tv0), (u1, tv1), (u2, tv2), (u3, tv3))):
                lp[uv_l].uv = uv
                lp[col_l] = (1.0, age, 0.0, 1.0)
    # Cap both buried base and distal tip cleanly (zero hollow tubes!)
    f_start = bm.faces.new([r[0] for r in reversed(r_rings[0])])
    for lp in f_start.loops:
        lp[uv_l].uv = (0.5, 0.0)
        lp[col_l] = (1.0, age, 0.0, 1.0)
    f_end = bm.faces.new([r[0] for r in r_rings[-1]])
    for lp in f_end.loops:
        lp[uv_l].uv = (0.5, 1.0)
        lp[col_l] = (1.0, age, 0.0, 1.0)

    # 2. Individually angled, reduplicate V-folded ('^'), naturally drooping lanceolate leaflets
    for i in range(n_pairs):
        u_pair = i / max(1, n_pairs - 1)
        t = 0.14 + 0.84 * u_pair
        pos = eval_rachis(t)
        p_next = eval_rachis(min(1.0, t + 0.01))
        p_prev = eval_rachis(max(0.0, t - 0.01))
        tan = (p_next - p_prev).normalized()
        side, up = _parallel_frame(tan)
        tw = twist_total * (t ** 1.3)
        ct, st = math.cos(tw), math.sin(tw)
        s_tw = side * ct + up * st
        u_tw = -side * st + up * ct

        # Authentic coconut leaflet length & width envelope along rachis
        len_env = math.sin(max(0.08, u_pair * 0.92 + 0.06) * math.pi) ** 0.58 * (1.0 - 0.34 * (u_pair ** 1.8))
        l_len = leaflet_max_len * (0.48 + 0.62 * len_env) * rng.uniform(0.90, 1.08)
        l_wid = leaflet_max_w * (0.62 + 0.45 * math.sin(u_pair * math.pi)) * rng.uniform(0.88, 1.12)

        for lr_sign in (-1.0, 1.0):
            # Subtle alternate offset along rachis (real leaflets aren't mechanically mirror-paired!)
            p_att = pos + tan * rng.uniform(-0.008, 0.008) + s_tw * (lr_sign * 0.004 * (1.0 - 0.6 * t))
            # Forward sweep increases sharply toward frond tip
            fwd_ang = math.radians(24.0 + 36.0 * (u_pair ** 1.25) + rng.uniform(-5.5, 5.5))
            # Initial upward V-elevation off rachis before graceful gravity droop
            elev_ang = math.radians(18.0 - 14.0 * u_pair + rng.uniform(-7.0, 7.0))
            out_dir = (
                s_tw * (lr_sign * math.cos(fwd_ang))
                + tan * math.sin(fwd_ang)
                + u_tw * math.sin(elev_ang)
            ).normalized()
            # Blade width axis perpendicular to leaflet direction & gravity
            grav = Vector((0.0, 0.0, -1.0))
            lat_dir = out_dir.cross(Vector((0.0, 0.0, 1.0)))
            if lat_dir.length < 1e-4:
                lat_dir = tan.copy()
            else:
                lat_dir.normalize()
            blade_up = lat_dir.cross(out_dir).normalized()

            # Natural wind-flutter roll & gravity droop per leaflet
            l_droop = (0.34 + 0.24 * u_pair) * droop_scale * rng.uniform(0.75, 1.32)
            l_twist = math.radians(rng.uniform(-16.0, 16.0))
            tip_weather = max(0.0, age * rng.uniform(0.15, 0.95))

            prev_row = None
            for s in range(leaflet_segs + 1):
                u = s / leaflet_segs
                # Lanceolate shape: pinches cleanly at rachis insertion, swells through u=0.28, tapers razor-fine to tip
                if u == 0.0:
                    w = l_wid * 0.18
                elif u == 1.0:
                    w = 0.0004
                else:
                    w = l_wid * (math.sin(u * math.pi) ** 0.62) * (1.0 - 0.35 * (u ** 1.5))

                # Arch gently upward near base then droop gracefully down under gravity
                arch_z = 0.032 * l_len * math.sin(u * math.pi * 0.85) - l_droop * l_len * (u ** 2.05)
                wav_y = 0.012 * l_len * math.sin(u * math.pi * 1.6 + seed + i) * u
                center_p = p_att + out_dir * (u * l_len * (1.0 - 0.14 * (u ** 2))) + blade_up * arch_z + lat_dir * wav_y

                # Subtle blade twist along length
                tw_l = l_twist * u
                ctl, stl = math.cos(tw_l), math.sin(tw_l)
                w_axis = (lat_dir * ctl + blade_up * stl).normalized()
                n_axis = (blade_up * ctl - lat_dir * stl).normalized()

                # Authentic reduplicate inverted-V ('^') Cocos nucifera fold!
                v_depth = w * 0.32 * (1.0 - 0.55 * u)
                v_l = bm.verts.new(center_p - w_axis * w - n_axis * v_depth)
                v_c = bm.verts.new(center_p + n_axis * (v_depth * 0.35))
                v_r = bm.verts.new(center_p + w_axis * w - n_axis * v_depth)
                row = (v_l, v_c, v_r)
                w_tip = tip_weather * max(0.0, (u - 0.78) / 0.22)

                if prev_row is not None:
                    u_prev = (s - 1) / leaflet_segs
                    w_tip_p = tip_weather * max(0.0, (u_prev - 0.78) / 0.22)
                    f1 = bm.faces.new((prev_row[0], prev_row[1], row[1], row[0]))
                    for lp, uv, tw_v in zip(f1.loops, ((0.0, u_prev), (0.5, u_prev), (0.5, u), (0.0, u)), (w_tip_p, w_tip_p, w_tip, w_tip)):
                        lp[uv_l].uv = uv
                        lp[col_l] = (0.0, age, tw_v, 1.0)
                    f2 = bm.faces.new((prev_row[1], prev_row[2], row[2], row[1]))
                    for lp, uv, tw_v in zip(f2.loops, ((0.5, u_prev), (1.0, u_prev), (1.0, u), (0.5, u)), (w_tip_p, w_tip_p, w_tip, w_tip)):
                        lp[uv_l].uv = uv
                        lp[col_l] = (0.0, age, tw_v, 1.0)
                prev_row = row

    _new_mesh_obj(f"{name}_MeshObj", bm, collection, mat=frond_mat, smooth_angle=82.0, parent=root)
    return root


# ---------------------------------------------------------------------------
# PUBLIC API 1: HERO COCONUT PALM
# ---------------------------------------------------------------------------
def build_hero_coconut_palm(
    collection,
    manifest=None,
    trunk_base=(-0.42, 0.36, -0.82),
    hero_coconut_rig=None,
):
    """
    Build a museum/commercial-grade 3D *Cocos nucifera* hero palm with ZERO primitive cylinders or straight sticks:
    - Sweeping S-curved ringed palm trunk with flared fibrous root bole & sculpted oblique annular leaf-scars
    - Layered overlapping curved petiole boots + draped woven stipule burlap + 180+ 3D criss-cross fibers
    - Gnarled coconut spadix: cracked woody boat-shaped spathe bract + arched ridged woody peduncle +
      12 curved knotty woody rachillae with floral button-scars, unfertilized button-coconuts, and trailing whips
    - 3 clustered Hunyuan3D-2.1 full-PBR Miami green coconuts (hanging_coconuts[0] is cleanly detachable!)
    - 12 lush multi-tier arching pinnate fronds (54–60 V-folded leaflets per frond) with backlit translucency.
    """
    col = _get_col(collection)
    mf = load_manifest(manifest)
    base = Vector(trunk_base)
    offset = base - Vector((-0.42, 0.36, -0.82))

    # Materials
    bark_mat = make_palm_bark_material(mf)
    petiole_mat = make_petiole_sheath_material(mf)
    stipule_sheet_mat = make_stipule_matting_material(mf, "V4_Palm_Stipule_Burlap", use_alpha_weave=True)
    stipule_fiber_mat = make_stipule_matting_material(mf, "V4_Palm_Stipule_3DFiber", use_alpha_weave=False)
    spadix_mat = make_spadix_woody_material(mf)
    spathe_mat = make_spathe_bract_material(mf)
    calyx_mat = make_botanical_calyx_material()
    meat_mat = make_coconut_meat_material()
    frond_mat_fresh = make_palm_frond_material(mf, "V4_Palm_Frond_Fresh", age_tint=0.0)
    frond_mat_mature = make_palm_frond_material(mf, "V4_Palm_Frond_Mature", age_tint=0.35)

    palm_root = _new_empty("Hero_Coconut_Palm_Root", col)

    # 1. Organically S-Curved Ringed Palm Trunk (grounded at trunk_base, curving gracefully over back-left of stand)
    p0 = base.copy()                                     # (-0.42, 0.36, -0.82)
    p1 = base + Vector((0.01, -0.02, 0.65))              # (-0.41, 0.34, -0.17) clears tabletop cleanly at z=0!
    p2 = base + Vector((0.05, -0.10, 1.18))              # (-0.37, 0.26, +0.36)
    p3 = base + Vector((0.10, -0.18, 1.56))              # (-0.32, 0.18, +0.74) crown hub!

    trunk_obj = _build_ringed_palm_trunk(
        "Hero_Palm_Trunk",
        col,
        p0, p1, p2, p3,
        r_base=0.105,
        r_top=0.078,
        n_steps=112,
        n_ring=40,
        n_scars=24,
        bark_mat=bark_mat,
        parent=palm_root,
        subsurf=1,
        seed=3.7,
    )

    # 2. Layered Botanical Crownshaft (18 clasping fibrous petiole boots + 2K woven stipule burlap + 240 hairline fibers)
    crownshaft = _build_layered_crownshaft_and_stipules(
        "Hero_Palm_Crownshaft",
        col,
        p0, p1, p2, p3,
        petiole_mat=petiole_mat,
        stipule_sheet_mat=stipule_sheet_mat,
        stipule_fiber_mat=stipule_fiber_mat,
        parent=palm_root,
        seed=11,
    )

    # 3. Authentic Gnarled Coconut Spadix (Inflorescence Peduncle + Boat Spathe + 12 Branching Knotty Rachillae)
    spadix_world_origin = Vector((-0.295, 0.155, 0.615)) + offset
    spadix_root = _new_empty("Hero_Palm_Spadix_Root", col, loc=spadix_world_origin, parent=palm_root)

    # 3a) Residual Cracked Woody Boat-Shaped Spathe Bract behind/above the emerging peduncle
    spathe_obj = _build_spathe_bract("Hero_Palm_Spathe_Bract", col, spathe_mat, parent=spadix_root)

    def _gnarl_polyline(pts, amp=0.0055, freq=14.0, curl_end=Vector((0.0, 0.0, 0.0)), seed=1.0):
        """Inject natural botanical crookedness, floral-node zig-zag kinks, and curling dry tip into a rachilla."""
        out_pts = []
        n = len(pts)
        for i, pt in enumerate(pts):
            u = i / max(1, n - 1)
            env = math.sin(u * math.pi) * (0.25 + 0.75 * u)
            dx = amp * env * (math.sin(u * freq + seed * 1.9) + 0.45 * math.cos(u * freq * 2.3 + seed))
            dy = amp * env * (math.cos(u * freq * 1.15 + seed * 3.1) + 0.40 * math.sin(u * freq * 2.7 - seed))
            dz = amp * 0.45 * env * math.sin(u * freq * 1.7 + seed * 2.4)
            out_pts.append(pt + Vector((dx, dy, dz)) + curl_end * (u ** 2.6))
        return out_pts

    # 3b) Define the 3 clustered hanging coconuts (exact natural bunch, ZERO interpenetration, [0]=detachable hero!)
    cluster_specs = [
        # [0] Detachable Hero Coconut (front-center-right -> drops straight onto (-0.195, -0.012, 0.0)!)
        {
            "name": "Hero_Coconut_Rig",
            "home_loc": Vector((-0.195, 0.022, 0.285)) + offset,
            "home_rot": Euler((math.radians(5.0), math.radians(-7.0), math.radians(18.0)), "XYZ"),
            "height": 0.158,
            "stem": "miami_coconut_fresh",
            "hsv": (0.504, 1.14, 0.86),
            "detachable": True,
            "node_t": 0.68,
            # Curves gracefully out & to the RIGHT-REAR side of hero coconut (never stabbing across front face!)
            "whip_dir": Vector((0.088, 0.018, -0.115)),
            "whip_curl": Vector((0.022, 0.014, 0.018)),
        },
        # [1] Left-Rear Sibling Coconut (snug beside trunk with ~2.1 cm clean bark clearance)
        {
            "name": "Hanging_Coconut_Sibling_L",
            "home_loc": Vector((-0.315, 0.095, 0.305)) + offset,
            "home_rot": Euler((math.radians(9.0), math.radians(10.0), math.radians(125.0)), "XYZ"),
            "height": 0.152,
            "stem": "miami_coconut_fresh",
            "hsv": (0.498, 1.10, 0.82),
            "detachable": False,
            "node_t": 0.52,
            "whip_dir": Vector((-0.072, -0.042, -0.125)),
            "whip_curl": Vector((-0.024, -0.010, 0.016)),
        },
        # [2] Right-Rear Sibling Coconut (slightly higher, subtly warmer sun-ripened chartreuse tone)
        {
            "name": "Hanging_Coconut_Sibling_R",
            "home_loc": Vector((-0.148, 0.145, 0.328)) + offset,
            "home_rot": Euler((math.radians(-6.0), math.radians(-11.0), math.radians(245.0)), "XYZ"),
            "height": 0.148,
            "stem": "miami_coconut_fresh",
            "hsv": (0.486, 1.08, 0.90),
            "detachable": False,
            "node_t": 0.78,
            "whip_dir": Vector((0.082, 0.012, -0.118)),
            "whip_curl": Vector((0.026, -0.012, 0.020)),
        },
    ]

    # 3c) Build Gnarled Peduncle + Swollen Nodes + Fruit-Bearing Rachillae + 9 Barren Panicle Rachillae + Mini Buttons
    bm_sp = bmesh.new()
    uv_sp = bm_sp.loops.layers.uv.new("UVMap")
    col_sp = bm_sp.loops.layers.color.new("BotanicalAttr")

    # Main heavy arched woody peduncle (in spadix_root local space)
    ped_ctrl = (
        Vector((-0.065, 0.055, 0.055)),   # deeply anchored inside petiole axil & stipules!
        Vector((0.025, 0.005, 0.032)),    # thick arching woody base emerging cleanly between stipules
        Vector((0.075, -0.055, -0.055)),  # weighted downward bend under heavy coconut cluster
        Vector((0.105, -0.095, -0.155)),  # distal main panicle split hub
    )
    ped_pts = _gnarl_polyline(_sample_bezier_chain(ped_ctrl, 30), amp=0.0022, freq=7.5, seed=4.2)
    ped_rads = []
    for i in range(len(ped_pts)):
        t = i / (len(ped_pts) - 1)
        # Smooth taper to 0.0072 m at distal hub so central_whip continues coaxially with zero step or hollow opening!
        base_r = 0.0210 * (1.0 - 0.655 * (t ** 0.92))
        swells = sum(0.0026 * math.exp(-((t - nt_p) / 0.058) ** 2) for nt_p in (0.35, 0.52, 0.68, 0.78))
        ped_rads.append(base_r + swells)

    _append_gnarled_tube_to_bmesh(
        bm_sp, uv_sp, col_sp, ped_pts, ped_rads,
        n_ring=22, ridge_count=6, ridge_amp=0.065,
        knot_period=0.0, knot_amp=0.0,
        dry_start=0.16, dry_end=0.48, seed=4.2, cap_start=True, cap_end=True, flatten_y=0.86,
    )

    # Continue central peduncle tip coaxially & solidly curving BETWEEN/BEHIND the coconuts (zero hollow opening!)
    hub_end = ped_pts[-1]
    ped_end_tan = (ped_pts[-1] - ped_pts[-2]).normalized()
    whip_root = hub_end - ped_end_tan * 0.007
    central_whip = _gnarl_polyline(
        _sample_bezier_chain(
            (
                whip_root,
                hub_end + ped_end_tan * 0.036,
                hub_end + Vector((0.044, 0.028, -0.105)),
                hub_end + Vector((0.060, 0.022, -0.142)),
            ),
            24,
        ),
        amp=0.0030,
        freq=11.0,
        curl_end=Vector((0.018, 0.008, 0.016)),
        seed=9.1,
    )
    central_whip[0] = whip_root
    cw_rads = [ped_rads[-1] * (1.0 - 0.80 * (i / (len(central_whip) - 1))) for i in range(len(central_whip))]
    _append_gnarled_tube_to_bmesh(
        bm_sp, uv_sp, col_sp, central_whip, cw_rads,
        n_ring=14, ridge_count=4, ridge_amp=0.045,
        knot_period=0.0095, knot_amp=0.0019,
        dry_start=0.46, dry_end=0.96, seed=9.1, cap_start=True, cap_end=True,
    )

    # Build the 3 hanging coconuts + their curved fruit-bearing rachillae, woody pedicel collars & continuing whips
    hanging_coconuts = []
    rng_sp = random.Random(2026)

    for idx, spec in enumerate(cluster_specs):
        h_loc = spec["home_loc"]
        h_rot = spec["home_rot"]
        h_height = spec["height"]
        is_detach = spec["detachable"]

        # Create/place coconut rig
        if is_detach and hero_coconut_rig is not None:
            coco_root = hero_coconut_rig
            coco_root.location = h_loc
            coco_root.rotation_euler = h_rot
            coco_body = next((c for c in coco_root.children if c.type == "MESH" and "Body" in c.name), None)
            bore_ring = next((c for c in coco_root.children if "WhiteMeatRim" in c.name or "Bore" in c.name), None)
            flower_cap = bpy.data.objects.get("Coco_Flower_Cap_Rig")
            crown_z = 0.1368
            if flower_cap is not None:
                flower_cap.location = _world_pt(h_loc, h_rot, (0.0, 0.0, 0.1372))
                flower_cap.rotation_euler = h_rot.copy()
        elif is_detach:
            coco_root = _new_empty("Hero_Coconut_Rig", col, loc=h_loc, rot_euler=h_rot)
            coco_body, crown_z = _load_hy3d_coconut_mesh(
                "Hero_Coconut", col, stem=spec["stem"], target_height=h_height,
                dome_crown=True, prunable_mat=True,
                hsv_hue=spec["hsv"][0], hsv_sat=spec["hsv"][1], hsv_val=spec["hsv"][2],
                parent=coco_root,
            )
            bore_ring = _build_recessed_bore_cavity("Hero_Coconut_Bore", col, meat_mat, z_crown=crown_z - 0.0004, parent=coco_root)
            bore_ring.hide_viewport = True
            bore_ring.hide_render = True
            for ch in bore_ring.children_recursive:
                ch.hide_viewport = True
                ch.hide_render = True
            flower_cap = _build_coco_flower_cap("Coco_Flower_Cap_Rig", col, calyx_mat=calyx_mat)
            flower_cap.location = _world_pt(h_loc, h_rot, (0.0, 0.0, 0.1372))
            flower_cap.rotation_euler = h_rot.copy()
        else:
            local_loc = h_loc - spadix_world_origin
            coco_root = _new_empty(spec["name"], col, loc=local_loc, rot_euler=h_rot, parent=spadix_root)
            coco_body, crown_z = _load_hy3d_coconut_mesh(
                spec["name"], col, stem=spec["stem"], target_height=h_height,
                dome_crown=True, prunable_mat=False,
                hsv_hue=spec["hsv"][0], hsv_sat=spec["hsv"][1], hsv_val=spec["hsv"][2],
                parent=coco_root,
            )
            bm_cal = bmesh.new()
            _add_calyx_rosette_to_bmesh(
                bm_cal, z_offset=crown_z + 0.0005, outer_scale=1.08, include_stem=True, stem_len=0.017, seed=17 + idx * 5
            )
            _new_mesh_obj(f"{spec['name']}_CalyxSocket", bm_cal, col, mat=calyx_mat, smooth_angle=50.0, parent=coco_root)
            bore_ring = None
            flower_cap = None

        # Exact world-space crown pedicel attachment anchor (top of calyx stem stub)
        local_stem_top = Vector((0.0042, -0.0020, crown_z + 0.0175))
        stalk_anchor_world = _world_pt(h_loc, h_rot, local_stem_top)
        anchor_local = stalk_anchor_world - spadix_world_origin

        node_pos, _ = _eval_cubic_bezier(*ped_ctrl, spec["node_t"])
        mid1 = node_pos.lerp(anchor_local, 0.35) + Vector((0.014 * (1 if idx != 1 else -1), -0.014, 0.024))
        coco_up = (h_rot.to_matrix() @ Vector((0.0, 0.0, 1.0))).normalized()
        mid2 = anchor_local + coco_up * 0.044 + Vector((0.008 * (idx - 1), -0.008, 0.010))

        branch_pts = _gnarl_polyline(
            _sample_bezier_chain((node_pos, mid1, mid2, anchor_local), 22),
            amp=0.0018, freq=9.0, seed=12.0 + idx * 4.3,
        )
        # Keep exact snap end-point pinned to anchor_local!
        branch_pts[-1] = anchor_local
        br_rads = []
        for i in range(len(branch_pts)):
            u = i / (len(branch_pts) - 1)
            # Smooth botanical taper from swollen peduncle junction (13.5mm) -> sleek woody abscission collar (7.2mm) matching calyx stem!
            r_b = (
                0.0110 * (1.0 - 0.38 * (u ** 1.1))
                + 0.0028 * math.exp(-((u) / 0.14) ** 2)
                + 0.0016 * math.exp(-((u - 0.88) / 0.08) ** 2)
            )
            br_rads.append(r_b)
        _append_gnarled_tube_to_bmesh(
            bm_sp, uv_sp, col_sp, branch_pts, br_rads,
            n_ring=16, ridge_count=5, ridge_amp=0.06,
            knot_period=0.014, knot_amp=0.0013,
            dry_start=0.22, dry_end=0.72, seed=12.0 + idx * 4.3, cap_start=True, cap_end=True,
        )

        # Authentic continuing gnarled rachilla whip curving organically past the side of the coconut calyx!
        whip_start = branch_pts[-5]
        wd = spec["whip_dir"]
        whip_pts = _gnarl_polyline(
            _sample_bezier_chain(
                (
                    whip_start,
                    whip_start + Vector((wd.x * 0.48, wd.y * 0.48, 0.018)),
                    whip_start + Vector((wd.x * 0.90, wd.y * 0.90, wd.z * 0.52)),
                    whip_start + wd,
                ),
                24,
            ),
            amp=0.0034,
            freq=11.5,
            curl_end=spec["whip_curl"],
            seed=31.0 + idx * 7.1,
        )
        whip_rads = [0.0044 * (1.0 - 0.78 * (i / (len(whip_pts) - 1))) for i in range(len(whip_pts))]
        _append_gnarled_tube_to_bmesh(
            bm_sp, uv_sp, col_sp, whip_pts, whip_rads,
            n_ring=10, ridge_count=4, ridge_amp=0.045,
            knot_period=0.0092, knot_amp=0.0019,
            dry_start=0.38, dry_end=0.96, seed=31.0 + idx * 7.1,
        )

        hanging_coconuts.append({
            "rig": coco_root,
            "body": coco_body,
            "stalk_anchor": stalk_anchor_world,
            "home_loc": h_loc.copy(),
            "home_rot": h_rot.copy(),
            "bore_ring": bore_ring,
            "flower_cap_rig": flower_cap,
            "crown_z": crown_z,
        })

    # 3d) 9 Graceful Organically Curved Barren / Unfertilized Panicle Rachillae fanning around the sides & back of the bunch
    barren_specs = [
        # (peduncle_t, end_offset, mid_arch_offset, curl_end, base_rad)
        (0.30, Vector((-0.115, -0.055, -0.175)), Vector((-0.068, -0.015, 0.032)), Vector((-0.025, 0.008, 0.018)), 0.0046),
        (0.36, Vector((0.105, -0.075, -0.145)),  Vector((0.062, -0.025, 0.052)),  Vector((0.024, -0.012, 0.020)), 0.0048),
        (0.42, Vector((0.165, -0.025, -0.135)),  Vector((0.095, -0.005, 0.048)),  Vector((0.028, 0.010, 0.022)),  0.0046),
        (0.48, Vector((-0.095, -0.095, -0.165)), Vector((-0.052, -0.045, 0.036)), Vector((-0.022, -0.014, 0.016)), 0.0044),
        (0.56, Vector((0.175, 0.035, -0.125)),   Vector((0.098, 0.028, 0.042)),   Vector((0.026, 0.015, 0.018)),  0.0044),
        (0.62, Vector((-0.125, 0.015, -0.160)),  Vector((-0.072, 0.018, 0.028)),  Vector((-0.024, 0.012, 0.014)), 0.0042),
        (0.70, Vector((0.145, -0.065, -0.175)),  Vector((0.088, -0.030, 0.028)),  Vector((0.025, -0.010, 0.018)), 0.0043),
        (0.80, Vector((0.085, 0.055, -0.155)),   Vector((0.055, 0.038, 0.022)),   Vector((0.020, 0.014, 0.015)),  0.0040),
        (0.88, Vector((-0.055, 0.045, -0.165)),  Vector((-0.025, 0.032, 0.018)),  Vector((-0.018, 0.012, 0.014)), 0.0040),
    ]
    button_positions = []
    for b_i, (bt, b_end, b_arch, b_curl, b_rad) in enumerate(barren_specs):
        np_pos, _ = _eval_cubic_bezier(*ped_ctrl, bt)
        b_pts = _gnarl_polyline(
            _sample_bezier_chain(
                (
                    np_pos,
                    np_pos + b_arch,
                    np_pos + b_end * 0.68 + Vector((0.0, 0.0, 0.022)),
                    np_pos + b_end,
                ),
                22,
            ),
            amp=0.0034,
            freq=11.0,
            curl_end=b_curl,
            seed=50.0 + b_i * 3.7,
        )
        b_rads = [b_rad * (1.0 - 0.80 * (k / (len(b_pts) - 1))) for k in range(len(b_pts))]
        _append_gnarled_tube_to_bmesh(
            bm_sp, uv_sp, col_sp, b_pts, b_rads,
            n_ring=10, ridge_count=4, ridge_amp=0.045,
            knot_period=0.0095, knot_amp=0.0019,
            dry_start=0.34, dry_end=0.96, seed=50.0 + b_i * 3.7,
        )
        if b_i in (1, 2, 4, 6):
            button_positions.append(b_pts[4])

    # 3e) 4 Tiny Unfertilized Immature Button-Coconuts (aborted drupelets ~1.4 cm) for hyper-real botanical authenticity!
    for btn_i, bpos in enumerate(button_positions):
        m_btn = Matrix.Translation(bpos + Vector((0.0, 0.0, -0.006))) @ Euler(
            (rng_sp.uniform(-0.3, 0.3), rng_sp.uniform(-0.3, 0.3), rng_sp.uniform(0.0, 6.28)), "XYZ"
        ).to_matrix().to_4x4()
        ret = bmesh.ops.create_icosphere(bm_sp, subdivisions=2, radius=0.0085, matrix=m_btn)
        for v in ret["verts"]:
            local_v = v.co - bpos
            v.co = bpos + Vector((local_v.x * 1.15, local_v.y * 1.15, local_v.z * 0.85))
            for f in v.link_faces:
                for lp in f.loops:
                    lp[uv_sp].uv = (0.5, 0.5)
                    lp[col_sp] = (0.62, 0.55, 0.5, 1.0)

    peduncle_obj = _new_mesh_obj(
        "Hero_Palm_Spadix_Peduncle", bm_sp, col, mat=spadix_mat, smooth_angle=88.0, parent=spadix_root, subsurf_levels=1
    )

    # 4. Lush Multi-Tier Pinnate Coconut Fronds (12 Arching Fronds in 3 Fibonacci Tiers)
    # Carefully oriented so lower/mid fronds arch overhead & frame the shot luminously WITHOUT blocking
    # the hanging coconut cluster or spadix branch from front/low-angle cameras!
    _, crown_tan = _eval_cubic_bezier(p0, p1, p2, p3, 1.0)
    crown_axis = crown_tan.normalized()
    frond_specs = [
        # (yaw_deg, pitch_deg, roll_deg, length, n_pairs, z_off, droop, lift, mat_idx)
        # Tier 1: Lower sweeping canopy fronds (framing top-left & arching cleanly OVER the hero coconut!)
        (-16.0,  14.0, -6.0, 1.48, 29, -0.02, 1.05, 0.22, 1),  # hero overarching right-front canopy frond!
        (-52.0,  18.0,  5.0, 1.38, 28, -0.03, 0.98, 0.24, 1),  # front-right framing frond (high enough above coconuts!)
        ( 22.0,  10.0, -8.0, 1.52, 29, -0.01, 1.10, 0.20, 1),  # graceful right-rear coastal sweep
        (145.0,  -4.0,  6.0, 1.44, 28, -0.04, 1.15, 0.16, 1),  # left-back balance frond
        (215.0,  -2.0, -7.0, 1.36, 27, -0.03, 1.12, 0.17, 1),  # far-left framing frond
        # Tier 2: Mid-crown lush golden-hour sunlit fronds
        ( -4.0,  28.0, -4.0, 1.46, 29,  0.05, 0.92, 0.24, 0),
        ( 65.0,  22.0,  5.0, 1.42, 28,  0.04, 0.95, 0.22, 0),
        (115.0,  20.0, -5.0, 1.40, 28,  0.06, 0.96, 0.21, 0),
        (182.0,  18.0,  4.0, 1.38, 27,  0.05, 0.98, 0.20, 0),
        (268.0,  26.0, -6.0, 1.32, 27,  0.06, 0.90, 0.24, 0),
        # Tier 3: Upper young upright arching spear-crown fronds
        ( 35.0,  46.0,  2.0, 1.28, 26,  0.12, 0.72, 0.26, 0),
        (165.0,  44.0, -3.0, 1.24, 26,  0.13, 0.74, 0.25, 0),
    ]

    fronds = []
    for f_idx, (yaw, pitch, roll, flen, npairs, zoff, drp, lift, m_idx) in enumerate(frond_specs):
        f_orig = p3 + crown_axis * (0.055 + zoff)
        f_mat = frond_mat_fresh if m_idx == 0 else frond_mat_mature
        frond = _build_pinnate_frond(
            f"Hero_Palm_Frond_{f_idx:02d}",
            col,
            origin=f_orig,
            yaw_deg=yaw,
            pitch_deg=pitch,
            roll_deg=roll,
            length=flen,
            n_pairs=npairs,
            frond_mat=f_mat,
            parent=palm_root,
            droop_scale=drp,
            arch_lift=lift,
            leaflet_segs=6,
            leaflet_max_len=0.40,
            leaflet_max_w=0.0175,
            age=0.18 if m_idx == 0 else 0.52,
            seed=101 + f_idx * 17,
            is_hero=True,
        )
        fronds.append(frond)

    return {
        "palm_root": palm_root,
        "trunk": trunk_obj,
        "crownshaft": crownshaft,
        "spadix_root": spadix_root,
        "spathe": spathe_obj,
        "peduncle": peduncle_obj,
        "fronds": fronds,
        "hanging_coconuts": hanging_coconuts,
    }


# ---------------------------------------------------------------------------
# PUBLIC API 2: FULL-3D COASTAL BACKGROUND PALM TREE
# ---------------------------------------------------------------------------
def build_background_palm_tree(
    collection,
    name,
    base_loc,
    height=5.8,
    lean_deg=14.0,
    yaw_deg=0.0,
    seed=1,
    manifest=None,
):
    """
    Lightweight-yet-photorealistic full 3D coastal *Cocos nucifera* palm for populating the 3D beach grove:
    - S-curved ringed trunk with flared root bole
    - Layered petiole boot crownshaft (zero bare cylinders)
    - Clustered 3D coconut bunch on curved stalks
    - 14 sweeping multi-tier pinnate fronds with V-folded drooping leaflets & sunlit translucent shader.
    """
    col = _get_col(collection)
    mf = load_manifest(manifest)
    rng = random.Random(seed * 97 + 13)

    bark_mat = make_palm_bark_material(mf)
    petiole_mat = make_petiole_sheath_material(mf)
    spadix_mat = make_spadix_woody_material(mf)
    frond_mat = make_palm_frond_material(mf, "V4_Palm_Frond_Fresh", age_tint=0.05)

    # Lightweight procedural coconut material for distant coastal palm clusters (no heavy 40k-poly obj per tree!)
    bg_coco_mat = bpy.data.materials.get("V4_BG_Palm_Coconut")
    if bg_coco_mat is None:
        bg_coco_mat = bpy.data.materials.new("V4_BG_Palm_Coconut")
        bg_coco_mat.use_nodes = True
        bg_coco_mat.diffuse_color = (0.20, 0.36, 0.05, 1.0)
        b_bsdf = bg_coco_mat.node_tree.nodes["Principled BSDF"]
        b_bsdf.inputs["Base Color"].default_value = (0.17, 0.29, 0.036, 1.0)
        b_bsdf.inputs["Roughness"].default_value = 0.56
        set_bsdf(b_bsdf, "Subsurface", 0.04)

    tree_root = _new_empty(name, col, loc=base_loc, rot_euler=(0.0, 0.0, math.radians(yaw_deg)))

    # Classic sweeping coastal S-curve leaning toward the ocean (+X local before yaw)
    lean_rad = math.radians(lean_deg)
    lean_x = math.sin(lean_rad) * height
    top_z = math.cos(lean_rad) * height
    p0 = Vector((0.0, 0.0, 0.0))
    p1 = Vector((lean_x * 0.42, rng.uniform(-0.18, 0.18), top_z * 0.34))
    p2 = Vector((lean_x * 0.88, rng.uniform(-0.22, 0.22), top_z * 0.72))
    p3 = Vector((lean_x * 1.00, rng.uniform(-0.14, 0.14), top_z))

    _build_ringed_palm_trunk(
        f"{name}_Trunk",
        col,
        p0, p1, p2, p3,
        r_base=0.195 * (height / 5.8) ** 0.5,
        r_top=0.115 * (height / 5.8) ** 0.5,
        n_steps=28,
        n_ring=12,
        n_scars=max(16, int(height * 4.2)),
        bark_mat=bark_mat,
        parent=tree_root,
        subsurf=0,
        seed=float(seed),
    )

    # Compact 3D layered petiole-boot crown core (no bare cylinder!)
    bm_cr = bmesh.new()
    uv_c = bm_cr.loops.layers.uv.new("UVMap")
    col_c = bm_cr.loops.layers.color.new("BotanicalAttr")
    golden = math.radians(137.508)
    for bi in range(10):
        f_b = bi / 9.0
        ang = bi * golden + seed
        ca, sa = math.cos(ang), math.sin(ang)
        z_b = p3.z - 0.18 + f_b * 0.42
        r_in = 0.125
        r_out = 0.22 + 0.08 * f_b
        w = 0.095
        tx, ty = -sa, ca
        pts_b = [
            Vector((p3.x + ca * r_in - tx * w, p3.y + sa * r_in - ty * w, z_b - 0.06)),
            Vector((p3.x + ca * r_in + tx * w, p3.y + sa * r_in + ty * w, z_b - 0.06)),
            Vector((p3.x + ca * r_out + tx * w * 0.55, p3.y + sa * r_out + ty * w * 0.55, z_b + 0.18)),
            Vector((p3.x + ca * r_out - tx * w * 0.55, p3.y + sa * r_out - ty * w * 0.55, z_b + 0.18)),
        ]
        vs = [bm_cr.verts.new(pt) for pt in pts_b]
        fc = bm_cr.faces.new(vs)
        for lp in fc.loops:
            lp[uv_c].uv = (0.5, f_b)
            lp[col_c] = (f_b, f_b, 0.2, 1.0)
    _new_mesh_obj(f"{name}_CrownBoots", bm_cr, col, mat=petiole_mat, smooth_angle=55.0, parent=tree_root)

    # Clustered 3D coconut bunch tucked under crown (6 smooth ovoid coconuts + woody stalks)
    bm_cc = bmesh.new()
    bm_st = bmesh.new()
    uv_st = bm_st.loops.layers.uv.new("UVMap")
    col_st = bm_st.loops.layers.color.new("BotanicalAttr")
    n_nuts = 6
    for ni in range(n_nuts):
        ang = ni * (2.0 * math.pi / n_nuts) + rng.uniform(-0.2, 0.2)
        dist = rng.uniform(0.18, 0.27)
        nz = p3.z - rng.uniform(0.08, 0.22)
        nc = Vector((p3.x + math.cos(ang) * dist, p3.y + math.sin(ang) * dist, nz))
        m_nut = Matrix.Translation(nc) @ Matrix.Diagonal((0.085, 0.085, 0.105, 1.0))
        bmesh.ops.create_uvsphere(bm_cc, u_segments=10, v_segments=7, radius=1.0, matrix=m_nut)
        _append_gnarled_tube_to_bmesh(
            bm_st, uv_st, col_st,
            [p3 + Vector((0, 0, 0.06)), (p3 + nc) * 0.5 + Vector((0, 0, 0.08)), nc + Vector((0, 0, 0.09))],
            [0.018, 0.012, 0.010],
            n_ring=5, ridge_amp=0.0, seed=seed + ni,
        )
    _new_mesh_obj(f"{name}_Coconuts", bm_cc, col, mat=bg_coco_mat, smooth_angle=60.0, parent=tree_root)
    _new_mesh_obj(f"{name}_Stalks", bm_st, col, mat=spadix_mat, smooth_angle=50.0, parent=tree_root)

    # 14 sweeping multi-tier pinnate fronds (lightweight 16 pairs x 4 segs -> lush silhouette, compact GLB!)
    n_fronds = 14
    for fi in range(n_fronds):
        tier = fi / max(1, n_fronds - 1)  # 0=lower drooping -> 1=upper upright
        yaw_f = (fi * 137.508) % 360.0 + rng.uniform(-8.0, 8.0)
        pitch_f = -18.0 + tier * 68.0 + rng.uniform(-6.0, 6.0)
        flen = (2.25 - 0.45 * tier) * (height / 5.8) ** 0.35 * rng.uniform(0.92, 1.08)
        f_orig = p3 + Vector((0.08 * math.cos(math.radians(yaw_f)), 0.08 * math.sin(math.radians(yaw_f)), 0.02 + tier * 0.24))
        _build_pinnate_frond(
            f"{name}_Frond_{fi:02d}",
            col,
            origin=f_orig,
            yaw_deg=yaw_f,
            pitch_deg=pitch_f,
            roll_deg=rng.uniform(-10.0, 10.0),
            length=flen,
            n_pairs=16,
            frond_mat=frond_mat,
            parent=tree_root,
            droop_scale=1.18 - 0.35 * tier,
            arch_lift=0.22 + 0.08 * tier,
            leaflet_segs=3,
            leaflet_max_len=0.58,
            leaflet_max_w=0.026,
            age=0.55 - 0.40 * tier,
            seed=seed * 53 + fi * 13,
            is_hero=False,
        )

    return tree_root


# ---------------------------------------------------------------------------
# HERO PROP GEOMETRY HELPERS (Furador, Cork, Micro-Bubbles, Chilled Dew)
# ---------------------------------------------------------------------------
def _build_conical_cork(name, collection, cork_mat, parent=None):
    """Shape-matched 48 mm ogive tapered white-pith coconut cork (ZERO green skin, nests cleanly inside U-gouge!)."""
    root = _new_empty(name, collection, parent=parent)
    bm = bmesh.new()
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

    _new_mesh_obj(f"{name}_MeshObj", bm, collection, mat=cork_mat, smooth_angle=50.0, parent=root)
    return root


def _build_brazilian_furador(name, collection, steel_mat, parent=None):
    """
    Precision Brazilian INOX Furador de Coco (16.3 cm × 8.0 cm):
    - Curved concave U-gouge spear blade + sharp cutting edges + real 5.2 mm center push-out vent hole
    - Flared neck + TIG weld bead fillet + beveled 80 mm stainless T-handle bar.
    """
    root = _new_empty(name, collection, parent=parent)

    bm = bmesh.new()
    rows_spec = [
        (0.000, 0.12, 0.0012, 0.0006),
        (0.006, 0.55, 0.0030, 0.0011),
        (0.016, 0.88, 0.0052, 0.0014),
        (0.032, 1.15, 0.0078, 0.0016),
        (0.052, 1.35, 0.0102, 0.0017),
        (0.074, 1.48, 0.0118, 0.0018),
        (0.096, 1.54, 0.0124, 0.0018),
        (0.112, 1.50, 0.0114, 0.0018),
        (0.122, 1.40, 0.0086, 0.0018),
        (0.130, 1.32, 0.0064, 0.0019),
        (0.144, 1.30, 0.0056, 0.0020),
        (0.158, 1.30, 0.0056, 0.0020),
    ]
    n_arc = 22
    outer_grid, inner_grid = [], []
    for z, ha, rad, thk in rows_spec:
        y_center = 0.0056 - rad
        o_row, i_row = [], []
        for j in range(n_arc + 1):
            t = (j / n_arc) * 2.0 - 1.0
            ang = t * ha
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
        bm.faces.new((outer_grid[r][0], outer_grid[r + 1][0], inner_grid[r + 1][0], inner_grid[r][0]))
        bm.faces.new((outer_grid[r][n_arc], inner_grid[r][n_arc], inner_grid[r + 1][n_arc], outer_grid[r + 1][n_arc]))
    for j in range(n_arc):
        bm.faces.new((outer_grid[0][j], inner_grid[0][j], inner_grid[0][j + 1], outer_grid[0][j + 1]))
        bm.faces.new((outer_grid[nr - 1][j], outer_grid[nr - 1][j + 1], inner_grid[nr - 1][j + 1], inner_grid[nr - 1][j]))

    blade_obj = _new_mesh_obj(f"{name}_Blade", bm, collection, mat=steel_mat, smooth_angle=42.0, parent=root)

    # Punch exact 5.2 mm circular center vent hole through curved U-gouge at z = 0.076
    bm_cut = bmesh.new()
    bmesh.ops.create_cone(
        bm_cut, cap_ends=True, cap_tris=False, segments=28,
        radius1=0.00265, radius2=0.00265, depth=0.04,
        matrix=Matrix.Translation((0.0, 0.0, 0.076)) @ Matrix.Rotation(math.radians(90.0), 4, "X"),
    )
    cutter = _new_mesh_obj(f"{name}_HoleCutter", bm_cut, collection)
    bool_mod = blade_obj.modifiers.new("HoleCut", "BOOLEAN")
    bool_mod.operation = "DIFFERENCE"
    bool_mod.solver = "EXACT"
    bool_mod.object = cutter
    bpy.context.view_layer.objects.active = blade_obj
    bpy.ops.object.modifier_apply(modifier="HoleCut")
    bpy.data.objects.remove(cutter, do_unlink=True)
    set_smooth(blade_obj, 42.0)

    # 80 mm horizontal stainless T-handle bar (9.2 mm OD, beveled ends, top z = 0.1631)
    bm_bar = bmesh.new()
    bmesh.ops.create_cone(
        bm_bar, cap_ends=True, cap_tris=False, segments=32,
        radius1=0.0046, radius2=0.0046, depth=0.080,
        matrix=Matrix.Translation((0.0, 0.0, 0.1585)) @ Matrix.Rotation(math.radians(90.0), 4, "Y"),
    )
    tbar = _new_mesh_obj(f"{name}_TBar", bm_bar, collection, mat=steel_mat, smooth_angle=40.0, parent=root)
    bev = tbar.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.0009
    bev.segments = 2

    # TIG weld fillet collar
    bm_w = bmesh.new()
    bmesh.ops.create_uvsphere(
        bm_w, u_segments=24, v_segments=14, radius=0.0054,
        matrix=Matrix.Translation((0.0, 0.0005, 0.155)) @ Matrix.Diagonal((0.95, 0.78, 0.62, 1.0)),
    )
    _new_mesh_obj(f"{name}_WeldFillet", bm_w, collection, mat=steel_mat, smooth_angle=50.0, parent=root)

    return root


def _build_condensation_dew_beads(
    name,
    collection,
    dew_mat,
    parent,
    radius_fn,
    z_min,
    z_max,
    count=150,
    avoid_front_logo=False,
    seed=303,
):
    """
    Build real 3D geometry chilled condensation dew droplets clinging to the outer wall of the
    Ball® jar or brushed steel pitcher (slightly flattened spherical tear-beads deformed by gravity!).
    """
    bm = bmesh.new()
    rng = random.Random(seed)
    placed = 0
    attempts = 0
    while placed < count and attempts < count * 6:
        attempts += 1
        ang = rng.uniform(-math.pi, math.pi)
        z = rng.uniform(z_min, z_max)
        # On Ball jar, keep front embossed 'Ball' logo patch cleaner so script stays razor legible!
        if avoid_front_logo and abs(ang + math.pi * 0.5) < 0.62 and 0.048 < z < 0.105:
            if rng.random() < 0.85:
                continue
        r_surf = radius_fn(z)
        # Mix of tiny mist beads (0.45..0.9 mm) and a few heavier gravity-elongated tear drops (1.1..1.85 mm)
        is_big = rng.random() < 0.22
        br = rng.uniform(0.00105, 0.00180) if is_big else rng.uniform(0.00045, 0.00095)
        ca, sa = math.cos(ang), math.sin(ang)
        # Seat center slightly inside glass wall (0.35 * br) so each bead hugs the surface as a realistic spherical cap!
        center = Vector(((r_surf + br * 0.28) * ca, (r_surf + br * 0.28) * sa, z))
        rot_z = Matrix.Rotation(ang, 4, "Z")
        # Flattened outward (X local = radial 0.58x), slightly teardrop-elongated vertically (Z 1.25x for heavy beads)
        sc_m = Matrix.Diagonal((br * 0.58, br * 0.96, br * (1.28 if is_big else 1.04), 1.0))
        bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1.0, matrix=Matrix.Translation(center) @ rot_z @ sc_m)
        placed += 1

    return _new_mesh_obj(name, bm, collection, mat=dew_mat, smooth_angle=60.0, parent=parent)


_JAR_LIQ_PROFILE = [
    (0.0086, 0.0328),
    (0.0105, 0.0348),
    (0.0125, 0.0382),
    (0.0155, 0.0398),
    (0.0200, 0.0414),
    (0.0260, 0.0420),
    (0.1140, 0.0420),
    (0.1220, 0.0410),
    (0.1280, 0.0394),
    (0.1340, 0.0378),
    (0.1395, 0.0356),
]


def _jar_inner_safe_r(z):
    if z <= _JAR_LIQ_PROFILE[0][0]:
        return _JAR_LIQ_PROFILE[0][1]
    if z >= _JAR_LIQ_PROFILE[-1][0]:
        return _JAR_LIQ_PROFILE[-1][1]
    for i in range(len(_JAR_LIQ_PROFILE) - 1):
        z0, r0 = _JAR_LIQ_PROFILE[i]
        z1, r1 = _JAR_LIQ_PROFILE[i + 1]
        if z0 <= z <= z1:
            t = (z - z0) / max(1e-6, (z1 - z0))
            return r0 + t * (r1 - r0)
    return _JAR_LIQ_PROFILE[-1][1]


def _jar_liquid_coords(u, z_base=0.0086, z_min_top=0.0125, z_max_top=0.1385, n_seg=64, n_body=18):
    u = max(0.0, min(1.0, float(u)))
    z_surf = z_min_top + u * (z_max_top - z_min_top)
    z_top_body = max(z_base + 0.0022, z_surf - 0.0004)
    ang_table = [(math.cos(2.0 * math.pi * i / n_seg), math.sin(2.0 * math.pi * i / n_seg)) for i in range(n_seg)]
    coords = [(0.0, 0.0, z_base)]
    for k in range(n_body):
        frac = k / float(n_body - 1)
        zk = z_base + frac * (z_top_body - z_base)
        rk = _jar_inner_safe_r(zk)
        for ca, sa in ang_table:
            coords.append((rk * ca, rk * sa, zk))
    r_surf = _jar_inner_safe_r(z_surf)
    meniscus_rings = [
        (z_surf + 0.0005, _jar_inner_safe_r(z_surf + 0.0005)),
        (z_surf - 0.0001, r_surf * 0.86),
        (z_surf - 0.0002, r_surf * 0.45),
    ]
    for zm, rm in meniscus_rings:
        for ca, sa in ang_table:
            coords.append((rm * ca, rm * sa, zm))
    coords.append((0.0, 0.0, z_surf - 0.0002))
    return coords


def _build_conforming_jar_liquid(name, collection, water_mat, parent):
    """Build a wall-conforming Ball Jar liquid column with 15 absolute shape keys so fill never clips heel or neck."""
    n_seg = 64
    n_body = 18
    n_rings = n_body + 3
    init_coords = _jar_liquid_coords(0.0, n_seg=n_seg, n_body=n_body)

    bm = bmesh.new()
    v_bot = bm.verts.new(init_coords[0])
    rings = []
    idx = 1
    for _ in range(n_rings):
        ring = []
        for _ in range(n_seg):
            ring.append(bm.verts.new(init_coords[idx]))
            idx += 1
        rings.append(ring)
    v_top = bm.verts.new(init_coords[idx])

    for i in range(n_seg):
        inext = (i + 1) % n_seg
        bm.faces.new((v_bot, rings[0][inext], rings[0][i]))
    for j in range(n_rings - 1):
        for i in range(n_seg):
            inext = (i + 1) % n_seg
            bm.faces.new((rings[j][i], rings[j][inext], rings[j + 1][inext], rings[j + 1][i]))
    for i in range(n_seg):
        inext = (i + 1) % n_seg
        bm.faces.new((rings[-1][i], rings[-1][inext], v_top))

    obj = _new_mesh_obj(name, bm, collection, mat=water_mat, smooth_angle=55.0, parent=parent)
    obj.rotation_mode = "XYZ"

    sk_basis = obj.shape_key_add(name="Basis", from_mix=False)
    sk_data = obj.data.shape_keys
    sk_data.use_relative = False
    sk_basis.interpolation = "KEY_LINEAR"

    n_keys = 15
    for m in range(1, n_keys):
        kb = obj.shape_key_add(name=f"Fill_{m:02d}", from_mix=False)
        kb.interpolation = "KEY_LINEAR"
        coords_m = _jar_liquid_coords(m / float(n_keys - 1), n_seg=n_seg, n_body=n_body)
        assert len(coords_m) == len(kb.data), f"Shape key vert mismatch: {len(coords_m)} vs {len(kb.data)}"
        for v_i, co in enumerate(coords_m):
            kb.data[v_i].co = co
    sk_data.eval_time = 0.0
    return obj


def _build_micro_bubbles(name, collection, parent_liquid, bubble_mat, count=110, seed=101):
    bm = bmesh.new()
    rng = random.Random(seed)
    for _ in range(count):
        ang = rng.uniform(0.0, 2.0 * math.pi)
        z = rng.uniform(0.014, 0.126)
        br = rng.uniform(0.00050, 0.00145)
        r_safe = max(0.005, _jar_inner_safe_r(z) - br - 0.0026)
        r_min_rim = max(0.004, r_safe - 0.0045)
        rad = rng.uniform(r_min_rim, r_safe) if rng.random() < 0.76 else rng.uniform(0.004, r_min_rim)
        bmesh.ops.create_icosphere(
            bm, subdivisions=2, radius=br,
            matrix=Matrix.Translation((rad * math.cos(ang), rad * math.sin(ang), z)),
        )
    return _new_mesh_obj(name, bm, collection, mat=bubble_mat, smooth_angle=60.0, parent=parent_liquid)


def _build_meniscus_liquid_cylinder(name, collection, r_bot, r_top, height, water_mat, parent, z_base=0.0):
    """Build a smooth liquid volume with a realistic concave capillary meniscus lip at the top surface."""
    bm = bmesh.new()
    n_seg = 40
    # Radial-height profile from bottom center -> wall -> concave meniscus edge -> center top
    ring_specs = [
        (z_base, r_bot * 0.98),
        (z_base + height * 0.25, r_bot + (r_top - r_bot) * 0.25),
        (z_base + height * 0.65, r_bot + (r_top - r_bot) * 0.65),
        (z_base + height * 0.96, r_top),
        (z_base + height * 1.025, r_top),              # slight capillary climb against stainless wall!
        (z_base + height * 0.992, r_top * 0.86),       # smooth concave dip
        (z_base + height * 0.988, r_top * 0.45),
    ]
    rings = []
    for zz, rr in ring_specs:
        rings.append([bm.verts.new((rr * math.cos(2 * math.pi * i / n_seg), rr * math.sin(2 * math.pi * i / n_seg), zz)) for i in range(n_seg)])
    for j in range(len(rings) - 1):
        for i in range(n_seg):
            inext = (i + 1) % n_seg
            bm.faces.new((rings[j][i], rings[j][inext], rings[j + 1][inext], rings[j + 1][i]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    return _new_mesh_obj(name, bm, collection, mat=water_mat, smooth_angle=50.0, parent=parent)


# ---------------------------------------------------------------------------
# PUBLIC API 3: V4 HERO PROPS SUITE
# ---------------------------------------------------------------------------
def build_v4_hero_props(collection, manifest=None, palm_info=None):
    """
    Build the complete self-contained v4 hero prop suite with exact measured rest heights & pivots:
    - Hero_Coconut_Rig + Coco_Flower_Cap_Rig + bore cavity + Coconut_Conical_Cork_Rig (reuses
      palm_info['hanging_coconuts'][0] automatically when palm_info is supplied so zero duplicates!)
    - Furador_Rig (16.3 cm × 8.0 cm brushed 304 INOX Brazilian U-gouge coconut opener)
    - Pitcher_Rig + Pitcher_Liquid + Pitcher_Condensation_Dew
    - Tasting_Cup_Rig + Cup_Liquid
    - Ball_Jar_Rig + Ball_Jar_Liquid + Jar_MicroBubbles + Jar_Condensation_Dew + Ball_Lid_Rig
      (accurately re-pivoted at lid bottom z=0.0 local so it rests flush on reclaimed wood planks!).
    """
    col = _get_col(collection)
    props_root = _new_empty("V4_Hero_Props_Root", col)

    # Materials
    glass_mat = make_ball_glass_material()
    water_mat = make_coconut_water_material("V4_Coco_Water_Liquid", milky=0.14)
    stream_mat = make_coconut_water_material("V4_Coco_Pour_Stream", milky=0.22)
    steel_mat = make_brushed_steel_material("V4_Brushed_304_Steel", roughness=0.20, tint=(0.85, 0.86, 0.88), aniso=0.62)
    lid_mat = make_brushed_steel_material("V4_Ball_Tinplate_Lid", roughness=0.18, tint=(0.88, 0.89, 0.91), aniso=0.52)
    opener_mat = make_brushed_steel_material("V4_Furador_INOX_Steel", roughness=0.15, tint=(0.89, 0.90, 0.92), aniso=0.68)
    meat_mat = make_coconut_meat_material()
    calyx_mat = make_botanical_calyx_material()
    cork_mat = make_conical_cork_material()
    dew_mat = make_dew_droplet_material()
    bubble_mat = make_micro_bubble_material()

    # 1. Hero Prunable Miami Green Coconut + Flower Cap + Tapered 48 mm Conical Cork
    if palm_info is not None and palm_info.get("hanging_coconuts"):
        hc0 = palm_info["hanging_coconuts"][0]
        hero_coco_rig = hc0["rig"]
        hero_coco_body = hc0["body"]
        bore_ring = hc0.get("bore_ring")
        flower_cap_rig = hc0.get("flower_cap_rig")
        coco_crown_z = hc0.get("crown_z", 0.1368)
        coco_hang_loc = Vector(hc0["home_loc"])
        if bore_ring is None:
            bore_ring = _build_recessed_bore_cavity("Hero_Coconut_Bore", col, meat_mat, z_crown=coco_crown_z - 0.0004, parent=hero_coco_rig)
        if flower_cap_rig is None:
            flower_cap_rig = _build_coco_flower_cap("Coco_Flower_Cap_Rig", col, calyx_mat=calyx_mat, pith_mat=cork_mat)
            flower_cap_rig.location = _world_pt(hero_coco_rig.location, hero_coco_rig.rotation_euler, (0.0, 0.0, coco_crown_z + 0.0004))
            flower_cap_rig.rotation_euler = hero_coco_rig.rotation_euler.copy()
    else:
        coco_hang_loc = Vector((-0.195, 0.022, 0.285))
        hero_coco_rig = _new_empty("Hero_Coconut_Rig", col, loc=(-0.195, -0.012, 0.0), parent=props_root)
        hero_coco_body, coco_crown_z = _load_hy3d_coconut_mesh(
            "Hero_Coconut", col, stem="miami_coconut_fresh", target_height=0.158,
            dome_crown=True, prunable_mat=True, parent=hero_coco_rig,
        )
        bore_ring = _build_recessed_bore_cavity("Hero_Coconut_Bore", col, meat_mat, z_crown=coco_crown_z - 0.0004, parent=hero_coco_rig)
        flower_cap_rig = _build_coco_flower_cap("Coco_Flower_Cap_Rig", col, calyx_mat=calyx_mat, pith_mat=cork_mat)
        flower_cap_rig.location = _world_pt(hero_coco_rig.location, hero_coco_rig.rotation_euler, (0.0, 0.0, coco_crown_z + 0.0004))
        flower_cap_rig.rotation_euler = hero_coco_rig.rotation_euler.copy()

    conical_cork_rig = _build_conical_cork("Coconut_Conical_Cork_Rig", col, cork_mat=cork_mat)
    conical_cork_rig.location = Vector((-0.214, -0.114, 0.0085))
    conical_cork_rig.rotation_euler = Euler((math.radians(78.0), math.radians(18.0), math.radians(24.0)), "XYZ")

    # 2. Precision INOX Brazilian Furador de Coco (16.3 cm × 8.0 cm)
    furador_rig = _build_brazilian_furador("Furador_Rig", col, opener_mat)
    furador_rig.location = Vector((-0.082, -0.132, 0.0118))
    furador_rig.rotation_euler = Euler((math.radians(-87.5), math.radians(2.0), math.radians(-118.0)), "XYZ")

    # 3. Brushed 304 Stainless Barista Pitcher + Liquid + Chilled Condensation Dew Beads
    pitcher_home = Vector((0.008, 0.002, 0.0))
    pitcher_rig = _new_empty("Pitcher_Rig", col, loc=pitcher_home, rot_euler=(0.0, 0.0, math.pi))
    pitcher_meshes = _import_glb_parts(os.path.join(PROPS_DIR, "pitcher.glb"), "Pitcher", col, parent_empty=pitcher_rig)
    for m in pitcher_meshes:
        bm_w = bmesh.new()
        bm_w.from_mesh(m.data)
        bmesh.ops.remove_doubles(bm_w, verts=bm_w.verts, dist=1e-4)
        bmesh.ops.recalc_face_normals(bm_w, faces=bm_w.faces)
        bm_w.to_mesh(m.data)
        bm_w.free()
        m.data.materials.clear()
        m.data.materials.append(steel_mat)
        set_smooth(m, 55.0)
        sub = m.modifiers.new("Subsurf", "SUBSURF")
        sub.levels = 1
        sub.render_levels = 2

    pitcher_liquid = _build_meniscus_liquid_cylinder(
        "Pitcher_Liquid", col, r_bot=0.0405, r_top=0.0368, height=0.106, water_mat=water_mat, parent=pitcher_rig, z_base=0.0055
    )
    # Chilled condensation dew beads along lower cold belly of stainless pitcher (r ≈ 0.0485 at z=0.01 -> 0.0442 at z=0.088)
    pitcher_dew = _build_condensation_dew_beads(
        "Pitcher_Condensation_Dew", col, dew_mat, parent=pitcher_rig,
        radius_fn=lambda z: 0.0486 - 0.048 * max(0.0, z - 0.010),
        z_min=0.014, z_max=0.084, count=125, avoid_front_logo=False, seed=404,
    )

    # 4. Brushed 304 Stainless Tasting Cup + Tapered Capillary-Meniscus Liquid
    cup_pos = Vector((-0.098, -0.042, 0.0))
    cup_rig = _new_empty("Tasting_Cup_Rig", col, loc=cup_pos)
    cup_meshes = _import_glb_parts(os.path.join(PROPS_DIR, "tasting_cup.glb"), "TastingCup", col, parent_empty=cup_rig)
    for m in cup_meshes:
        m.data.materials.clear()
        m.data.materials.append(steel_mat)

    cup_liquid = _build_meniscus_liquid_cylinder(
        "Cup_Liquid", col, r_bot=0.0140, r_top=0.0188, height=0.049, water_mat=water_mat, parent=cup_rig, z_base=0.0050
    )

    # 5. 32 oz Ball® Wide Mouth Mason Jar + Accurately Re-Pivoted Lid (z=0 bottom!) + Bubbles + Chilled Dew
    jar_pos = Vector((0.168, 0.005, 0.0))
    jar_rig = _new_empty("Ball_Jar_Rig", col, loc=jar_pos)
    lid_rig = _new_empty("Ball_Lid_Rig", col, loc=(jar_pos.x, jar_pos.y, 0.1546))

    jar_meshes = _import_glb_parts(os.path.join(PROPS_DIR, "ball_jar.glb"), "BallJar", col)
    lid_parts = []
    for m in jar_meshes:
        lname = m.name.lower()
        if any(k in lname for k in ("lid_band", "lid_disc", "knurl")):
            lid_parts.append(m)
        elif "coco_water" in lname:
            bpy.data.objects.remove(m, do_unlink=True)
        else:
            m.parent = jar_rig
            m.data.materials.clear()
            m.data.materials.append(glass_mat)

    jar_liquid = _build_conforming_jar_liquid("Ball_Jar_Liquid", col, water_mat=water_mat, parent=jar_rig)

    # Measure EXACT minimum Z across all lid vertices so Ball_Lid_Rig local origin sits at lid bottom z=0.0!
    bpy.context.view_layer.update()
    lid_min_z = min(
        (m.matrix_world @ v.co).z for m in lid_parts for v in m.data.vertices
    ) if lid_parts else 0.1546
    lid_max_z = max(
        (m.matrix_world @ v.co).z for m in lid_parts for v in m.data.vertices
    ) if lid_parts else 0.1705

    lid_rig.location = Vector((jar_pos.x, jar_pos.y, lid_min_z))
    for m in lid_parts:
        m.location.z -= lid_min_z
        m.parent = lid_rig
        m.data.materials.clear()
        m.data.materials.append(lid_mat)

    jar_bubbles = None
    if jar_liquid is not None:
        jar_bubbles = _build_micro_bubbles("Jar_MicroBubbles", col, jar_liquid, bubble_mat, count=110, seed=101)

    # Chilled condensation dew beads clinging to the lower/mid Ball® jar glass wall (r = 0.0470 on body z=0.028..0.112)
    def _jar_outer_r(z):
        if z < 0.028:
            u = max(0.0, (z - 0.014) / 0.014)
            return 0.0452 + 0.0018 * u
        if z <= 0.112:
            return 0.0470
        u = min(1.0, (z - 0.112) / 0.016)
        return 0.0470 - 0.0018 * (u ** 1.5)

    jar_dew = _build_condensation_dew_beads(
        "Jar_Condensation_Dew", col, dew_mat, parent=jar_rig,
        radius_fn=_jar_outer_r, z_min=0.018, z_max=0.116, count=165, avoid_front_logo=True, seed=505,
    )

    # Measure exact flush resting Z for Furador when lying flat on planks at (-87.5, 2.0, -118.0) deg
    bpy.context.view_layer.update()
    fur_pts = []
    for ch in furador_rig.children:
        if ch.type == "MESH":
            for v in ch.data.vertices:
                fur_pts.append((ch.matrix_world @ v.co).z)
    if fur_pts:
        dz_fur = min(fur_pts)
        furador_rig.location.z -= dz_fur
        furador_rest_z = float(furador_rig.location.z)
    else:
        furador_rest_z = 0.0118

    return {
        "props_root": props_root,
        "hero_coco_rig": hero_coco_rig,
        "hero_coco_body": hero_coco_body,
        "bore_ring": bore_ring,
        "flower_cap_rig": flower_cap_rig,
        "conical_cork_rig": conical_cork_rig,
        "furador_rig": furador_rig,
        "pitcher_rig": pitcher_rig,
        "pitcher_liquid": pitcher_liquid,
        "pitcher_dew": pitcher_dew,
        "tasting_cup_rig": cup_rig,
        "cup_liquid": cup_liquid,
        "ball_jar_rig": jar_rig,
        "ball_jar_liquid": jar_liquid,
        "ball_jar_bubbles": jar_bubbles,
        "ball_jar_dew": jar_dew,
        "ball_lid_rig": lid_rig,
        "materials": {
            "coco_water": water_mat,
            "pour_stream": stream_mat,
            "brushed_steel": steel_mat,
            "ball_glass": glass_mat,
            "dew_droplet": dew_mat,
        },
        "metrics": {
            "coco_crown_z": round(float(coco_crown_z), 5),
            "coco_bore_local": Vector((0.0, 0.0, round(float(coco_crown_z - 0.0004), 5))),
            "coco_flower_cap_local_z": round(float(coco_crown_z + 0.0004), 5),
            "coco_height": 0.158,
            "coco_radius": 0.0625,
            "coco_hang_loc": coco_hang_loc,
            "cork_length": 0.048,
            "cork_furador_local": Vector((0.0, -0.0024, 0.0038)),
            "cork_rest_z": 0.0085,
            "flower_cap_rest_z": 0.0085,
            "furador_length": 0.163,
            "furador_handle_width": 0.080,
            "furador_rest_z": round(furador_rest_z, 5),
            "pitcher_height": 0.1455,
            "pitcher_spout_local": Vector((0.0595, 0.0, 0.1445)),
            "pitcher_liquid_z_min": 0.0045,
            "pitcher_liquid_z_max": 0.1185,
            "cup_height": 0.0665,
            "cup_liquid_z_min": 0.0040,
            "cup_liquid_z_max": 0.0560,
            "jar_height": 0.1675,
            "jar_mouth_z": 0.1675,
            "jar_liquid_z_min": 0.0082,
            "jar_liquid_z_max": 0.1502,
            "lid_home_z": round(float(lid_min_z), 5),
            "lid_height": round(float(lid_max_z - lid_min_z), 5),
            "lid_thread_pitch_m": 0.0040,
        },
    }


# ---------------------------------------------------------------------------
# CLI MACRO TEST RENDERS (Cycles CPU, $0.00 GPU spend)
# ---------------------------------------------------------------------------
def _setup_golden_hour_test_world(scene, manifest=None):
    mf = load_manifest(manifest)
    world = bpy.data.worlds.new("V4_GoldenHour_TestWorld")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")

    # Use HDRI from manifest if present, else physically-based Nishita golden-hour coastal sky!
    hdri_path = None
    hdri_info = mf.get("hdri")
    if isinstance(hdri_info, str) and os.path.isfile(hdri_info):
        hdri_path = hdri_info
    elif isinstance(hdri_info, dict):
        candidates = []
        for sub_k in ("primary_golden_hour", "alternate_sunny_coastal"):
            if isinstance(hdri_info.get(sub_k), dict):
                candidates.append(hdri_info[sub_k])
        candidates.append(hdri_info)
        for cand in candidates:
            for k in ("exr_4k", "exr_2k", "hdr_2k", "path", "file", "exr", "hdr"):
                p = cand.get(k)
                if isinstance(p, str) and os.path.isfile(p):
                    hdri_path = p
                    break
            if hdri_path:
                break

    if hdri_path:
        tc_w = nt.nodes.new("ShaderNodeTexCoord")
        mp_w = nt.nodes.new("ShaderNodeMapping")
        mp_w.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(115.0))
        nt.links.new(tc_w.outputs["Generated"], mp_w.inputs["Vector"])
        env = nt.nodes.new("ShaderNodeTexEnvironment")
        env.image = load_image(hdri_path, "Linear")
        nt.links.new(mp_w.outputs["Vector"], env.inputs["Vector"])
        bg.inputs["Strength"].default_value = 0.85
        nt.links.new(env.outputs["Color"], bg.inputs["Color"])
    else:
        sky = nt.nodes.new("ShaderNodeTexSky")
        sky.sky_type = "NISHITA"
        sky.sun_disc = True
        sky.sun_size = math.radians(1.6)
        sky.sun_elevation = math.radians(16.0)
        sky.sun_rotation = math.radians(52.0)
        sky.air_density = 1.35
        sky.dust_density = 1.65
        sky.ozone_density = 1.15
        bg.inputs["Strength"].default_value = 0.55
        nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])

    # Warm golden-hour side/back key sun raking across trunk rings, woven stipules & translucent fronds
    sun_d = bpy.data.lights.new("Golden_Sun_Key", type="SUN")
    sun_d.energy = 4.8
    sun_d.color = (1.0, 0.85, 0.64)
    sun_d.angle = math.radians(1.8)
    sun_o = bpy.data.objects.new("Golden_Sun_Key", sun_d)
    scene.collection.objects.link(sun_o)
    sun_o.rotation_euler = Euler((math.radians(66.0), math.radians(-16.0), math.radians(-48.0)), "XYZ")

    # Soft sky bounce fill from camera-left-front so deep crevices retain organic texture without crushing black
    fill_d = bpy.data.lights.new("Sky_Bounce_Fill", type="AREA")
    fill_d.shape = "RECTANGLE"
    fill_d.size = 1.6
    fill_d.size_y = 1.8
    fill_d.energy = 26.0
    fill_d.color = (0.88, 0.94, 1.0)
    fill_o = bpy.data.objects.new("Sky_Bounce_Fill", fill_d)
    scene.collection.objects.link(fill_o)
    fill_o.location = (-0.90, -1.05, 0.35)
    fill_o.rotation_euler = (Vector((-0.25, 0.12, 0.48)) - fill_o.location).to_track_quat("-Z", "Y").to_euler()


def run_palm_macro_test_render(out_path, samples=32, res_x=720, res_y=900):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.02
    scene.cycles.sample_clamp_direct = 10.0
    scene.cycles.sample_clamp_indirect = 3.5
    scene.cycles.max_bounces = 6
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 3
    scene.cycles.transparent_max_bounces = 8
    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    scene.render.resolution_percentage = 100
    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        scene.view_settings.view_transform = "Filmic"
    scene.view_settings.exposure = 0.10

    _setup_golden_hour_test_world(scene)

    palm_col = bpy.data.collections.new("Hero_Palm_Col")
    scene.collection.children.link(palm_col)
    palm_info = build_hero_coconut_palm(palm_col)

    # Add 2 distant coastal background palms behind to verify build_background_palm_tree() & natural bokeh!
    bg_col = bpy.data.collections.new("BG_Palms_Col")
    scene.collection.children.link(bg_col)
    build_background_palm_tree(bg_col, "BG_Palm_Test_1", (1.8, 5.2, -1.6), height=5.8, lean_deg=16.0, yaw_deg=110.0, seed=3)
    build_background_palm_tree(bg_col, "BG_Palm_Test_2", (-2.2, 6.4, -1.7), height=6.2, lean_deg=13.0, yaw_deg=45.0, seed=7)

    # Dramatic close-up macro camera showcasing: ringed trunk + layered petiole boots + woven stipule matting +
    # boat spathe + gnarled woody spadix + branching knotty rachillae + 3 hanging Miami green coconuts + overhead fronds!
    cam_d = bpy.data.cameras.new("Palm_Macro_Cam")
    cam_d.lens = 58.0
    cam_d.sensor_width = 36.0
    cam_d.dof.use_dof = True
    cam_d.dof.focus_distance = 1.05
    cam_d.dof.aperture_fstop = 4.5
    cam_o = bpy.data.objects.new("Palm_Macro_Cam", cam_d)
    scene.collection.objects.link(cam_o)
    cam_o.location = (0.04, -0.92, 0.42)
    target = Vector((-0.26, 0.12, 0.52))
    cam_o.rotation_euler = (target - cam_o.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam_o

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)

    print(
        f"[v4_botanical] Rendered palm macro: {out_path} | "
        f"fronds={len(palm_info['fronds'])}, hanging_coconuts={len(palm_info['hanging_coconuts'])}, "
        f"hero_anchor={tuple(round(c, 4) for c in palm_info['hanging_coconuts'][0]['stalk_anchor'])}"
    )


def run_props_macro_test_render(out_path, samples=24, res_x=800, res_y=520):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 8
    scene.cycles.transmission_bounces = 8
    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    _setup_golden_hour_test_world(scene)

    # Simple warm tabletop plane at z=0 to verify flush contact!
    bm_pl = bmesh.new()
    bmesh.ops.create_grid(bm_pl, x_segments=2, y_segments=2, size=0.8)
    wood_m = bpy.data.materials.new("Test_Table")
    wood_m.use_nodes = True
    wood_m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.24, 0.17, 0.11, 1.0)
    wood_m.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.72
    _new_mesh_obj("Test_Table", bm_pl, scene.collection, mat=wood_m)

    props_col = bpy.data.collections.new("Hero_Props_Col")
    scene.collection.children.link(props_col)
    info = build_v4_hero_props(props_col)
    # Place lid flat on table to the right of jar to verify z=0 pivot flush!
    info["ball_lid_rig"].location = Vector((0.275, -0.06, 0.0))
    # Place flower cap off to left of hero coconut so pruned white pith + bore cavity are visible!
    info["flower_cap_rig"].location = Vector((-0.285, -0.075, 0.0085))
    info["flower_cap_rig"].rotation_euler = Euler((math.radians(74), math.radians(-18), math.radians(45)), "XYZ")

    cam_d = bpy.data.cameras.new("Props_Cam")
    cam_d.lens = 52.0
    cam_o = bpy.data.objects.new("Props_Cam", cam_d)
    scene.collection.objects.link(cam_o)
    cam_o.location = (0.02, -0.72, 0.24)
    cam_o.rotation_euler = (Vector((0.01, -0.02, 0.07)) - cam_o.location).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam_o

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)
    print("[v4_botanical] Hero props metrics:", {k: (tuple(round(c, 4) for c in v) if isinstance(v, Vector) else v) for k, v in info["metrics"].items()})


def _parse_cli_args():
    argv = sys.argv
    if "--" not in argv:
        return []
    return argv[argv.index("--") + 1:]


if __name__ == "__main__":
    args = _parse_cli_args()
    if "--test-render" in args:
        idx = args.index("--test-render")
        out_png = args[idx + 1] if idx + 1 < len(args) else os.path.join(STUDIO_DIR, "previews", "v4_palm_macro.png")
        samples = 32
        if "--samples" in args:
            s_i = args.index("--samples")
            samples = int(args[s_i + 1])
        run_palm_macro_test_render(out_png, samples=samples)
    elif "--test-props" in args:
        idx = args.index("--test-props")
        out_png = args[idx + 1] if idx + 1 < len(args) else os.path.join(STUDIO_DIR, "previews", "v4_props_macro.png")
        run_props_macro_test_render(out_png)
    else:
        run_palm_macro_test_render(os.path.join(STUDIO_DIR, "previews", "v4_palm_macro.png"), samples=32)
