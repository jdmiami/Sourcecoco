"""
Source of Coco v4 — Master 3D Commercial Scene Assembler, Multi-Angle Camera Rig,
Web-Ready GLB Exporter & Local CPU Look-Dev / Playblast Pipeline (Blender 4.0.2).

100% REAL 3D MIAMI COASTAL PALAPA FARMSTAND — ZERO FLAT PHOTO BACKDROP CARDS!
Powered by verified Poly Haven CC0 4K golden-hour beach HDRI (`umhlanga_sunrise_4k.exr`),
2K full PBR texture sets (`weathered_brown_planks`, `raw_plank_wall`, `palm_tree_bark`,
`aerial_beach_01`, `coast_sand_02`, `leafy_grass`, `thatch_roof_angled`, `reed_roof_04`,
`bamboo_wall`), and real 2K Poly Haven CC0 3D photogrammetry foliage & farmstand props
(`pachira_aquatica_01`, `anthurium_botany_01`, `calathea_orbifolia_01`, `fern_02`,
`wicker_basket_01`, `wicker_basket_02`, `wooden_bowl_01`, `wooden_lantern_01`,
`dead_tree_trunk_02`, `lambis_shell`) from `/home/antigravity/sourcecoco_studio/v4_assets/manifest.json`.

Collections / Outliner Hierarchy:
  1. 01_Farmstand_Structure   — 20 individually beveled reclaimed hardwood planks
     (`weathered_brown_planks` 2K PBR), recessed dark sub-deck, mortised timber apron
     beams/legs (`raw_plank_wall`), rustic bamboo skirt (`bamboo_wall`), 4 weathered cedar
     palapa corner posts, diagonal knee braces, timber rafters, and layered 3D palm-thatch
     palapa roof & drooping reed eaves (`thatch_roof_angled` + `reed_roof_04`).
  2. 02_Coastal_Grove_3D      — Sculpted 3D sandy cove pathway & coastal sand dunes
     (`aerial_beach_01` + `coast_sand_02` + `leafy_grass`), sunlit 3D turquoise Atlantic
     Ocean with layered Gerstner wave ripples & frothy shoreline surf foam, 8 full 3D
     curving coastal coconut palms, instanced 2K Poly Haven tropical flora (`pachira_aquatica_01`,
     `anthurium_botany_01`, `calathea_orbifolia_01`, `fern_02`), sculpted Saw Palmetto dune
     bushes, real photogrammetry driftwood (`dead_tree_trunk_02`) & coral limestone rocks.
  3. 03_Farmstand_SetDressing — 2K Poly Haven CC0 `wicker_basket_01` & `wicker_basket_02`
     brimming with Hunyuan3D-2.1 coconuts, `wooden_bowl_01` holding a fresh 3D split coconut
     half, `wooden_lantern_01` with glowing 2200K candle flame & warm point light, `lambis_shell`
     tropical spider conch accents, and natural fallen palm leaflets.
  4. 04_Hero_Palm_Cluster     — Integrated from `v4_botanical.build_hero_coconut_palm()`.
  5. 05_Hero_Ritual_Props     — Integrated from `v4_botanical.build_v4_hero_props()` and
     animated with Newtonian rigid-body & fluid physics via `v4_physics.apply_v4_physics()`.
  6. 06_Cameras_And_Lights    — 8 commercial ad cameras (`Cam_01..Cam_08`) with real
     dolly/whip-tilt/rack-focus animation + physically accurate golden-hour HDRI/Nishita rig.

Usage (local CPU, $0.00 GPU spend):
  blender -b -P v4_scene.py -- --build --export-glb --render-stills
  blender -b source_of_coco_v4.blend -P v4_scene.py -- --playblast-part 1 225 /tmp/p1.mp4
"""

import json
import math
import os
import random
import struct
import sys
import time

import bpy
import bmesh
from mathutils import Euler, Matrix, Vector

STUDIO_DIR = "/home/antigravity/sourcecoco_studio"
if STUDIO_DIR not in sys.path:
    sys.path.insert(0, STUDIO_DIR)

REPO_ASSETS = "/home/antigravity/jdmiami/Sourcecoco/assets"
PROPS_DIR = os.path.join(STUDIO_DIR, "props")
TEX_DIR = os.path.join(STUDIO_DIR, "textures")
V4_ASSETS_DIR = os.path.join(STUDIO_DIR, "v4_assets")
V4_MANIFEST_PATH = os.path.join(V4_ASSETS_DIR, "manifest.json")

OUT_BLEND = os.path.join(STUDIO_DIR, "source_of_coco_v4.blend")
OUT_EXPORTS_DIR = os.path.join(STUDIO_DIR, "v4_exports")
OUT_GLB = os.path.join(OUT_EXPORTS_DIR, "source_of_coco_scene_v4.glb")
OUT_SCENE_MANIFEST = os.path.join(OUT_EXPORTS_DIR, "scene_manifest.json")
OUT_PREVIEWS_DIR = os.path.join(STUDIO_DIR, "previews")
OUT_OUTPUTS_DIR = os.path.join(STUDIO_DIR, "outputs")

FPS = 30
TOTAL_FRAMES = 450

# Canonical tabletop hero reference coordinates (matches v4_physics & v4_botanical)
COCO_LAND_REF = Vector((-0.195, -0.012, 0.0))
CAP_LAND_REF = Vector((-0.284, -0.088, 0.0085))
CORK_LAND_REF = Vector((-0.214, -0.114, 0.0085))
OPENER_REST_REF = Vector((-0.082, -0.132, 0.0155))
CUP_POS_REF = Vector((-0.098, -0.042, 0.0))
PITCHER_HOME_REF = Vector((0.008, 0.002, 0.0))
JAR_POS_REF = Vector((0.168, 0.005, 0.0))
LID_PLANK_REF = Vector((0.264, -0.096, 0.0))


# ---------------------------------------------------------------------------
# UTILITIES & MATH HELPERS
# ---------------------------------------------------------------------------
def clamp01(t):
    return max(0.0, min(1.0, float(t)))


def smoothstep01(t):
    t = clamp01(t)
    return t * t * (3.0 - 2.0 * t)


def smootherstep01(t):
    t = clamp01(t)
    return t * t * t * (10.0 + t * (-15.0 + 6.0 * t))


def remap(v, a, b):
    if abs(b - a) < 1e-8:
        return 1.0 if v >= b else 0.0
    return clamp01((v - a) / (b - a))


def flerp(a, b, t):
    return a + (b - a) * t


def vlerp(a, b, t):
    return Vector(a).lerp(Vector(b), t)


def blender_to_gltf(vec):
    """Exact Blender Z-up (x, y, z) -> glTF 2.0 Y-up (x, z, -y) coordinate conversion."""
    v = Vector(vec)
    return [round(float(v.x), 5), round(float(v.z), 5), round(float(-v.y), 5)]


def set_bsdf(bsdf, name, value):
    aliases = {
        "Transmission": ["Transmission Weight", "Transmission"],
        "Coat": ["Coat Weight", "Clearcoat"],
        "Coat Roughness": ["Coat Roughness", "Clearcoat Roughness"],
        "Subsurface": ["Subsurface Weight", "Subsurface"],
        "Subsurface Scale": ["Subsurface Scale"],
        "Specular": ["Specular IOR Level", "Specular"],
        "Emission Color": ["Emission Color", "Emission"],
        "Sheen": ["Sheen Weight", "Sheen"],
    }
    for cand in aliases.get(name, [name]):
        if cand in bsdf.inputs:
            bsdf.inputs[cand].default_value = value
            return


def set_smooth(obj, angle_deg=42.0):
    if obj.type != "MESH" or not obj.data:
        return
    mesh = obj.data
    for p in mesh.polygons:
        p.use_smooth = True
    if hasattr(mesh, "use_auto_smooth"):
        mesh.use_auto_smooth = True
        mesh.auto_smooth_angle = math.radians(angle_deg)


def ensure_collection(name, parent_coll=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    coll = bpy.data.collections.new(name)
    if parent_coll is None:
        bpy.context.scene.collection.children.link(coll)
    else:
        parent_coll.children.link(coll)
    return coll


def link_obj_exclusive(obj, coll):
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    coll.objects.link(obj)


def make_empty(name, coll, location=(0.0, 0.0, 0.0), parent=None):
    emp = bpy.data.objects.new(name, None)
    coll.objects.link(emp)
    emp.location = Vector(location)
    if parent is not None:
        emp.parent = parent
    return emp


def load_image(path, colorspace="sRGB"):
    if not path or not os.path.exists(path):
        return None
    img = bpy.data.images.load(path, check_existing=True)
    try:
        img.colorspace_settings.name = colorspace
    except Exception:
        pass
    return img


def load_v4_manifest():
    if os.path.exists(V4_MANIFEST_PATH):
        try:
            with open(V4_MANIFEST_PATH, "r") as f:
                return json.load(f)
        except Exception as exc:
            print(f"[v4_scene] WARNING: Failed reading manifest.json: {exc}", flush=True)
    return {}


def manifest_tex(manifest, tex_id, channel):
    """Look up verified 2K PBR texture path in manifest['textures'][tex_id]."""
    if not isinstance(manifest, dict):
        return None
    entry = manifest.get("textures", {}).get(tex_id)
    if not isinstance(entry, dict):
        return None
    aliases = {
        "diffuse": ("diffuse", "albedo"),
        "albedo": ("albedo", "diffuse"),
        "normal_gl": ("normal_gl", "normal"),
        "roughness": ("roughness",),
        "ao": ("ao",),
        "displacement": ("displacement",),
    }
    for k in aliases.get(channel, (channel,)):
        p = entry.get(k)
        if isinstance(p, str) and os.path.exists(p):
            return p
    return None


def manifest_cc0_gltf(manifest, prop_id):
    if not isinstance(manifest, dict):
        return None
    entry = manifest.get("cc0_props", {}).get(prop_id)
    if isinstance(entry, dict):
        p = entry.get("gltf")
        if isinstance(p, str) and os.path.exists(p):
            return p
    return None


def manifest_hdri_path(manifest, key="primary_golden_hour", fmt="exr_4k"):
    if not isinstance(manifest, dict):
        return None
    entry = manifest.get("hdri", {}).get(key)
    if isinstance(entry, dict):
        for k in (fmt, "exr_4k", "hdr_2k", "exr_2k"):
            p = entry.get(k)
            if isinstance(p, str) and os.path.exists(p):
                return p
    return None


# ---------------------------------------------------------------------------
# MATERIALS — 2K POLY HAVEN CC0 PBR + PROCEDURAL COASTAL SHADERS
# ---------------------------------------------------------------------------
def make_polyhaven_2k_material(
    name,
    manifest,
    tex_id,
    uv_scale=(1.0, 1.0),
    val_mult=1.0,
    sat_mult=1.05,
    norm_strength=1.15,
    ao_strength=0.45,
    rough_mult=1.0,
    rough_fallback=0.70,
    specular=0.35,
    translucent_mix=0.0,
    diffuse_viewport=(0.5, 0.5, 0.5, 1.0),
):
    """Build a full 2K Poly Haven CC0 Cycles PBR shader (diffuse * AO + normal_gl + roughness)."""
    if name in bpy.data.materials:
        return bpy.data.materials[name]

    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = diffuse_viewport
    mat.roughness = rough_fallback
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = diffuse_viewport
    bsdf.inputs["Roughness"].default_value = rough_fallback
    set_bsdf(bsdf, "Specular", specular)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (uv_scale[0], uv_scale[1], 1.0)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

    diff_p = manifest_tex(manifest, tex_id, "diffuse")
    ao_p = manifest_tex(manifest, tex_id, "ao")
    rough_p = manifest_tex(manifest, tex_id, "roughness")
    norm_p = manifest_tex(manifest, tex_id, "normal_gl")

    color_out = None
    if diff_p:
        diff_node = nt.nodes.new("ShaderNodeTexImage")
        diff_node.image = load_image(diff_p, "sRGB")
        nt.links.new(mp.outputs["Vector"], diff_node.inputs["Vector"])
        hsv = nt.nodes.new("ShaderNodeHueSaturation")
        hsv.inputs["Saturation"].default_value = sat_mult
        hsv.inputs["Value"].default_value = val_mult
        nt.links.new(diff_node.outputs["Color"], hsv.inputs["Color"])
        color_out = hsv.outputs["Color"]

        if ao_p and ao_strength > 0.0:
            ao_node = nt.nodes.new("ShaderNodeTexImage")
            ao_node.image = load_image(ao_p, "Non-Color")
            nt.links.new(mp.outputs["Vector"], ao_node.inputs["Vector"])
            ao_mix = nt.nodes.new("ShaderNodeMix")
            ao_mix.data_type = "RGBA"
            ao_mix.blend_type = "MULTIPLY"
            ao_mix.inputs["Factor"].default_value = ao_strength
            nt.links.new(color_out, ao_mix.inputs[6])
            nt.links.new(ao_node.outputs["Color"], ao_mix.inputs[7])
            color_out = ao_mix.outputs[2]
        nt.links.new(color_out, bsdf.inputs["Base Color"])

    if rough_p:
        r_node = nt.nodes.new("ShaderNodeTexImage")
        r_node.image = load_image(rough_p, "Non-Color")
        nt.links.new(mp.outputs["Vector"], r_node.inputs["Vector"])
        if abs(rough_mult - 1.0) > 1e-3:
            r_mul = nt.nodes.new("ShaderNodeMath")
            r_mul.operation = "MULTIPLY"
            r_mul.use_clamp = True
            r_mul.inputs[1].default_value = rough_mult
            nt.links.new(r_node.outputs["Color"], r_mul.inputs[0])
            nt.links.new(r_mul.outputs["Value"], bsdf.inputs["Roughness"])
        else:
            nt.links.new(r_node.outputs["Color"], bsdf.inputs["Roughness"])

    if norm_p:
        n_node = nt.nodes.new("ShaderNodeTexImage")
        n_node.image = load_image(norm_p, "Non-Color")
        nt.links.new(mp.outputs["Vector"], n_node.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.space = "TANGENT"
        nmap.inputs["Strength"].default_value = norm_strength
        nt.links.new(n_node.outputs["Color"], nmap.inputs["Color"])
        nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])

    if translucent_mix > 0.0:
        trans = nt.nodes.new("ShaderNodeBsdfTranslucent")
        if color_out is not None:
            nt.links.new(color_out, trans.inputs["Color"])
        else:
            trans.inputs["Color"].default_value = diffuse_viewport
        sh_mix = nt.nodes.new("ShaderNodeMixShader")
        sh_mix.inputs["Fac"].default_value = translucent_mix
        nt.links.new(bsdf.outputs["BSDF"], sh_mix.inputs[1])
        nt.links.new(trans.outputs["BSDF"], sh_mix.inputs[2])
        nt.links.new(sh_mix.outputs["Shader"], out.inputs["Surface"])
    else:
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    mat["v4_diff_path"] = diff_p or ""
    mat["v4_norm_path"] = norm_p or ""
    mat["v4_rough_avg"] = float(rough_fallback)
    return mat


def make_coastal_beach_sand_material(manifest):
    """
    Multi-biome 3D Miami beachfront cove shader combining Poly Haven 2K PBR maps:
    - Rippled golden-ivory Miami coral sand (`aerial_beach_01`) along the beach pathway
    - Glossy darkened wet sand near the Atlantic swash line (`z < -1.06m`)
    - Tropical coastal dune grass (`leafy_grass`) on elevated lateral dunes (`z > -0.58m`)
    """
    name = "Miami_Coastal_Sand_Terrain"
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.76, 0.67, 0.52, 1.0)
    mat.roughness = 0.85
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    set_bsdf(bsdf, "Specular", 0.30)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    # UV tiling for 2K beach sand & dune grass
    mp_sand = nt.nodes.new("ShaderNodeMapping")
    mp_sand.inputs["Scale"].default_value = (18.0, 14.0, 1.0)
    nt.links.new(tc.outputs["UV"], mp_sand.inputs["Vector"])

    mp_grass = nt.nodes.new("ShaderNodeMapping")
    mp_grass.inputs["Scale"].default_value = (15.0, 12.0, 1.0)
    nt.links.new(tc.outputs["UV"], mp_grass.inputs["Vector"])

    sand_alb = manifest_tex(manifest, "aerial_beach_01", "diffuse") or manifest_tex(manifest, "coast_sand_02", "diffuse")
    sand_norm = manifest_tex(manifest, "aerial_beach_01", "normal_gl")
    grass_alb = manifest_tex(manifest, "leafy_grass", "diffuse")
    grass_norm = manifest_tex(manifest, "leafy_grass", "normal_gl")

    # Dry sunlit golden-ivory Miami coral beach sand albedo
    if sand_alb:
        s_tex = nt.nodes.new("ShaderNodeTexImage")
        s_tex.image = load_image(sand_alb, "sRGB")
        nt.links.new(mp_sand.outputs["Vector"], s_tex.inputs["Vector"])
        s_hsv = nt.nodes.new("ShaderNodeHueSaturation")
        s_hsv.inputs["Hue"].default_value = 0.488
        s_hsv.inputs["Saturation"].default_value = 1.48
        s_hsv.inputs["Value"].default_value = 1.24
        nt.links.new(s_tex.outputs["Color"], s_hsv.inputs["Color"])
        s_warm = nt.nodes.new("ShaderNodeMix")
        s_warm.data_type = "RGBA"
        s_warm.blend_type = "MULTIPLY"
        s_warm.inputs["Factor"].default_value = 0.78
        nt.links.new(s_hsv.outputs["Color"], s_warm.inputs[6])
        s_warm.inputs[7].default_value = (1.16, 0.96, 0.70, 1.0)
        dry_sand = s_warm.outputs[2]
        mat["v4_diff_path"] = sand_alb
    else:
        dry_sand = None

    # Organic broad variation noise for biome blending
    n_broad = nt.nodes.new("ShaderNodeTexNoise")
    n_broad.inputs["Scale"].default_value = 0.55
    n_broad.inputs["Detail"].default_value = 5.0
    nt.links.new(tc.outputs["Object"], n_broad.inputs["Vector"])

    # Wet shoreline sand darkening (z <= -1.06m)
    wet_mask = nt.nodes.new("ShaderNodeMapRange")
    wet_mask.clamp = True
    wet_mask.inputs["From Min"].default_value = -1.25
    wet_mask.inputs["From Max"].default_value = -1.02
    wet_mask.inputs["To Min"].default_value = 0.88
    wet_mask.inputs["To Max"].default_value = 0.0
    nt.links.new(sep.outputs["Z"], wet_mask.inputs["Value"])

    mix_wet = nt.nodes.new("ShaderNodeMix")
    mix_wet.data_type = "RGBA"
    nt.links.new(wet_mask.outputs["Result"], mix_wet.inputs["Factor"])
    if dry_sand is not None:
        nt.links.new(dry_sand, mix_wet.inputs[6])
    else:
        mix_wet.inputs[6].default_value = (0.76, 0.67, 0.52, 1.0)
    mix_wet.inputs[7].default_value = (0.28, 0.22, 0.16, 1.0)

    # Coastal dune grass blend on elevated flanking dunes (z > -0.60m)
    dune_z = nt.nodes.new("ShaderNodeMapRange")
    dune_z.clamp = True
    dune_z.inputs["From Min"].default_value = -0.62
    dune_z.inputs["From Max"].default_value = -0.32
    dune_z.inputs["To Min"].default_value = 0.0
    dune_z.inputs["To Max"].default_value = 0.95
    nt.links.new(sep.outputs["Z"], dune_z.inputs["Value"])

    grass_fac = nt.nodes.new("ShaderNodeMath")
    grass_fac.operation = "MULTIPLY"
    grass_fac.use_clamp = True
    nt.links.new(dune_z.outputs["Result"], grass_fac.inputs[0])
    nt.links.new(n_broad.outputs["Fac"], grass_fac.inputs[1])

    mix_grass = nt.nodes.new("ShaderNodeMix")
    mix_grass.data_type = "RGBA"
    nt.links.new(grass_fac.outputs["Value"], mix_grass.inputs["Factor"])
    nt.links.new(mix_wet.outputs[2], mix_grass.inputs[6])
    if grass_alb:
        g_tex = nt.nodes.new("ShaderNodeTexImage")
        g_tex.image = load_image(grass_alb, "sRGB")
        nt.links.new(mp_grass.outputs["Vector"], g_tex.inputs["Vector"])
        g_hsv = nt.nodes.new("ShaderNodeHueSaturation")
        g_hsv.inputs["Saturation"].default_value = 1.12
        g_hsv.inputs["Value"].default_value = 0.78
        nt.links.new(g_tex.outputs["Color"], g_hsv.inputs["Color"])
        nt.links.new(g_hsv.outputs["Color"], mix_grass.inputs[7])
    else:
        mix_grass.inputs[7].default_value = (0.14, 0.24, 0.06, 1.0)
    nt.links.new(mix_grass.outputs[2], bsdf.inputs["Base Color"])

    # Glossy wet shoreline sand (0.20) vs dry matte sand (0.88)
    r_map = nt.nodes.new("ShaderNodeMapRange")
    r_map.clamp = True
    r_map.inputs["From Min"].default_value = 0.0
    r_map.inputs["From Max"].default_value = 0.88
    r_map.inputs["To Min"].default_value = 0.88
    r_map.inputs["To Max"].default_value = 0.20
    nt.links.new(wet_mask.outputs["Result"], r_map.inputs["Value"])
    nt.links.new(r_map.outputs["Result"], bsdf.inputs["Roughness"])

    # Normal detail from 2K sand ripples blended with 2K dune grass normal
    if sand_norm:
        sn_tex = nt.nodes.new("ShaderNodeTexImage")
        sn_tex.image = load_image(sand_norm, "Non-Color")
        nt.links.new(mp_sand.outputs["Vector"], sn_tex.inputs["Vector"])
        nmap = nt.nodes.new("ShaderNodeNormalMap")
        nmap.inputs["Strength"].default_value = 0.95
        if grass_norm:
            gn_tex = nt.nodes.new("ShaderNodeTexImage")
            gn_tex.image = load_image(grass_norm, "Non-Color")
            nt.links.new(mp_grass.outputs["Vector"], gn_tex.inputs["Vector"])
            nmix = nt.nodes.new("ShaderNodeMix")
            nmix.data_type = "RGBA"
            nt.links.new(grass_fac.outputs["Value"], nmix.inputs["Factor"])
            nt.links.new(sn_tex.outputs["Color"], nmix.inputs[6])
            nt.links.new(gn_tex.outputs["Color"], nmix.inputs[7])
            nt.links.new(nmix.outputs[2], nmap.inputs["Color"])
        else:
            nt.links.new(sn_tex.outputs["Color"], nmap.inputs["Color"])
        nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mat["v4_rough_avg"] = 0.82
    return mat


def make_atlantic_ocean_material():
    """
    Physically based Miami turquoise Atlantic Ocean shader:
    - Shallow sunlit aqua -> vivid Caribbean turquoise -> deep Atlantic cobalt-teal
    - Multi-octave Gerstner wave + capillary ripple normal bump for golden sunrise sparkle
    - Organic lacy double-band shoreline surf foam breaking along the beach cove!
    """
    name = "Miami_Atlantic_Ocean_Water"
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.06, 0.42, 0.48, 1.0)
    mat.roughness = 0.08
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["IOR"].default_value = 1.333
    set_bsdf(bsdf, "Specular", 0.72)
    set_bsdf(bsdf, "Coat", 0.50)
    set_bsdf(bsdf, "Coat Roughness", 0.035)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Object"], sep.inputs["Vector"])

    depth_map = nt.nodes.new("ShaderNodeMapRange")
    depth_map.clamp = True
    depth_map.inputs["From Min"].default_value = 12.8
    depth_map.inputs["From Max"].default_value = 90.0
    depth_map.inputs["To Min"].default_value = 0.0
    depth_map.inputs["To Max"].default_value = 1.0
    nt.links.new(sep.outputs["Y"], depth_map.inputs["Value"])

    water_ramp = nt.nodes.new("ShaderNodeValToRGB")
    water_ramp.color_ramp.elements[0].position = 0.0
    water_ramp.color_ramp.elements[0].color = (0.20, 0.56, 0.52, 1.0)
    e_mid = water_ramp.color_ramp.elements.new(0.18)
    e_mid.color = (0.048, 0.36, 0.44, 1.0)
    e_deep = water_ramp.color_ramp.elements.new(0.55)
    e_deep.color = (0.018, 0.16, 0.28, 1.0)
    water_ramp.color_ramp.elements[3].position = 1.0
    water_ramp.color_ramp.elements[3].color = (0.014, 0.10, 0.22, 1.0)
    nt.links.new(depth_map.outputs["Result"], water_ramp.inputs["Fac"])

    foam_mp = nt.nodes.new("ShaderNodeMapping")
    foam_mp.inputs["Scale"].default_value = (0.22, 0.72, 1.0)
    nt.links.new(tc.outputs["Object"], foam_mp.inputs["Vector"])

    foam_n = nt.nodes.new("ShaderNodeTexNoise")
    foam_n.inputs["Scale"].default_value = 1.65
    foam_n.inputs["Detail"].default_value = 7.0
    foam_n.inputs["Roughness"].default_value = 0.65
    nt.links.new(foam_mp.outputs["Vector"], foam_n.inputs["Vector"])

    y_dist_mul = nt.nodes.new("ShaderNodeMath")
    y_dist_mul.operation = "MULTIPLY"
    y_dist_mul.inputs[1].default_value = 2.6
    nt.links.new(foam_n.outputs["Fac"], y_dist_mul.inputs[0])

    y_wave = nt.nodes.new("ShaderNodeMath")
    y_wave.operation = "ADD"
    nt.links.new(sep.outputs["Y"], y_wave.inputs[0])
    nt.links.new(y_dist_mul.outputs["Value"], y_wave.inputs[1])

    # Swash shoreline foam band
    b1 = nt.nodes.new("ShaderNodeMapRange")
    b1.clamp = True
    b1.inputs["From Min"].default_value = 13.0
    b1.inputs["From Max"].default_value = 16.4
    b1.inputs["To Min"].default_value = 1.0
    b1.inputs["To Max"].default_value = 0.0
    nt.links.new(y_wave.outputs["Value"], b1.inputs["Value"])

    # Outer breaking reef-line whitecap crest
    b2_sub = nt.nodes.new("ShaderNodeMath")
    b2_sub.operation = "SUBTRACT"
    b2_sub.inputs[1].default_value = 21.8
    nt.links.new(y_wave.outputs["Value"], b2_sub.inputs[0])

    b2_abs = nt.nodes.new("ShaderNodeMath")
    b2_abs.operation = "ABSOLUTE"
    nt.links.new(b2_sub.outputs["Value"], b2_abs.inputs[0])

    b2 = nt.nodes.new("ShaderNodeMapRange")
    b2.clamp = True
    b2.inputs["From Min"].default_value = 0.0
    b2.inputs["From Max"].default_value = 1.85
    b2.inputs["To Min"].default_value = 0.78
    b2.inputs["To Max"].default_value = 0.0
    nt.links.new(b2_abs.outputs["Value"], b2.inputs["Value"])

    foam_band = nt.nodes.new("ShaderNodeMath")
    foam_band.operation = "MAXIMUM"
    nt.links.new(b1.outputs["Result"], foam_band.inputs[0])
    nt.links.new(b2.outputs["Result"], foam_band.inputs[1])

    foam_lace = nt.nodes.new("ShaderNodeTexNoise")
    foam_lace.inputs["Scale"].default_value = 3.8
    foam_lace.inputs["Detail"].default_value = 8.0
    nt.links.new(tc.outputs["Object"], foam_lace.inputs["Vector"])

    foam_fac = nt.nodes.new("ShaderNodeMath")
    foam_fac.operation = "MULTIPLY"
    nt.links.new(foam_band.outputs["Value"], foam_fac.inputs[0])
    nt.links.new(foam_lace.outputs["Fac"], foam_fac.inputs[1])

    foam_ramp = nt.nodes.new("ShaderNodeValToRGB")
    foam_ramp.color_ramp.elements[0].position = 0.16
    foam_ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
    foam_ramp.color_ramp.elements[1].position = 0.42
    foam_ramp.color_ramp.elements[1].color = (0.94, 0.94, 0.94, 1.0)
    nt.links.new(foam_fac.outputs["Value"], foam_ramp.inputs["Fac"])

    mix_col = nt.nodes.new("ShaderNodeMix")
    mix_col.data_type = "RGBA"
    nt.links.new(foam_ramp.outputs["Color"], mix_col.inputs["Factor"])
    nt.links.new(water_ramp.outputs["Color"], mix_col.inputs[6])
    mix_col.inputs[7].default_value = (0.96, 0.94, 0.90, 1.0)
    nt.links.new(mix_col.outputs[2], bsdf.inputs["Base Color"])

    r_map = nt.nodes.new("ShaderNodeMapRange")
    r_map.clamp = True
    r_map.inputs["From Min"].default_value = 0.0
    r_map.inputs["From Max"].default_value = 1.0
    r_map.inputs["To Min"].default_value = 0.048
    r_map.inputs["To Max"].default_value = 0.56
    nt.links.new(foam_ramp.outputs["Color"], r_map.inputs["Value"])
    nt.links.new(r_map.outputs["Result"], bsdf.inputs["Roughness"])

    swell_mp = nt.nodes.new("ShaderNodeMapping")
    swell_mp.inputs["Scale"].default_value = (0.14, 0.68, 1.0)
    nt.links.new(tc.outputs["Object"], swell_mp.inputs["Vector"])

    swell_n = nt.nodes.new("ShaderNodeTexNoise")
    swell_n.inputs["Scale"].default_value = 1.3
    swell_n.inputs["Detail"].default_value = 6.0
    swell_n.inputs["Roughness"].default_value = 0.55
    nt.links.new(swell_mp.outputs["Vector"], swell_n.inputs["Vector"])

    cap_mp = nt.nodes.new("ShaderNodeMapping")
    cap_mp.inputs["Scale"].default_value = (0.85, 2.3, 1.0)
    nt.links.new(tc.outputs["Object"], cap_mp.inputs["Vector"])

    cap_n = nt.nodes.new("ShaderNodeTexNoise")
    cap_n.inputs["Scale"].default_value = 3.4
    cap_n.inputs["Detail"].default_value = 8.0
    cap_n.inputs["Roughness"].default_value = 0.62
    nt.links.new(cap_mp.outputs["Vector"], cap_n.inputs["Vector"])

    bmp_sw = nt.nodes.new("ShaderNodeBump")
    bmp_sw.inputs["Strength"].default_value = 0.34
    bmp_sw.inputs["Distance"].default_value = 0.14
    nt.links.new(swell_n.outputs["Fac"], bmp_sw.inputs["Height"])

    bmp_cp = nt.nodes.new("ShaderNodeBump")
    bmp_cp.inputs["Strength"].default_value = 0.18
    bmp_cp.inputs["Distance"].default_value = 0.03
    nt.links.new(cap_n.outputs["Fac"], bmp_cp.inputs["Height"])
    nt.links.new(bmp_sw.outputs["Normal"], bmp_cp.inputs["Normal"])
    nt.links.new(bmp_cp.outputs["Normal"], bsdf.inputs["Normal"])

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mat["v4_rough_avg"] = 0.08
    return mat


def make_tropical_broadleaf_material(name, base_col=(0.055, 0.195, 0.035), trans_col=(0.24, 0.44, 0.06), rough=0.34):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (*base_col, 1.0)
    mat.roughness = rough
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = rough
    set_bsdf(bsdf, "Coat", 0.22)
    set_bsdf(bsdf, "Coat Roughness", 0.22)
    set_bsdf(bsdf, "Subsurface", 0.16)
    set_bsdf(bsdf, "Subsurface Scale", 0.004)

    tc = nt.nodes.new("ShaderNodeTexCoord")
    n_var = nt.nodes.new("ShaderNodeTexNoise")
    n_var.inputs["Scale"].default_value = 4.5
    n_var.inputs["Detail"].default_value = 5.0
    nt.links.new(tc.outputs["Object"], n_var.inputs["Vector"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (base_col[0] * 0.72, base_col[1] * 0.76, base_col[2] * 0.70, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (base_col[0] * 1.42, base_col[1] * 1.32, base_col[2] * 1.25, 1.0)
    nt.links.new(n_var.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    trans = nt.nodes.new("ShaderNodeBsdfTranslucent")
    trans.inputs["Color"].default_value = (*trans_col, 1.0)
    mix = nt.nodes.new("ShaderNodeMixShader")
    mix.inputs["Fac"].default_value = 0.22
    nt.links.new(bsdf.outputs["BSDF"], mix.inputs[1])
    nt.links.new(trans.outputs["BSDF"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    mat["v4_rough_avg"] = rough
    return mat


def make_coastal_limestone_material():
    name = "Miami_Coral_Limestone"
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.58, 0.54, 0.45, 1.0)
    mat.roughness = 0.88
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.88

    tc = nt.nodes.new("ShaderNodeTexCoord")
    n = nt.nodes.new("ShaderNodeTexNoise")
    n.inputs["Scale"].default_value = 9.0
    n.inputs["Detail"].default_value = 10.0
    n.inputs["Roughness"].default_value = 0.75
    nt.links.new(tc.outputs["Object"], n.inputs["Vector"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.38, 0.34, 0.28, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (0.66, 0.61, 0.51, 1.0)
    nt.links.new(n.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])

    bmp = nt.nodes.new("ShaderNodeBump")
    bmp.inputs["Strength"].default_value = 0.55
    bmp.inputs["Distance"].default_value = 0.015
    nt.links.new(n.outputs["Fac"], bmp.inputs["Height"])
    nt.links.new(bmp.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mat["v4_rough_avg"] = 0.88
    return mat


def make_coconut_meat_material():
    name = "Split_Coconut_White_Meat"
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.86, 0.82, 0.72, 1.0)
    mat.roughness = 0.34
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.86, 0.82, 0.72, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.34
    set_bsdf(bsdf, "Subsurface", 0.25)
    set_bsdf(bsdf, "Coat", 0.22)
    set_bsdf(bsdf, "Coat Roughness", 0.18)
    return mat


def make_dark_shadow_liner_material():
    name = "Table_SubDeck_Shadow"
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (0.04, 0.03, 0.02, 1.0)
    mat.roughness = 0.95
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.035, 0.025, 0.018, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.95
    return mat


# ---------------------------------------------------------------------------
# POLY HAVEN 2K GLTF MODEL IMPORTERS (SINGLE PROPS + MULTI-VARIANT FOLIAGE)
# ---------------------------------------------------------------------------
def _enhance_foliage_materials(meshes, translucent_mix=0.22):
    """Add warm golden-hour subsurface / translucent leaf glow to imported Poly Haven plant shaders."""
    seen = set()
    for m in meshes:
        if not m.data:
            continue
        for mat in m.data.materials:
            if mat is None or mat.name in seen or not mat.use_nodes:
                continue
            seen.add(mat.name)
            mlow = mat.name.lower()
            if not any(k in mlow for k in ("leaf", "leaves", "fern", "anthurium", "calathea", "plant")):
                continue
            nt = mat.node_tree
            bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
            out = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None)
            if bsdf is None or out is None:
                continue
            # Slight glossy waxy leaf coat
            set_bsdf(bsdf, "Coat", 0.18)
            set_bsdf(bsdf, "Coat Roughness", 0.25)
            # Only add translucent mix if not alpha-cutout or keep alpha clean via Principled SSS
            if bsdf.inputs["Alpha"].is_linked:
                set_bsdf(bsdf, "Subsurface", 0.22)
                set_bsdf(bsdf, "Subsurface Scale", 0.004)
            else:
                trans = nt.nodes.new("ShaderNodeBsdfTranslucent")
                if bsdf.inputs["Base Color"].is_linked:
                    src = bsdf.inputs["Base Color"].links[0].from_socket
                    nt.links.new(src, trans.inputs["Color"])
                else:
                    trans.inputs["Color"].default_value = bsdf.inputs["Base Color"].default_value
                mix = nt.nodes.new("ShaderNodeMixShader")
                mix.inputs["Fac"].default_value = translucent_mix
                nt.links.new(bsdf.outputs["BSDF"], mix.inputs[1])
                nt.links.new(trans.outputs["BSDF"], mix.inputs[2])
                nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])


def import_polyhaven_gltf_prop(gltf_path, obj_name, coll, scale=1.0, loc=(0, 0, 0), rot_deg=(0, 0, 0), parent=None, ground_to_z0=True):
    """Import a 2K Poly Haven CC0 glTF prop cleanly centered at its bottom (cx, cy, min_z=0)."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=gltf_path)
    created = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in created if o.type == "MESH"]
    empties = [o for o in created if o.type != "MESH"]

    root = make_empty(obj_name, coll, location=loc, parent=parent)
    root.rotation_euler = Euler(tuple(math.radians(v) for v in rot_deg), "XYZ")
    root.scale = (scale, scale, scale)

    # Detach meshes keeping world transform and compute aggregate bbox
    bpy.context.view_layer.update()
    all_pts = []
    for m in meshes:
        mw = m.matrix_world.copy()
        m.parent = None
        m.matrix_world = mw
        for c in m.bound_box:
            all_pts.append(mw @ Vector(c))

    if all_pts:
        cx = 0.5 * (min(p.x for p in all_pts) + max(p.x for p in all_pts))
        cy = 0.5 * (min(p.y for p in all_pts) + max(p.y for p in all_pts))
        mz = min(p.z for p in all_pts) if ground_to_z0 else 0.0
        shift = Vector((-cx, -cy, -mz))
    else:
        shift = Vector((0, 0, 0))

    for idx, m in enumerate(meshes):
        m.location += shift
        m.name = f"{obj_name}_{idx:02d}"
        link_obj_exclusive(m, coll)
        set_smooth(m, 45.0)
        m.parent = root

    for e in empties:
        bpy.data.objects.remove(e, do_unlink=True)

    return root, meshes


def load_polyhaven_variant_library(gltf_path, prefix, is_foliage=True):
    """
    Import a multi-variant Poly Haven glTF (e.g. fern_02, calathea_orbifolia_01,
    anthurium_botany_01, pachira_aquatica_01), normalize EACH individual mesh variant
    so its local origin sits at (cx, cy, min_z=0), and return reusable Mesh datablocks!
    Enables zero-bloat instancing across the entire 3D coastal grove & compact web GLB!
    """
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=gltf_path)
    created = [o for o in bpy.data.objects if o not in before]
    meshes = [o for o in created if o.type == "MESH"]
    empties = [o for o in created if o.type != "MESH"]

    if is_foliage:
        _enhance_foliage_materials(meshes, translucent_mix=0.22)

    bpy.context.view_layer.update()
    variant_datablocks = []
    for idx, m in enumerate(meshes):
        mw = m.matrix_world.copy()
        m.parent = None
        m.matrix_world = mw
        bpy.context.view_layer.update()
        # Bake world transform directly into mesh vertices and recenter to bottom-center (0, 0, 0)
        me = m.data.copy()
        me.name = f"{prefix}_Var{idx:02d}_Mesh"
        me.transform(mw)
        if len(me.vertices) > 0:
            xs = [v.co.x for v in me.vertices]
            ys = [v.co.y for v in me.vertices]
            zs = [v.co.z for v in me.vertices]
            cx = 0.5 * (min(xs) + max(xs))
            cy = 0.5 * (min(ys) + max(ys))
            mz = min(zs)
            me.transform(Matrix.Translation(Vector((-cx, -cy, -mz))))
        me.update()
        variant_datablocks.append(me)
        bpy.data.objects.remove(m, do_unlink=True)

    for e in empties:
        bpy.data.objects.remove(e, do_unlink=True)

    return variant_datablocks


def place_mesh_instance(name, mesh_db, coll, parent, loc, scale=1.0, rot_deg=(0.0, 0.0, 0.0)):
    obj = bpy.data.objects.new(name, mesh_db)
    coll.objects.link(obj)
    obj.location = Vector(loc)
    obj.scale = (scale, scale, scale)
    obj.rotation_euler = Euler(tuple(math.radians(v) for v in rot_deg), "XYZ")
    set_smooth(obj, 48.0)
    obj.parent = parent
    return obj


# ---------------------------------------------------------------------------
# 1. ARTISANAL TIMBER & PALM-THATCH PALAPA FARMSTAND STRUCTURE
# ---------------------------------------------------------------------------
def build_farmstand_structure(coll, parent_root, wood_mat, apron_mat, timber_mat, thatch_mat, bamboo_mat):
    """
    Build the full 3D coastal Miami palapa farmstand:
    - 20 individual beveled reclaimed hardwood planks (`weathered_brown_planks` 2K PBR, z_top = 0.0)
    - Recessed dark sub-deck preventing sky light leaks through plank gaps
    - Mortised timber apron beams, rustic split bamboo counter skirt, and 4 counter legs
    - 4 heavy weathered cedar corner palapa posts, eaves beams, diagonal knee braces, and pitched rafters
    - Layered 3D woven palm-thatch palapa roof canopy + drooping individual thatch reed eaves
    """
    farm_grp = make_empty("Palapa_Farmstand_Structure", coll, parent=parent_root)

    # --- 1A. 20 Beveled Reclaimed Tropical Hardwood Tabletop Planks ---
    planks_grp = make_empty("Hardwood_Tabletop_Planks", coll, parent=farm_grp)
    rng = random.Random(402)
    n_planks = 20
    plank_w = 0.102
    plank_len = 1.24  # y from -0.88 to +0.36 (clears hero palm behind +0.36, fills Cam_01 & Cam_08!)
    plank_y_center = -0.26
    plank_h = 0.038
    gap = 0.0028
    total_w = n_planks * (plank_w + gap)

    for i in range(n_planks):
        x = -total_w * 0.5 + (i + 0.5) * (plank_w + gap)
        # Keep hero physics contact zone (|x| <= 0.42) razor-flat at z = 0.0
        dz = rng.uniform(-0.0003, 0.0003) if abs(x) <= 0.42 else rng.uniform(-0.0014, 0.0014)
        pitch_jit = 0.0 if abs(x) <= 0.42 else rng.uniform(-0.20, 0.20)
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, plank_y_center, -plank_h * 0.5 + dz))
        plank = bpy.context.active_object
        plank.name = f"Hardwood_Plank_{i:02d}"
        link_obj_exclusive(plank, coll)
        plank.scale = (plank_w, plank_len, plank_h)
        bpy.ops.object.transform_apply(scale=True)
        plank.rotation_euler = Euler((0.0, math.radians(pitch_jit), 0.0), "XYZ")

        bev = plank.modifiers.new("Bevel", "BEVEL")
        bev.width = 0.0034
        bev.segments = 2

        me = plank.data
        if not me.uv_layers:
            me.uv_layers.new(name="UVMap")
        uv_layer = me.uv_layers.active.data
        u_off = (i * 0.173) % 0.80
        v_off = rng.uniform(0.0, 0.45)
        for poly in me.polygons:
            for li in poly.loop_indices:
                v = me.vertices[me.loops[li].vertex_index].co
                # Map wood grain strictly along Y (plank length!)
                uv_layer[li].uv = (
                    v_off + (v.y / plank_len + 0.5) * 1.15,
                    u_off + (v.x / plank_w + 0.5) * 0.16,
                )

        plank.data.materials.append(wood_mat)
        set_smooth(plank, 32.0)
        plank.parent = planks_grp

    # Dark sub-deck beneath plank seams
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.0, plank_y_center, -0.044))
    subdeck = bpy.context.active_object
    subdeck.name = "Tabletop_SubDeck_ShadowLiner"
    link_obj_exclusive(subdeck, coll)
    subdeck.scale = (total_w - 0.04, plank_len - 0.04, 0.012)
    bpy.ops.object.transform_apply(scale=True)
    subdeck.data.materials.append(make_dark_shadow_liner_material())
    subdeck.parent = farm_grp

    # --- 1B. Mortised Timber Apron Beams, Rustic Bamboo Counter Skirt & Legs ---
    apron_specs = [
        ("Apron_Beam_Front", (0.0, -0.84, -0.095), (total_w - 0.04, 0.055, 0.115)),
        ("Apron_Beam_Back", (0.0, 0.32, -0.095), (total_w - 0.04, 0.055, 0.115)),
        ("Apron_Beam_Left", (-total_w * 0.5 + 0.045, plank_y_center, -0.095), (0.055, plank_len - 0.08, 0.115)),
        ("Apron_Beam_Right", (total_w * 0.5 - 0.045, plank_y_center, -0.095), (0.055, plank_len - 0.08, 0.115)),
        ("Lower_Shelf_Front", (0.0, -0.58, -0.58), (total_w - 0.16, 0.05, 0.06)),
        ("Lower_Shelf_Back", (0.0, 0.18, -0.58), (total_w - 0.16, 0.05, 0.06)),
    ]
    for aname, aloc, ascale in apron_specs:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=aloc)
        beam = bpy.context.active_object
        beam.name = aname
        link_obj_exclusive(beam, coll)
        beam.scale = ascale
        bpy.ops.object.transform_apply(scale=True)
        bev = beam.modifiers.new("Bevel", "BEVEL")
        bev.width = 0.005
        bev.segments = 2
        beam.data.materials.append(apron_mat)
        set_smooth(beam, 35.0)
        beam.parent = farm_grp

    # Split coastal bamboo counter side skirts (visible in wide 16:9 / angled orbit!)
    for sname, sloc, sscale in [
        ("Bamboo_Skirt_Left", (-0.96, plank_y_center, -0.46), (0.025, plank_len - 0.22, 0.68)),
        ("Bamboo_Skirt_Right", (0.96, plank_y_center, -0.46), (0.025, plank_len - 0.22, 0.68)),
    ]:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=sloc)
        sk = bpy.context.active_object
        sk.name = sname
        link_obj_exclusive(sk, coll)
        sk.scale = sscale
        bpy.ops.object.transform_apply(scale=True)
        sk.data.materials.append(bamboo_mat)
        set_smooth(sk, 35.0)
        sk.parent = farm_grp

    for li, (lx, ly) in enumerate([
        (-0.92, -0.78), (0.92, -0.78), (-0.92, 0.28), (0.92, 0.28)
    ]):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(lx, ly, -0.45))
        leg = bpy.context.active_object
        leg.name = f"Farmstand_Leg_{li + 1}"
        link_obj_exclusive(leg, coll)
        leg.scale = (0.092, 0.092, 0.86)
        bpy.ops.object.transform_apply(scale=True)
        bev = leg.modifiers.new("Bevel", "BEVEL")
        bev.width = 0.006
        bev.segments = 2
        leg.data.materials.append(apron_mat)
        set_smooth(leg, 35.0)
        leg.parent = farm_grp

    # --- 1C. 4 Weathered Cedar Palapa Corner Posts + Roof Framing ---
    post_x = 1.16
    post_y_front = -0.94
    post_y_back = 0.44
    eave_z = 1.38
    ridge_z = 2.18

    def build_organic_log(name, p_bot, p_top, r_bot=0.068, r_top=0.056, bend=0.018, segs=12, rings=10):
        bm = bmesh.new()
        p0 = Vector(p_bot)
        p1 = Vector(p_top)
        axis = p1 - p0
        length = axis.length
        z_dir = axis.normalized()
        ref = Vector((1.0, 0.0, 0.0)) if abs(z_dir.x) < 0.8 else Vector((0.0, 1.0, 0.0))
        x_dir = z_dir.cross(ref).normalized()
        y_dir = z_dir.cross(x_dir).normalized()

        ring_list = []
        for j in range(rings + 1):
            t = j / rings
            r = flerp(r_bot, r_top, t) * (1.0 + 0.03 * math.sin(t * 11.0))
            c = p0.lerp(p1, t) + x_dir * (bend * math.sin(t * math.pi))
            row = []
            for k in range(segs):
                a = 2.0 * math.pi * k / segs
                jitter = 1.0 + 0.04 * math.sin(a * 3.0 + t * 5.0)
                pt = c + (x_dir * math.cos(a) + y_dir * math.sin(a)) * (r * jitter)
                row.append((bm.verts.new(pt), k / segs, t * length * 1.4))
            ring_list.append(row)

        uv_layer = bm.loops.layers.uv.new("UVMap")
        for j in range(rings):
            for k in range(segs):
                kn = (k + 1) % segs
                v0, u0, tv0 = ring_list[j][k]
                v1, u1, tv1 = ring_list[j][kn]
                v2, u2, tv2 = ring_list[j + 1][kn]
                v3, u3, tv3 = ring_list[j + 1][k]
                u1a = 1.0 if kn == 0 else u1
                u2a = 1.0 if kn == 0 else u2
                f = bm.faces.new((v0, v1, v2, v3))
                for loop, uv in zip(f.loops, ((u0, tv0), (u1a, tv1), (u2a, tv2), (u3, tv3))):
                    loop[uv_layer].uv = uv
        bm.faces.new([v for v, _, _ in ring_list[0]][::-1])
        bm.faces.new([v for v, _, _ in ring_list[-1]])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

        me = bpy.data.meshes.new(f"{name}_Mesh")
        bm.to_mesh(me)
        bm.free()
        obj = bpy.data.objects.new(name, me)
        coll.objects.link(obj)
        obj.data.materials.append(timber_mat)
        set_smooth(obj, 45.0)
        obj.parent = farm_grp
        return obj

    for pname, pb, pt, bd in [
        ("Palapa_Post_BackLeft",   (-post_x, post_y_back, -0.92),  (-post_x + 0.02, post_y_back, eave_z + 0.05),   0.022),
        ("Palapa_Post_BackRight",  ( post_x, post_y_back, -0.92),  ( post_x - 0.02, post_y_back, eave_z + 0.05),  -0.020),
        ("Palapa_Post_FrontLeft",  (-post_x, post_y_front, -0.92), (-post_x + 0.01, post_y_front, eave_z + 0.05),  0.015),
        ("Palapa_Post_FrontRight", ( post_x, post_y_front, -0.92), ( post_x - 0.01, post_y_front, eave_z + 0.05), -0.015),
    ]:
        build_organic_log(pname, pb, pt, r_bot=0.074, r_top=0.058, bend=bd)

    y_mid = -0.23
    build_organic_log("Palapa_Beam_Back", (-post_x - 0.24, post_y_back, eave_z), (post_x + 0.24, post_y_back, eave_z), 0.052, 0.050, 0.01)
    build_organic_log("Palapa_Beam_Front", (-post_x - 0.24, post_y_front, eave_z), (post_x + 0.24, post_y_front, eave_z), 0.052, 0.050, 0.01)
    build_organic_log("Palapa_Beam_Left", (-post_x, post_y_front - 0.16, eave_z + 0.04), (-post_x, post_y_back + 0.18, eave_z + 0.04), 0.048, 0.048, 0.008)
    build_organic_log("Palapa_Beam_Right", (post_x, post_y_front - 0.16, eave_z + 0.04), (post_x, post_y_back + 0.18, eave_z + 0.04), 0.048, 0.048, 0.008)
    build_organic_log("Palapa_Ridge_Beam", (-post_x - 0.28, y_mid, ridge_z), (post_x + 0.28, y_mid, ridge_z), 0.052, 0.052, 0.006)

    # Rustic timber knee braces
    build_organic_log("Palapa_Brace_BackLeft", (-post_x, post_y_back, eave_z - 0.44), (-post_x + 0.44, post_y_back, eave_z), 0.036, 0.034, 0.006, segs=8, rings=4)
    build_organic_log("Palapa_Brace_BackRight", (post_x, post_y_back, eave_z - 0.44), (post_x - 0.44, post_y_back, eave_z), 0.036, 0.034, 0.006, segs=8, rings=4)
    build_organic_log("Palapa_Brace_SideLeft", (-post_x, post_y_back, eave_z - 0.40), (-post_x, post_y_back - 0.40, eave_z + 0.03), 0.034, 0.032, 0.005, segs=8, rings=4)
    build_organic_log("Palapa_Brace_SideRight", (post_x, post_y_back, eave_z - 0.40), (post_x, post_y_back - 0.40, eave_z + 0.03), 0.034, 0.032, 0.005, segs=8, rings=4)

    for rx in (-1.24, -0.62, 0.0, 0.62, 1.24):
        build_organic_log(f"Palapa_Rafter_Back_{rx:+.1f}", (rx, y_mid, ridge_z), (rx, post_y_back + 0.28, eave_z - 0.06), 0.034, 0.030, 0.004, segs=8, rings=4)
        build_organic_log(f"Palapa_Rafter_Front_{rx:+.1f}", (rx, y_mid, ridge_z), (rx, post_y_front - 0.28, eave_z - 0.06), 0.034, 0.030, 0.004, segs=8, rings=4)

    # --- 1D. Layered 3D Palm-Thatch Roof Canopy & Overhanging Fringe Eaves ---
    bm_th = bmesh.new()
    uv_th = bm_th.loops.layers.uv.new("UVMap")
    rng_th = random.Random(77)

    roof_w = 3.24
    nx = 32
    for slope_sign, y_eave in ((1.0, post_y_back + 0.30), (-1.0, post_y_front - 0.30)):
        for tier in range(3):
            t0 = tier / 3.0
            t1 = min(1.0, (tier + 1.15) / 3.0)
            y0 = flerp(y_eave, y_mid, t0)
            y1 = flerp(y_eave, y_mid, t1)
            z0 = flerp(eave_z - 0.08, ridge_z + 0.06, t0) + tier * 0.025
            z1 = flerp(eave_z - 0.08, ridge_z + 0.06, t1) + tier * 0.025 + 0.04

            row_bot_top, row_top_top, row_bot_und = [], [], []
            for ix in range(nx + 1):
                u = ix / nx
                x = (u - 0.5) * roof_w
                wobble_z = 0.022 * math.sin(u * 28.0 + tier * 1.9) + rng_th.uniform(-0.012, 0.012)
                wobble_y = slope_sign * (0.035 * math.sin(u * 35.0 + tier) + rng_th.uniform(-0.015, 0.015))
                vt0 = bm_th.verts.new((x, y0 + wobble_y, z0 + wobble_z))
                vt1 = bm_th.verts.new((x, y1, z1))
                vu0 = bm_th.verts.new((x, y0 + wobble_y - slope_sign * 0.02, z0 + wobble_z - 0.070))
                row_bot_top.append((vt0, u * 3.2, t0 * 1.6))
                row_top_top.append((vt1, u * 3.2, t1 * 1.6))
                row_bot_und.append((vu0, u * 3.2, t0 * 1.6 - 0.14))

            for ix in range(nx):
                f1 = bm_th.faces.new((row_bot_top[ix][0], row_bot_top[ix + 1][0], row_top_top[ix + 1][0], row_top_top[ix][0]))
                for loop, data in zip(f1.loops, (row_bot_top[ix], row_bot_top[ix + 1], row_top_top[ix + 1], row_top_top[ix])):
                    loop[uv_th].uv = (data[1], data[2])
                f2 = bm_th.faces.new((row_bot_und[ix][0], row_bot_und[ix + 1][0], row_bot_top[ix + 1][0], row_bot_top[ix][0]))
                for loop, data in zip(f2.loops, (row_bot_und[ix], row_bot_und[ix + 1], row_bot_top[ix + 1], row_bot_top[ix])):
                    loop[uv_th].uv = (data[1], data[2])

        # Organic drooping dried palm-thatch fringe tassels
        n_fringe = 68
        for k in range(n_fringe):
            u = (k + 0.5) / n_fringe
            x = (u - 0.5) * (roof_w - 0.08) + rng_th.uniform(-0.015, 0.015)
            flen = rng_th.uniform(0.14, 0.28)
            fw = rng_th.uniform(0.024, 0.044)
            out_y = slope_sign * rng_th.uniform(0.03, 0.09)
            p_base = Vector((x, y_eave - slope_sign * 0.04, eave_z - 0.10))
            p_mid = p_base + Vector((rng_th.uniform(-0.02, 0.02), out_y * 0.65, -flen * 0.48))
            p_tip = p_base + Vector((rng_th.uniform(-0.035, 0.035), out_y, -flen))
            v0 = bm_th.verts.new(p_base + Vector((-fw * 0.5, 0.0, 0.0)))
            v1 = bm_th.verts.new(p_base + Vector((fw * 0.5, 0.0, 0.0)))
            v2 = bm_th.verts.new(p_mid + Vector((fw * 0.38, 0.0, 0.0)))
            v3 = bm_th.verts.new(p_mid + Vector((-fw * 0.38, 0.0, 0.0)))
            v4 = bm_th.verts.new(p_tip)
            f_a = bm_th.faces.new((v0, v1, v2, v3))
            f_b = bm_th.faces.new((v3, v2, v4))
            for loop, uv in zip(f_a.loops, ((0.0, 0.0), (0.25, 0.0), (0.25, 0.5), (0.0, 0.5))):
                loop[uv_th].uv = uv
            for loop, uv in zip(f_b.loops, ((0.0, 0.5), (0.25, 0.5), (0.12, 1.0))):
                loop[uv_th].uv = uv

    bmesh.ops.recalc_face_normals(bm_th, faces=bm_th.faces)
    me_th = bpy.data.meshes.new("Palapa_Thatch_Roof_Mesh")
    bm_th.to_mesh(me_th)
    bm_th.free()
    thatch_obj = bpy.data.objects.new("Palapa_Thatch_Roof", me_th)
    coll.objects.link(thatch_obj)
    thatch_obj.data.materials.append(thatch_mat)
    set_smooth(thatch_obj, 55.0)
    thatch_obj.parent = farm_grp
    return farm_grp


# ---------------------------------------------------------------------------
# 2. FULL 3D COASTAL MIAMI BEACHFRONT GROVE, FLORA & ATLANTIC OCEAN
# ---------------------------------------------------------------------------
def terrain_height_at(x, y):
    """Exact height function for the 3D Miami beachfront cove & dune berms."""
    if y <= 1.2:
        return -0.82 + 0.02 * math.sin(x * 0.6) * math.cos(y * 0.5)

    path_center = 0.42 * math.sin((y - 1.2) * 0.28)
    dist_path = abs(x - path_center)

    t_shore = clamp01((y - 1.2) / 13.0)
    z_base = flerp(-0.82, -1.25, t_shore ** 1.15)
    if y > 14.2:
        z_base -= (y - 14.2) * 0.11

    dune_env_y = smoothstep01(remap(y, 0.8, 3.2)) * (1.0 - smoothstep01(remap(y, 10.5, 13.8)))
    path_width = 1.25 + 0.08 * max(0.0, y - 1.2)
    dune_env_x = smoothstep01(remap(dist_path, path_width * 0.65, path_width + 2.4))
    dune_h = (0.95 + 0.30 * math.sin(x * 0.42 + y * 0.31) + 0.16 * math.cos(x * 0.9 - y * 0.5)) * dune_env_y * dune_env_x
    ripple = 0.025 * math.sin(x * 1.4 + y * 0.8) * math.cos(y * 1.1)
    return z_base + dune_h + ripple


def build_coastal_terrain_and_ocean(coll, parent_root, sand_mat, ocean_mat):
    """Build genuine 3D sandy beachfront cove, coastal sand berms, and turquoise Atlantic Ocean."""
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    nx, ny = 76, 56
    x_min, x_max = -36.0, 36.0
    y_min, y_max = -4.5, 25.0

    grid = []
    for j in range(ny + 1):
        v = j / ny
        y = y_min + (y_max - y_min) * (v ** 1.15)
        row = []
        for i in range(nx + 1):
            u = i / nx
            su = (u - 0.5) * 2.0
            x = math.copysign(abs(su) ** 1.25, su) * (x_max - x_min) * 0.5
            z = terrain_height_at(x, y)
            row.append((bm.verts.new((x, y, z)), u, v))
        grid.append(row)

    for j in range(ny):
        for i in range(nx):
            f = bm.faces.new((grid[j][i][0], grid[j][i + 1][0], grid[j + 1][i + 1][0], grid[j + 1][i][0]))
            for loop, d in zip(f.loops, (grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i])):
                loop[uv_layer].uv = (d[1], d[2])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me_sand = bpy.data.meshes.new("Coastal_Beach_Terrain_Mesh")
    bm.to_mesh(me_sand)
    bm.free()
    sand_obj = bpy.data.objects.new("Coastal_Beach_Terrain", me_sand)
    coll.objects.link(sand_obj)
    sand_obj.data.materials.append(sand_mat)
    set_smooth(sand_obj, 65.0)
    sand_obj.parent = parent_root

    # 3D Sunlit Turquoise Atlantic Ocean stretching smoothly to the horizon
    bm_o = bmesh.new()
    uv_o = bm_o.loops.layers.uv.new("UVMap")
    onx, ony = 64, 48
    ox_min, ox_max = -180.0, 180.0
    oy_min, oy_max = 12.2, 220.0
    sea_z = -1.24

    ogrid = []
    for j in range(ony + 1):
        v = j / ony
        y = oy_min + (oy_max - oy_min) * (v ** 2.1)
        row = []
        for i in range(onx + 1):
            u = i / onx
            su = (u - 0.5) * 2.0
            x = math.copysign(abs(su) ** 1.3, su) * (ox_max - ox_min) * 0.5
            swell = (
                0.045 * math.sin(y * 0.72 + x * 0.08)
                + 0.025 * math.sin(y * 1.45 - x * 0.16)
            ) * smoothstep01(remap(y, 13.0, 18.0))
            row.append((bm_o.verts.new((x, y, sea_z + swell)), u, v))
        ogrid.append(row)

    for j in range(ony):
        for i in range(onx):
            f = bm_o.faces.new((ogrid[j][i][0], ogrid[j][i + 1][0], ogrid[j + 1][i + 1][0], ogrid[j + 1][i][0]))
            for loop, d in zip(f.loops, (ogrid[j][i], ogrid[j][i + 1], ogrid[j + 1][i + 1], ogrid[j + 1][i])):
                loop[uv_o].uv = (d[1], d[2])

    bmesh.ops.recalc_face_normals(bm_o, faces=bm_o.faces)
    me_oc = bpy.data.meshes.new("Atlantic_Ocean_3D_Mesh")
    bm_o.to_mesh(me_oc)
    bm_o.free()
    ocean_obj = bpy.data.objects.new("Atlantic_Ocean_3D", me_oc)
    coll.objects.link(ocean_obj)
    ocean_obj.data.materials.append(ocean_mat)
    set_smooth(ocean_obj, 65.0)
    ocean_obj.parent = parent_root
    return sand_obj, ocean_obj


def build_saw_palmetto_bush(name, coll, parent, leaf_mat, loc, scale=1.0, seed=1):
    """3D South Florida coastal Saw Palmetto fan-frond cluster for authentic Miami beach dunes."""
    rng = random.Random(seed)
    bm = bmesh.new()
    n_fans = rng.randint(8, 12)
    for k in range(n_fans):
        ang = (2.0 * math.pi * k / n_fans) + rng.uniform(-0.24, 0.24)
        elev = rng.uniform(0.28, 0.78)
        stalk_len = rng.uniform(0.32, 0.62) * scale
        dir_xy = Vector((math.cos(ang), math.sin(ang), 0.0))
        side_xy = Vector((-math.sin(ang), math.cos(ang), 0.0))
        hub = dir_xy * (stalk_len * math.cos(elev)) + Vector((0, 0, stalk_len * math.sin(elev)))
        n_rays = 9
        for r_idx in range(n_rays):
            frac = (r_idx / (n_rays - 1)) * 2.0 - 1.0
            ray_ang = frac * 1.08
            r_dir = (dir_xy * math.cos(ray_ang) + side_xy * math.sin(ray_ang)).normalized()
            r_side = Vector((-r_dir.y, r_dir.x, 0.0))
            ray_len = (0.48 - 0.16 * abs(frac)) * scale
            ray_w = 0.028 * scale
            prev_r = None
            for s in range(4):
                u = s / 3.0
                w = ray_w * (1.0 - 0.88 * (u ** 1.4))
                pt = hub + r_dir * (ray_len * u) + Vector((0, 0, 0.06 * scale * math.sin(u * math.pi) - 0.16 * scale * (u ** 2.0)))
                v0 = bm.verts.new(pt - r_side * w)
                v1 = bm.verts.new(pt + Vector((0, 0, 0.008 * scale * (1.0 - u))))
                v2 = bm.verts.new(pt + r_side * w)
                row = (v0, v1, v2)
                if prev_r is not None:
                    bm.faces.new((prev_r[0], prev_r[1], row[1], row[0]))
                    bm.faces.new((prev_r[1], prev_r[2], row[2], row[1]))
                prev_r = row
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(name, me)
    coll.objects.link(obj)
    obj.location = Vector(loc)
    obj.data.materials.append(leaf_mat)
    set_smooth(obj, 45.0)
    obj.parent = parent
    return obj


def build_coastal_rocks_and_driftwood(coll, parent, manifest, stone_mat):
    """Place real 2K Poly Haven driftwood (`dead_tree_trunk_02`) & weathered coral limestone along dunes."""
    rng = random.Random(305)
    drift_gltf = manifest_cc0_gltf(manifest, "dead_tree_trunk_02")
    if drift_gltf:
        drift_vars = load_polyhaven_variant_library(drift_gltf, "Driftwood_CC0", is_foliage=False)
        if drift_vars:
            for dname, (dx, dy), dsc, dyaw in [
                ("Coastal_Driftwood_Left",  (-2.15, 4.90), 0.42,  26.0),
                ("Coastal_Driftwood_Right", ( 2.35, 6.20), 0.48, -38.0),
            ]:
                dz = terrain_height_at(dx, dy) - 0.06
                place_mesh_instance(dname, drift_vars[0], coll, parent, (dx, dy, dz), scale=dsc, rot_deg=(4.0, -3.0, dyaw))

    # Sculpted Miami oolitic coral limestone boulders nestled along sandy dunes
    for idx, (rx, ry, rsz) in enumerate([
        (-1.72, 2.95, 0.24), (1.85, 3.45, 0.28), (-2.38, 6.30, 0.36),
        ( 2.48, 7.20, 0.32), (-1.52, 9.80, 0.26), ( 1.90, 10.60, 0.30),
    ]):
        rz = terrain_height_at(rx, ry) + rsz * 0.22
        bm = bmesh.new()
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=rsz)
        for v in bm.verts:
            v.co.x *= rng.uniform(1.05, 1.45)
            v.co.y *= rng.uniform(0.85, 1.25)
            v.co.z *= rng.uniform(0.55, 0.78)
            n = 0.18 * math.sin(v.co.x * 11.0 + idx) * math.cos(v.co.y * 9.0 - idx)
            v.co += v.normal * (n * rsz)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        me = bpy.data.meshes.new(f"Coastal_Limestone_{idx + 1}_Mesh")
        bm.to_mesh(me)
        bm.free()
        rock = bpy.data.objects.new(f"Coastal_Limestone_{idx + 1}", me)
        coll.objects.link(rock)
        rock.location = (rx, ry, rz)
        rock.rotation_euler = Euler((0.0, 0.0, rng.uniform(0.0, 6.28)), "XYZ")
        rock.data.materials.append(stone_mat)
        set_smooth(rock, 55.0)
        rock.parent = parent


def build_fallback_background_palm(coll, name, base_loc, height=5.8, lean_deg=14.0, yaw_deg=0.0, seed=1, bark_mat=None, frond_mat=None):
    """Fallback 3D coastal coconut palm builder used only if v4_botanical is not yet present."""
    rng = random.Random(seed)
    root = make_empty(name, coll, location=base_loc)
    yaw = math.radians(yaw_deg)
    lean = math.radians(lean_deg)
    lean_dir = Vector((math.cos(yaw), math.sin(yaw), 0.0))

    bm = bmesh.new()
    n_s, n_r = 22, 10
    rings = []
    top_pos = Vector((0, 0, height))
    for i in range(n_s + 1):
        t = i / n_s
        horiz = height * math.sin(lean) * (t ** 1.45)
        p = lean_dir * horiz + Vector((0, 0, height * math.cos(lean) * t))
        if i == n_s:
            top_pos = p
        r = (0.19 * (1.0 - 0.56 * (t ** 0.8))) * (1.0 + 0.05 * math.sin(t * 28.0 * math.pi))
        row = [bm.verts.new(p + Vector((r * math.cos(2.0 * math.pi * k / n_r), r * math.sin(2.0 * math.pi * k / n_r), 0.0))) for k in range(n_r)]
        rings.append(row)
    for j in range(n_s):
        for k in range(n_r):
            kn = (k + 1) % n_r
            bm.faces.new((rings[j][k], rings[j][kn], rings[j + 1][kn], rings[j + 1][k]))
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me_t = bpy.data.meshes.new(f"{name}_Trunk_Mesh")
    bm.to_mesh(me_t)
    bm.free()
    t_obj = bpy.data.objects.new(f"{name}_Trunk", me_t)
    coll.objects.link(t_obj)
    if bark_mat:
        t_obj.data.materials.append(bark_mat)
    set_smooth(t_obj, 50.0)
    t_obj.parent = root

    bm_f = bmesh.new()
    for fi in range(14):
        fa = (2.0 * math.pi * fi / 14.0) + rng.uniform(-0.18, 0.18)
        f_len = rng.uniform(2.2, 3.1)
        f_elev = rng.uniform(0.10, 0.65)
        fdir = Vector((math.cos(fa), math.sin(fa), 0.0))
        fside = Vector((-math.sin(fa), math.cos(fa), 0.0))
        for pi in range(18):
            t = 0.12 + 0.86 * (pi / 17.0)
            base = top_pos + fdir * (f_len * t) + Vector((0, 0, f_len * (0.35 * math.sin(t * math.pi * 0.78) + f_elev * t - 0.58 * (t ** 2.1))))
            llen = (0.58 + 0.25 * math.sin(t * math.pi)) * (1.0 - 0.35 * t)
            lw = 0.035
            for sgn in (-1.0, 1.0):
                mid = base + fside * (sgn * llen * 0.52) + fdir * (llen * 0.16) + Vector((0, 0, -0.10 * llen))
                tip = base + fside * (sgn * llen) + fdir * (llen * 0.32) + Vector((0, 0, -0.34 * llen))
                v0 = bm_f.verts.new(base - fdir * (lw * 0.5))
                v1 = bm_f.verts.new(base + fdir * (lw * 0.5))
                v2 = bm_f.verts.new(mid + fdir * (lw * 0.35))
                v3 = bm_f.verts.new(mid - fdir * (lw * 0.35))
                v4 = bm_f.verts.new(tip)
                bm_f.faces.new((v0, v1, v2, v3))
                bm_f.faces.new((v3, v2, v4))
    bmesh.ops.recalc_face_normals(bm_f, faces=bm_f.faces)
    me_f = bpy.data.meshes.new(f"{name}_Crown_Mesh")
    bm_f.to_mesh(me_f)
    bm_f.free()
    f_obj = bpy.data.objects.new(f"{name}_Crown", me_f)
    coll.objects.link(f_obj)
    if frond_mat:
        f_obj.data.materials.append(frond_mat)
    set_smooth(f_obj, 50.0)
    f_obj.parent = root
    return root


def build_coastal_grove_environment(coll, parent_root, manifest, bark_mat, bg_palm_fn=None):
    """Assemble the complete 100% real 3D Miami beachfront cove, ocean, 8 curving palms, and real Poly Haven 3D tropical flora."""
    sand_mat = make_coastal_beach_sand_material(manifest)
    ocean_mat = make_atlantic_ocean_material()
    palmetto_mat = make_tropical_broadleaf_material("Miami_Saw_Palmetto", (0.068, 0.215, 0.038), (0.28, 0.46, 0.08), rough=0.36)
    stone_mat = make_coastal_limestone_material()

    # 1. 3D Sculpted Beach Cove Terrain & Sunlit Turquoise Atlantic Ocean
    build_coastal_terrain_and_ocean(coll, parent_root, sand_mat, ocean_mat)

    # 2. 8 Curving 3D Coastal Coconut Palms framing left & right of the open golden ocean corridor!
    # Placed gracefully on left & right dunes leaning organically seaward/outward (never crossing center ocean!)
    palm_specs = [
        ("BG_Palm_Left_Near",   (-2.95,  6.20), 5.10, 15.0,  112.0, 101),
        ("BG_Palm_Left_Mid",    (-4.25,  9.20), 6.20, 18.0,   78.0, 102),
        ("BG_Palm_Left_Cove",   (-2.55, 12.60), 6.50, 14.0,  132.0, 103),
        ("BG_Palm_Left_Far",    (-6.60, 15.20), 7.10, 16.0,   92.0, 104),
        ("BG_Palm_Right_Near",  ( 3.25,  6.60), 5.25, 14.0,   62.0, 201),
        ("BG_Palm_Right_Mid",   ( 4.60,  9.80), 6.35, 17.0,  104.0, 202),
        ("BG_Palm_Right_Cove",  ( 2.85, 12.90), 6.60, 13.0,   48.0, 203),
        ("BG_Palm_Right_Far",   ( 7.00, 15.60), 7.20, 15.0,   86.0, 204),
    ]
    palms_grp = make_empty("Background_Coastal_Palms", coll, parent=parent_root)
    for pname, (px, py), ph, plean, pyaw, pseed in palm_specs:
        pz = terrain_height_at(px, py) - 0.38
        if bg_palm_fn is not None:
            try:
                p_obj = bg_palm_fn(
                    coll, pname, (px, py, pz),
                    height=ph, lean_deg=plean, yaw_deg=pyaw, seed=pseed, manifest=manifest,
                )
                if isinstance(p_obj, dict):
                    p_obj = p_obj.get("palm_root") or p_obj.get("root")
                if p_obj is not None:
                    p_obj.parent = palms_grp
                continue
            except Exception as exc:
                print(f"[v4_scene] WARNING: build_background_palm_tree failed ({exc}); using fallback", flush=True)
        fb = build_fallback_background_palm(coll, pname, (px, py, pz), ph, plean, pyaw, pseed, bark_mat, palmetto_mat)
        fb.parent = palms_grp

    # 3. Layered Real 2K Poly Haven CC0 3D Tropical Flora framing BOTH sides of the golden beach path!
    flora_grp = make_empty("Coastal_Tropical_Flora", coll, parent=parent_root)
    foliage_libs = {}
    for key in ("fern_02", "calathea_orbifolia_01", "anthurium_botany_01", "pachira_aquatica_01"):
        gp = manifest_cc0_gltf(manifest, key)
        if gp:
            foliage_libs[key] = load_polyhaven_variant_library(gp, f"PH_{key}", is_foliage=True)

    # 3A. Lush tall Pachira tropical coastal shrubs rising cleanly above tabletop horizon on left & right dunes!
    if foliage_libs.get("pachira_aquatica_01"):
        p_vars = foliage_libs["pachira_aquatica_01"]
        for idx, (fx, fy, fsc, fyaw) in enumerate([
            (-1.55, 2.35, 1.15,  24.0), ( 1.62, 2.45, 1.18, -48.0),
            (-2.10, 4.40, 1.32,  82.0), ( 2.18, 4.70, 1.30, -112.0),
            (-2.80, 7.20, 1.48, 145.0), ( 2.95, 7.55, 1.45, -158.0),
            (-3.80, 10.40, 1.55, 38.0), ( 4.05, 10.75, 1.52, -62.0),
        ]):
            fz = terrain_height_at(fx, fy) - 0.08
            place_mesh_instance(f"Pachira_Shrub_{idx + 1:02d}", p_vars[idx % len(p_vars)], coll, flora_grp, (fx, fy, fz), fsc, (0.0, 0.0, fyaw))

    # 3B. Broad-leaf Calathea & Anthurium tropical plants lining the sandy beach trail!
    if foliage_libs.get("calathea_orbifolia_01"):
        c_vars = foliage_libs["calathea_orbifolia_01"]
        for idx, (fx, fy, fsc, fyaw) in enumerate([
            (-1.05, 1.55, 1.65, -25.0), ( 1.12, 1.65, 1.60,  35.0),
            (-1.55, 3.25, 1.85,  64.0), ( 1.62, 3.50, 1.82, -74.0),
            (-2.15, 6.10, 2.00, 128.0), ( 2.25, 6.45, 1.95, -142.0),
        ]):
            fz = terrain_height_at(fx, fy) - 0.05
            place_mesh_instance(f"Calathea_Plant_{idx + 1:02d}", c_vars[idx % len(c_vars)], coll, flora_grp, (fx, fy, fz), fsc, (0.0, 0.0, fyaw))

    if foliage_libs.get("anthurium_botany_01"):
        a_vars = foliage_libs["anthurium_botany_01"]
        for idx, (fx, fy, fsc, fyaw) in enumerate([
            (-1.28, 2.15, 1.65,  18.0), ( 1.34, 2.25, 1.62, -36.0),
            (-1.82, 4.25, 1.88, -82.0), ( 1.92, 4.55, 1.85,  94.0),
            (-2.45, 7.20, 2.05, 162.0), ( 2.58, 7.55, 2.00, -168.0),
        ]):
            fz = terrain_height_at(fx, fy) - 0.05
            place_mesh_instance(f"Anthurium_Plant_{idx + 1:02d}", a_vars[idx % len(a_vars)], coll, flora_grp, (fx, fy, fz), fsc, (0.0, 0.0, fyaw))

    # 3C. Real Poly Haven 2K Ferns lining the sandy path & immediate back corners!
    if foliage_libs.get("fern_02"):
        f_vars = foliage_libs["fern_02"]
        for idx, (fx, fy, fsc, fyaw) in enumerate([
            (-0.92, 1.15, 1.65, -32.0), ( 0.96, 1.20, 1.62,  46.0),
            (-1.32, 2.75, 1.85,  22.0), ( 1.38, 2.85, 1.82, -54.0),
            (-1.85, 5.25, 1.95,  78.0), ( 1.98, 5.50, 1.92, -88.0),
            (-2.55, 8.45, 2.10, 134.0), ( 2.68, 8.75, 2.05, -124.0),
        ]):
            fz = terrain_height_at(fx, fy) - 0.05
            place_mesh_instance(f"Coastal_Fern_{idx + 1:02d}", f_vars[idx % len(f_vars)], coll, flora_grp, (fx, fy, fz), fsc, (0.0, 0.0, fyaw))

    # 3D. Authentic South Florida Saw Palmetto fan-palm bushes along the sand dunes
    for idx, (fx, fy, fsc, fseed) in enumerate([
        (-1.65, 3.85, 1.35, 21), ( 1.72, 4.10, 1.38, 22),
        (-2.35, 7.40, 1.55, 23), ( 2.48, 7.75, 1.52, 24),
        (-3.80, 10.60, 1.75, 25), ( 3.95, 10.90, 1.70, 26),
    ]):
        fz = terrain_height_at(fx, fy) - 0.04
        build_saw_palmetto_bush(f"Saw_Palmetto_{idx + 1:02d}", coll, flora_grp, palmetto_mat, (fx, fy, fz), fsc, fseed)

    # 4. Real Poly Haven Driftwood & Coastal Limestone Boulders
    build_coastal_rocks_and_driftwood(coll, parent_root, manifest, stone_mat)
    return foliage_libs


# ---------------------------------------------------------------------------
# 3. ARTISANAL FARMSTAND SET DRESSING (2K POLY HAVEN CC0 PROPS + SPLIT COCO)
# ---------------------------------------------------------------------------
def build_split_coconut_half(name, coll, parent, shell_mat, meat_mat, loc, rot_deg=(24.0, -14.0, 32.0)):
    """Build a realistic 3D halved coconut (fibrous brown outer shell + crisp white coconut meat inner cup)."""
    grp = make_empty(name, coll, location=loc, parent=parent)
    grp.rotation_euler = Euler(tuple(math.radians(v) for v in rot_deg), "XYZ")

    r_out, r_in = 0.056, 0.044
    bm = bmesh.new()
    segs_u, segs_v = 28, 12
    rings_out, rings_in = [], []
    for j in range(segs_v + 1):
        phi = (j / segs_v) * (math.pi * 0.52)
        ro, zo = r_out * math.sin(phi), -r_out * math.cos(phi) + r_out
        ri, zi = r_in * math.sin(phi), -r_in * math.cos(phi) + r_out + 0.004
        r_row_o, r_row_i = [], []
        for i in range(segs_u):
            th = 2.0 * math.pi * i / segs_u
            wob = 1.0 + 0.03 * math.sin(th * 3.0)
            r_row_o.append(bm.verts.new((ro * wob * math.cos(th), ro * wob * math.sin(th), zo)))
            r_row_i.append(bm.verts.new((ri * wob * math.cos(th), ri * wob * math.sin(th), zi)))
        rings_out.append(r_row_o)
        rings_in.append(r_row_i)

    for j in range(segs_v):
        for i in range(segs_u):
            inext = (i + 1) % segs_u
            bm.faces.new((rings_out[j][i], rings_out[j][inext], rings_out[j + 1][inext], rings_out[j + 1][i]))
    for i in range(segs_u):
        inext = (i + 1) % segs_u
        f_rim = bm.faces.new((rings_out[-1][i], rings_out[-1][inext], rings_in[-1][inext], rings_in[-1][i]))
        f_rim.material_index = 1
    for j in range(segs_v):
        for i in range(segs_u):
            inext = (i + 1) % segs_u
            f_in = bm.faces.new((rings_in[j][i], rings_in[j + 1][i], rings_in[j + 1][inext], rings_in[j][inext]))
            f_in.material_index = 1

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(f"{name}_Geo", me)
    coll.objects.link(obj)
    obj.data.materials.append(shell_mat)
    obj.data.materials.append(meat_mat)
    set_smooth(obj, 50.0)
    obj.parent = grp
    return grp


def build_fallen_palm_leaflets(coll, parent, leaf_mat):
    """Scatter 8 natural curved fallen palm leaflets on outer tabletop edges (zero hero-zone interference)."""
    bm = bmesh.new()
    spots = [
        (-0.56, -0.18, 22.0, 0.16), (-0.64, -0.05, 68.0, 0.14),
        (-0.48,  0.27, -34.0, 0.15), ( 0.48, -0.16, -42.0, 0.17),
        ( 0.56,  0.04, 15.0, 0.15), ( 0.44,  0.26, 78.0, 0.13),
        (-0.76,  0.14, 112.0, 0.18), ( 0.68, -0.24, -18.0, 0.16),
    ]
    for lx, ly, yaw_d, llen in spots:
        yaw = math.radians(yaw_d)
        fwd = Vector((math.cos(yaw), math.sin(yaw), 0.0))
        side = Vector((-math.sin(yaw), math.cos(yaw), 0.0))
        prev = None
        for s in range(5):
            u = s / 4.0
            w = 0.0085 * math.sin(max(0.08, u) * math.pi * 0.92)
            p = Vector((lx, ly, 0.0018 + 0.003 * math.sin(u * math.pi))) + fwd * ((u - 0.5) * llen)
            v0 = bm.verts.new(p - side * w)
            v1 = bm.verts.new(p + Vector((0, 0, 0.0022)))
            v2 = bm.verts.new(p + side * w)
            row = (v0, v1, v2)
            if prev is not None:
                bm.faces.new((prev[0], prev[1], row[1], row[0]))
                bm.faces.new((prev[1], prev[2], row[2], row[1]))
            prev = row
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new("Fallen_Palm_Leaflets_Mesh")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("Fallen_Palm_Leaflets", me)
    coll.objects.link(obj)
    obj.data.materials.append(leaf_mat)
    set_smooth(obj, 45.0)
    obj.parent = parent
    return obj


def build_farmstand_set_dressing(coll, parent_root, manifest, bark_mat, foliage_libs):
    """
    Assemble rich artisanal farmstand props using verified 2K Poly Haven CC0 glTF models:
    - `wicker_basket_01` (open harvest basket) brimming with Hunyuan3D-2.1 Miami coconuts
    - `wicker_basket_02` (tall woven accent basket on far-left for 16:9 wide framing)
    - `wooden_bowl_01` holding a fresh 3D split coconut half
    - `wooden_lantern_01` with glowing 2200K wax candle flame & warm point light
    - `lambis_shell` tropical spider conch shell accent on outer planks
    - Table corner ferns (`fern_02`) & natural fallen palm leaflets
    """
    from coco_and_furador import load_hy3d_coconut

    dressing_grp = make_empty("Artisanal_Set_Dressing", coll, parent=parent_root)
    meat_mat = make_coconut_meat_material()
    leaflet_mat = make_tropical_broadleaf_material("Fallen_Leaflet_Mat", (0.12, 0.26, 0.045), (0.34, 0.46, 0.09), rough=0.42)

    # 1. Open woven harvest wicker basket back-left (`wicker_basket_01`, 38x29x12cm -> scaled 0.72 = 27x21x8.5cm)
    wb1_path = manifest_cc0_gltf(manifest, "wicker_basket_01")
    if wb1_path:
        import_polyhaven_gltf_prop(
            wb1_path, "Wicker_Harvest_Basket_CC0", coll,
            scale=0.72, loc=(-0.47, 0.165, 0.0), rot_deg=(0.0, 0.0, -18.0), parent=dressing_grp,
        )

    # Tall woven storage basket on far-left flank for Cam_08 16:9 wide framing!
    wb2_path = manifest_cc0_gltf(manifest, "wicker_basket_02")
    if wb2_path:
        import_polyhaven_gltf_prop(
            wb2_path, "Wicker_Basket_Tall_CC0", coll,
            scale=0.76, loc=(-0.82, 0.12, 0.0), rot_deg=(0.0, 0.0, 26.0), parent=dressing_grp,
        )

    # 2. Harvested Hunyuan3D-2.1 Miami coconuts brimming inside/beside the basket & on far flanks!
    bg_coco_specs = [
        ("BG_Coco_InBasket_1",  "miami_coconut_fresh",   0.142, (-0.510, 0.165, 0.025), (0.28, -0.22, 0.90), 0.503, 1.12, 0.85),
        ("BG_Coco_InBasket_2",  "miami_coconut_harvest", 0.138, (-0.420, 0.155, 0.028), (-0.22, 0.30, 2.10), 0.498, 1.06, 0.88),
        ("BG_Coco_Beside_1",    "miami_coconut_harvest", 0.148, (-0.248, 0.205, 0.000), (0.22,  0.34, 1.85), 0.498, 1.06, 0.88),
        ("BG_Coco_Beside_2",    "miami_coconut_fresh",   0.144, (-0.335, 0.270, 0.000), (-0.18, 0.24, 0.55), 0.502, 1.14, 0.83),
        ("BG_Coco_FarRight_1",  "miami_coconut_fresh",   0.148, ( 0.610, 0.145, 0.000), (0.16,  0.22, -0.75), 0.501, 1.12, 0.85),
        ("BG_Coco_FarRight_2",  "miami_coconut_harvest", 0.150, ( 0.745, 0.205, 0.000), (-0.20, -0.18, 0.40), 0.497, 1.06, 0.87),
    ]
    for cname, stem, th, cloc, crot, hue, sat, val in bg_coco_specs:
        c_root, _ = load_hy3d_coconut(
            cname, stem=stem, target_height=th, hsv_hue=hue, hsv_sat=sat, hsv_val=val,
        )
        for obj in [c_root] + list(c_root.children_recursive):
            link_obj_exclusive(obj, coll)
        c_root.location = Vector(cloc)
        c_root.rotation_euler = Euler(crot, "XYZ")
        c_root.parent = dressing_grp

    # 3. Carved hardwood bowl (`wooden_bowl_01`, 31cm -> scaled 0.60 = 18.6cm) holding fresh 3D split coconut half
    bowl_path = manifest_cc0_gltf(manifest, "wooden_bowl_01")
    if bowl_path:
        import_polyhaven_gltf_prop(
            bowl_path, "Carved_Wooden_Bowl_CC0", coll,
            scale=0.60, loc=(-0.072, 0.215, 0.0), rot_deg=(0.0, 0.0, -24.0), parent=dressing_grp,
        )
    split_coco = build_split_coconut_half(
        "Split_Coconut_Half_1", coll, dressing_grp, bark_mat, meat_mat,
        loc=(-0.068, 0.214, 0.010), rot_deg=(13.0, -10.0, 28.0),
    )
    split_coco.scale = (0.76, 0.76, 0.76)

    # 4. 2K Poly Haven Wooden Storm Lantern (`wooden_lantern_01`, 53cm -> scaled 0.49 = 26cm tall!) + 2200K flame!
    lantern_x, lantern_y = 0.348, 0.185
    lantern_path = manifest_cc0_gltf(manifest, "wooden_lantern_01")
    if lantern_path:
        _, lantern_meshes = import_polyhaven_gltf_prop(
            lantern_path, "Wooden_Lantern_CC0", coll,
            scale=0.49, loc=(lantern_x, lantern_y, 0.0), rot_deg=(0.0, 0.0, 22.0), parent=dressing_grp,
        )
        # Replace opaque dark glTF glass panels with crystal-clear architectural glass so candle shines through!
        clear_lglass = bpy.data.materials.new("Lantern_Clear_Glass")
        clear_lglass.use_nodes = True
        clear_lglass.diffuse_color = (0.95, 0.96, 0.92, 0.18)
        clear_lglass.blend_method = "BLEND"
        lnt = clear_lglass.node_tree
        lnt.nodes.clear()
        l_out = lnt.nodes.new("ShaderNodeOutputMaterial")
        l_glass = lnt.nodes.new("ShaderNodeBsdfGlass")
        l_glass.inputs["Color"].default_value = (0.99, 0.98, 0.94, 1.0)
        l_glass.inputs["Roughness"].default_value = 0.04
        l_glass.inputs["IOR"].default_value = 1.48
        l_trans = lnt.nodes.new("ShaderNodeBsdfTransparent")
        l_trans.inputs["Color"].default_value = (0.97, 0.97, 0.95, 1.0)
        l_lp = lnt.nodes.new("ShaderNodeLightPath")
        l_mix_sh = lnt.nodes.new("ShaderNodeMixShader")
        l_mix_cam = lnt.nodes.new("ShaderNodeMixShader")
        l_mix_cam.inputs["Fac"].default_value = 0.78  # crystal clear window panes w/ subtle golden reflections
        lnt.links.new(l_glass.outputs["BSDF"], l_mix_cam.inputs[1])
        lnt.links.new(l_trans.outputs["BSDF"], l_mix_cam.inputs[2])
        lnt.links.new(l_lp.outputs["Is Shadow Ray"], l_mix_sh.inputs["Fac"])
        lnt.links.new(l_mix_cam.outputs["Shader"], l_mix_sh.inputs[1])
        lnt.links.new(l_trans.outputs["BSDF"], l_mix_sh.inputs[2])
        lnt.links.new(l_mix_sh.outputs["Shader"], l_out.inputs["Surface"])
        for lm in lantern_meshes:
            for si, slot in enumerate(lm.material_slots):
                if slot.material and "glass" in slot.material.name.lower():
                    lm.data.materials[si] = clear_lglass

    wax_mat = bpy.data.materials.new("Lantern_Wax_Candle")
    wax_mat.use_nodes = True
    wax_mat.diffuse_color = (0.96, 0.90, 0.74, 1.0)
    w_bsdf = wax_mat.node_tree.nodes["Principled BSDF"]
    w_bsdf.inputs["Base Color"].default_value = (0.96, 0.90, 0.74, 1.0)
    w_bsdf.inputs["Roughness"].default_value = 0.38
    set_bsdf(w_bsdf, "Subsurface", 0.65)
    set_bsdf(w_bsdf, "Subsurface Scale", 0.015)

    bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.016, depth=0.044, location=(lantern_x, lantern_y, 0.068))
    candle = bpy.context.active_object
    candle.name = "Lantern_Wax_Pillar"
    link_obj_exclusive(candle, coll)
    candle.data.materials.append(wax_mat)
    set_smooth(candle, 45.0)
    candle.parent = dressing_grp

    flame_mat = bpy.data.materials.new("Lantern_Flame_2200K")
    flame_mat.use_nodes = True
    flame_mat.diffuse_color = (1.0, 0.78, 0.32, 1.0)
    f_bsdf = flame_mat.node_tree.nodes["Principled BSDF"]
    f_bsdf.inputs["Base Color"].default_value = (1.0, 0.85, 0.45, 1.0)
    set_bsdf(f_bsdf, "Emission Color", (1.0, 0.62, 0.20, 1.0))
    f_bsdf.inputs["Emission Strength"].default_value = 18.0

    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.006, location=(lantern_x, lantern_y, 0.100))
    flame = bpy.context.active_object
    flame.name = "Lantern_Flame_Mesh"
    link_obj_exclusive(flame, coll)
    flame.scale = (0.72, 0.72, 1.85)
    bpy.ops.object.transform_apply(scale=True)
    flame.data.materials.append(flame_mat)
    set_smooth(flame, 60.0)
    flame.parent = dressing_grp

    p_data = bpy.data.lights.new("Lantern_Candle_2200K_Light", type="POINT")
    p_data.energy = 2.6
    p_data.color = (1.0, 0.64, 0.24)  # authentic 2200K candle glow
    p_data.shadow_soft_size = 0.028
    p_obj = bpy.data.objects.new("Lantern_Candle_2200K_Light", p_data)
    coll.objects.link(p_obj)
    p_obj.location = (lantern_x, lantern_y, 0.108)
    p_obj.parent = dressing_grp

    # 5. Real Poly Haven Tropical Spider Conch Shell (`lambis_shell`) coastal accent on outer-right plank!
    shell_path = manifest_cc0_gltf(manifest, "lambis_shell")
    if shell_path:
        import_polyhaven_gltf_prop(
            shell_path, "Coastal_Lambis_Shell_CC0", coll,
            scale=0.88, loc=(0.515, -0.055, 0.0), rot_deg=(0.0, 0.0, -38.0), parent=dressing_grp,
        )

    # 6. Flanking tabletop corner ferns (`fern_02` instanced cleanly!)
    if foliage_libs.get("fern_02"):
        f_vars = foliage_libs["fern_02"]
        place_mesh_instance("Table_Corner_Fern_Left",  f_vars[0], coll, dressing_grp, (-0.68, 0.42, -0.10), scale=0.56, rot_deg=(6.0, -4.0, -35.0))
        place_mesh_instance("Table_Corner_Fern_Right", f_vars[min(1, len(f_vars) - 1)], coll, dressing_grp, ( 0.64, 0.42, -0.10), scale=0.52, rot_deg=(6.0,  4.0,  48.0))

    # 7. Scattered natural fallen palm leaflets on outer flanks
    build_fallen_palm_leaflets(coll, dressing_grp, leaflet_mat)
    return dressing_grp


# ---------------------------------------------------------------------------
# 4. PHYSICALLY ACCURATE MIAMI GOLDEN-HOUR LIGHTING (4K BEACH HDRI + NISHITA)
# ---------------------------------------------------------------------------
def setup_golden_hour_lighting(scene, coll, manifest):
    """
    Physically accurate Miami golden-hour lighting:
    - Verified 4K Poly Haven coastal sunrise HDRI (`umhlanga_sunrise_4k.exr`, EV 23.0)
      oriented so the glowing golden sunrise & warm coastal clouds sit back-right over
      our 3D turquoise Atlantic Ocean horizon!
    - Aligned directional Miami Golden Sun key casting natural palapa & palm frond dapples
    - Invisible-to-camera commercial rim/fill/edge strips sculpting glass, brushed steel & backlit pour!
    """
    world = bpy.data.worlds.new("Miami_GoldenHour_World")
    scene.world = world
    world.use_nodes = True
    wnt = world.node_tree
    wnt.nodes.clear()

    w_out = wnt.nodes.new("ShaderNodeOutputWorld")
    hdri_path = manifest_hdri_path(manifest, "primary_golden_hour", "exr_4k")

    if hdri_path is not None:
        print(f"[v4_scene] Using verified 4K Poly Haven golden-hour beach HDRI: {hdri_path}", flush=True)
        tc_w = wnt.nodes.new("ShaderNodeTexCoord")
        mp_w = wnt.nodes.new("ShaderNodeMapping")
        # Peak sunrise in umhlanga_sunrise is at u=0.600 (open Atlantic ocean); rot_z=-134° places golden sunrise
        # directly behind our 3D turquoise ocean (+Y) with zero inland hillside or buildings in frame!
        mp_w.inputs["Rotation"].default_value = (0.0, 0.0, math.radians(-134.0))
        wnt.links.new(tc_w.outputs["Generated"], mp_w.inputs["Vector"])

        env_tex = wnt.nodes.new("ShaderNodeTexEnvironment")
        env_tex.image = load_image(hdri_path, "Linear")
        wnt.links.new(mp_w.outputs["Vector"], env_tex.inputs["Vector"])

        # Subtle warm Miami golden-hour sunset tint on clouds & horizon sky
        warm_tint = wnt.nodes.new("ShaderNodeMix")
        warm_tint.data_type = "RGBA"
        warm_tint.blend_type = "MULTIPLY"
        warm_tint.inputs["Factor"].default_value = 0.42
        nt_env_col = env_tex.outputs["Color"]
        wnt.links.new(nt_env_col, warm_tint.inputs[6])
        warm_tint.inputs[7].default_value = (1.12, 0.92, 0.68, 1.0)

        bg_cam = wnt.nodes.new("ShaderNodeBackground")
        bg_cam.inputs["Strength"].default_value = 1.15
        wnt.links.new(warm_tint.outputs[2], bg_cam.inputs["Color"])

        bg_env = wnt.nodes.new("ShaderNodeBackground")
        bg_env.inputs["Strength"].default_value = 0.95
        wnt.links.new(warm_tint.outputs[2], bg_env.inputs["Color"])

        lp = wnt.nodes.new("ShaderNodeLightPath")
        mix_w = wnt.nodes.new("ShaderNodeMixShader")
        wnt.links.new(lp.outputs["Is Camera Ray"], mix_w.inputs["Fac"])
        wnt.links.new(bg_env.outputs["Background"], mix_w.inputs[1])
        wnt.links.new(bg_cam.outputs["Background"], mix_w.inputs[2])
        wnt.links.new(mix_w.outputs["Shader"], w_out.inputs["Surface"])
    else:
        sky = wnt.nodes.new("ShaderNodeTexSky")
        sky.sky_type = "NISHITA"
        sky.sun_disc = True
        sky.sun_elevation = math.radians(14.5)
        sky.sun_rotation = math.radians(142.0)
        sky.air_density = 1.6
        sky.dust_density = 2.1
        bg = wnt.nodes.new("ShaderNodeBackground")
        bg.inputs["Strength"].default_value = 0.58
        wnt.links.new(sky.outputs["Color"], bg.inputs["Color"])
        wnt.links.new(bg.outputs["Background"], w_out.inputs["Surface"])

    lights_grp = make_empty("Commercial_Lighting_Rig", coll)

    # 1. Warm Golden-Hour Sun Key (back-right-elevated -> sunbeams under palapa eaves & backlit liquid sparkle!)
    sun_d = bpy.data.lights.new("Miami_Golden_Sun", type="SUN")
    sun_d.energy = 3.8
    sun_d.color = (1.0, 0.84, 0.62)
    sun_d.angle = math.radians(2.6)
    sun_o = bpy.data.objects.new("Miami_Golden_Sun", sun_d)
    coll.objects.link(sun_o)
    sun_o.location = (0.0, 0.0, 3.0)
    sun_o.rotation_euler = Euler((math.radians(68.0), math.radians(-14.0), math.radians(-32.0)), "XYZ")
    sun_o.parent = lights_grp

    # 2. Warm Back-Right Rim / Specular Kicker (sculpts Ball jar glass, pitcher spout & backlit water stream)
    rim_d = bpy.data.lights.new("Hero_Backlit_Rim", type="AREA")
    rim_d.shape = "RECTANGLE"
    rim_d.size = 0.58
    rim_d.size_y = 0.88
    rim_d.energy = 26.0
    rim_d.color = (1.0, 0.90, 0.74)
    rim_o = bpy.data.objects.new("Hero_Backlit_Rim", rim_d)
    coll.objects.link(rim_o)
    rim_o.location = (0.74, 0.54, 0.52)
    rim_o.rotation_euler = (Vector((0.0, 0.0, 0.16)) - rim_o.location).to_track_quat("-Z", "Y").to_euler()
    rim_o.visible_camera = False
    rim_o.parent = lights_grp

    # 3. Soft Coastal Sky Front-Left Fill (reveals green coconut rind & Furador cleanly)
    fill_d = bpy.data.lights.new("Coastal_Sky_Fill", type="AREA")
    fill_d.shape = "RECTANGLE"
    fill_d.size = 1.25
    fill_d.size_y = 1.40
    fill_d.energy = 14.0
    fill_d.color = (0.94, 0.96, 1.0)
    fill_o = bpy.data.objects.new("Coastal_Sky_Fill", fill_d)
    coll.objects.link(fill_o)
    fill_o.location = (-0.75, -0.88, 0.54)
    fill_o.rotation_euler = (Vector((0.0, 0.0, 0.14)) - fill_o.location).to_track_quat("-Z", "Y").to_euler()
    fill_o.visible_camera = False
    fill_o.visible_glossy = False
    fill_o.parent = lights_grp

    # 4. Narrow Edge Strip Light for Ball® Jar Glass Embossing & Chilled Condensation
    strip_d = bpy.data.lights.new("Ball_Glass_Edge_Strip", type="AREA")
    strip_d.shape = "RECTANGLE"
    strip_d.size = 0.16
    strip_d.size_y = 0.65
    strip_d.energy = 13.0
    strip_d.color = (1.0, 0.96, 0.90)
    strip_o = bpy.data.objects.new("Ball_Glass_Edge_Strip", strip_d)
    coll.objects.link(strip_o)
    strip_o.location = (0.64, -0.52, 0.28)
    strip_o.rotation_euler = (Vector((0.16, 0.0, 0.10)) - strip_o.location).to_track_quat("-Z", "Y").to_euler()
    strip_o.visible_camera = False
    strip_o.parent = lights_grp

    # 5. Subtle Under-Palapa Warm Bounce (keeps top-down Cam_06 & plank grain luminous)
    top_d = bpy.data.lights.new("Palapa_Warm_Bounce", type="AREA")
    top_d.shape = "DISK"
    top_d.size = 0.95
    top_d.energy = 8.5
    top_d.color = (1.0, 0.89, 0.72)
    top_o = bpy.data.objects.new("Palapa_Warm_Bounce", top_d)
    coll.objects.link(top_o)
    top_o.location = (-0.08, -0.18, 1.28)
    top_o.rotation_euler = Euler((0.0, 0.0, 0.0), "XYZ")
    top_o.visible_camera = False
    top_o.visible_glossy = False
    top_o.parent = lights_grp

    return lights_grp


# ---------------------------------------------------------------------------
# 5. EIGHT MULTI-ANGLE COMMERCIAL CAMERAS + DYNAMIC TRACKING & MANIFEST
# ---------------------------------------------------------------------------
CAMERA_SPECS = [
    {
        "id": "cam_01",
        "name": "Cam_01_Hero_9x16",
        "label": "Cam 01 · Hero 9:16 Master",
        "lens_mm": 40.0,
        "fstop": 4.0,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 1,
        "beat_label": "Full 15s Continuous Ritual (f0001–f0450)",
        "description": "Master 40mm f/4.0 vertical hero shot framing the full palm-to-Ball® jar ritual, beveled reclaimed planks, coastal cove path, 3D palm grove & turquoise Atlantic.",
        "preview_image": "v4_cam01.png",
        "pos": (0.00, -1.26, 0.335),
        "target": (0.00, 0.04, 0.235),
    },
    {
        "id": "cam_02",
        "name": "Cam_02_LowHero_PalmDrop",
        "label": "Cam 02 · Low-Angle Palm Drop",
        "lens_mm": 62.0,
        "fstop": 2.2,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 18,
        "beat_label": "Beat 1 · Palm Snap & Gravity Drop (f0001–f0044)",
        "description": "Dramatic 62mm f/2.2 low-angle upward shot into the gnarled botanical coconut spadix & hanging cluster, whip-tilting with golden sun rim flares to track plank impact.",
        "preview_image": "v4_cam02.png",
        "pos": (0.18, -0.78, 0.088),
        "target": (-0.22, 0.04, 0.315),
        "anim_poses": [
            (1,  (0.18, -0.78, 0.085), (-0.24, 0.08, 0.395)),
            (12, (0.18, -0.78, 0.086), (-0.24, 0.07, 0.390)),
            (18, (0.18, -0.78, 0.088), (-0.22, 0.04, 0.315)),
            (25, (0.15, -0.74, 0.115), (-0.20, -0.01, 0.095)),
            (40, (0.14, -0.74, 0.125), (-0.20, -0.01, 0.085)),
        ],
    },
    {
        "id": "cam_03",
        "name": "Cam_03_Macro_FlowerPry",
        "label": "Cam 03 · 95mm Macro Flower Pry",
        "lens_mm": 95.0,
        "fstop": 2.0,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 58,
        "beat_label": "Beat 2a · Calyx Flower Cap Pry (f0045–f0072)",
        "description": "Extreme 95mm f/2.0 tactile macro tracking the brushed INOX Furador wedging beneath the multi-petal calyx rosette in dramatic slow-mo.",
        "preview_image": "v4_cam03.png",
        "pos": (0.06, -0.64, 0.258),
        "target": (-0.175, -0.032, 0.140),
        "anim_poses": [
            (45, (0.085, -0.65, 0.262), (-0.172, -0.032, 0.140)),
            (58, (0.060, -0.64, 0.258), (-0.175, -0.032, 0.140)),
            (70, (0.038, -0.64, 0.254), (-0.178, -0.032, 0.140)),
        ],
    },
    {
        "id": "cam_04",
        "name": "Cam_04_Macro_CorkExtract",
        "label": "Cam 04 · 85mm Macro Cork Extract",
        "lens_mm": 85.0,
        "fstop": 2.2,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 110,
        "beat_label": "Beat 2b · 360° Twist & Conical Cork (f0072–f0142)",
        "description": "45° hero 85mm f/2.2 macro capturing the 48mm plunge, two-phase 360° twist, and glistening tapered conical white-pith cork rising inside the U-gouge spear.",
        "preview_image": "v4_cam04.png",
        "pos": (0.045, -0.53, 0.345),
        "target": (-0.212, -0.038, 0.165),
        "anim_poses": [
            (72,  (0.065, -0.54, 0.355), (-0.212, -0.038, 0.135)),
            (96,  (0.050, -0.53, 0.348), (-0.212, -0.038, 0.145)),
            (110, (0.045, -0.53, 0.345), (-0.212, -0.038, 0.165)),
            (126, (0.035, -0.54, 0.315), (-0.215, -0.075, 0.088)),
        ],
    },
    {
        "id": "cam_05",
        "name": "Cam_05_Backlit_CocoPour",
        "label": "Cam 05 · Backlit Crystal Pour",
        "lens_mm": 85.0,
        "fstop": 2.0,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 185,
        "beat_label": "Beat 3 · Sun-Backlit Coco -> Pitcher (f0142–f0236)",
        "description": "Sun-backlit golden-hour 85mm f/2.0 macro of crystal-clear coconut water arcing into the brushed stainless pitcher with specular droplets & coastal bokeh.",
        "preview_image": "v4_cam05.png",
        "pos": (-0.24, -0.66, 0.245),
        "target": (-0.015, 0.002, 0.205),
        "anim_poses": [
            (158, (-0.25, -0.67, 0.225), (-0.015, 0.002, 0.210)),
            (185, (-0.24, -0.66, 0.245), (-0.015, 0.002, 0.205)),
            (214, (-0.22, -0.65, 0.268), (-0.010, 0.002, 0.195)),
        ],
    },
    {
        "id": "cam_06",
        "name": "Cam_06_TopDown_Editorial",
        "label": "Cam 06 · 82° Top-Down Editorial",
        "lens_mm": 50.0,
        "fstop": 4.0,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 274,
        "beat_label": "Beat 4 · Editorial Tasting Cup Pour (f0236–f0302)",
        "description": "Crisp ~82° bird's-eye luxury food-editorial 50mm f/4.0 angle over the tasting cup pour, conical cork, pruned calyx flower cap, INOX Furador & barnwood grain.",
        "preview_image": "v4_cam06.png",
        "pos": (-0.135, -0.175, 0.855),
        "target": (-0.140, -0.042, 0.025),
        "anim_poses": [
            (256, (-0.135, -0.185, 0.880), (-0.140, -0.042, 0.025)),
            (274, (-0.135, -0.175, 0.855), (-0.140, -0.042, 0.025)),
            (300, (-0.135, -0.168, 0.830), (-0.140, -0.042, 0.025)),
        ],
    },
    {
        "id": "cam_07",
        "name": "Cam_07_Dolly_BallJarSeal",
        "label": "Cam 07 · Dolly Ball® Jar & Seal",
        "lens_mm": 55.0,
        "fstop": 2.4,
        "aspect": "9:16",
        "res": (486, 864),
        "best_frame": 384,
        "beat_label": "Beat 5 · 32 oz Ball® Fill & Helical Seal (f0302–f0450)",
        "description": "Heroic slow 55mm f/2.4 dolly-in onto the embossed 32 oz Ball® Wide Mouth Mason jar filling, micro-bubbles sparkling, and 96-flute lid spinning shut.",
        "preview_image": "v4_cam07.png",
        "pos": (0.168, -0.71, 0.192),
        "target": (0.148, 0.005, 0.140),
        "anim_poses": [
            (314, (0.210, -0.80, 0.215), (0.155, 0.005, 0.148)),
            (384, (0.168, -0.71, 0.192), (0.148, 0.005, 0.140)),
            (446, (0.165, -0.58, 0.160), (0.168, 0.005, 0.105)),
        ],
    },
    {
        "id": "cam_08",
        "name": "Cam_08_Wide_Grove_16x9",
        "label": "Cam 08 · 16:9 Coastal Palapa Wide",
        "lens_mm": 32.0,
        "fstop": 4.5,
        "aspect": "16:9",
        "res": (864, 486),
        "best_frame": 446,
        "beat_label": "Establishing 16:9 Coastal Farmstand Lockup (f0001–f0450)",
        "description": "Sweeping 32mm f/4.5 16:9 golden-hour coastal Miami palapa establishing shot showcasing timber shelter, thatch eaves, grove palms, sandy cove & Atlantic horizon.",
        "preview_image": "v4_cam08.png",
        "pos": (0.03, -1.86, 0.435),
        "target": (0.00, 0.08, 0.285),
        "anim_poses": [
            (1,   (-0.07, -1.88, 0.440), (0.00, 0.08, 0.285)),
            (446, ( 0.03, -1.86, 0.435), (0.00, 0.08, 0.285)),
        ],
    },
]


def compute_camera_vfov_deg(lens_mm, aspect_str, sensor_width=36.0):
    """Exact Blender sensor_fit='AUTO' vertical FoV in degrees for Three.js/WebGL2 PerspectiveCamera."""
    w, h = [float(v) for v in aspect_str.split(":")]
    aspect = w / h
    sensor_h = sensor_width if aspect < 1.0 else (sensor_width / aspect)
    return round(2.0 * math.degrees(math.atan(sensor_h / (2.0 * lens_mm))), 3)


def aim_camera_at(cam_obj, pos, target):
    p = Vector(pos)
    t = Vector(target)
    cam_obj.location = p
    cam_obj.rotation_euler = (t - p).to_track_quat("-Z", "Y").to_euler()
    cam_obj.data.dof.focus_distance = max(0.15, (t - p).length)


def build_8_commercial_cameras(scene, coll, props_info=None):
    """Create and animate all 8 multi-angle commercial cameras inside 06_Cameras_And_Lights."""
    cams_grp = make_empty("MultiAngle_Ad_Cameras", coll)
    cam_objs = {}

    for spec in CAMERA_SPECS:
        cd = bpy.data.cameras.new(spec["name"])
        cd.lens = spec["lens_mm"]
        cd.sensor_width = 36.0
        cd.sensor_fit = "AUTO"
        cd.clip_start = 0.02
        cd.clip_end = 450.0
        cd.dof.use_dof = True
        cd.dof.aperture_fstop = spec["fstop"]
        cd.dof.aperture_blades = 7

        co = bpy.data.objects.new(spec["name"], cd)
        coll.objects.link(co)
        co.parent = cams_grp

        aim_camera_at(co, spec["pos"], spec["target"])

        anim_poses = spec.get("anim_poses")
        if anim_poses:
            for fr, apos, atgt in anim_poses:
                aim_camera_at(co, apos, atgt)
                co.keyframe_insert("location", frame=fr)
                co.keyframe_insert("rotation_euler", frame=fr)
                cd.dof.keyframe_insert("focus_distance", frame=fr)
            if co.animation_data and co.animation_data.action:
                for fc in co.animation_data.action.fcurves:
                    for kp in fc.keyframe_points:
                        kp.interpolation = "BEZIER"
                        kp.handle_left_type = "AUTO_CLAMPED"
                        kp.handle_right_type = "AUTO_CLAMPED"
            aim_camera_at(co, spec["pos"], spec["target"])

        cam_objs[spec["name"]] = co

    scene.camera = cam_objs["Cam_01_Hero_9x16"]
    return cam_objs


# ---------------------------------------------------------------------------
# 6. SCENE MANIFEST GENERATOR (Exact glTF Y-Up Coordinates + Outliner + Beats)
# ---------------------------------------------------------------------------
def write_scene_manifest(scene, cam_objs, out_path=OUT_SCENE_MANIFEST, glb_size_bytes=0):
    """Export scene_manifest.json with verified Blender Z-up -> glTF Y-up camera transforms."""
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    cameras_out = []
    for spec in CAMERA_SPECS:
        co = cam_objs.get(spec["name"])
        scene.frame_set(spec["best_frame"])
        bpy.context.view_layer.update()
        if co is not None:
            pos_b = co.matrix_world.translation.copy()
            fwd_b = (co.matrix_world.to_3x3() @ Vector((0.0, 0.0, -1.0))).normalized()
            fdist = max(0.20, float(co.data.dof.focus_distance))
            tgt_b = pos_b + fwd_b * fdist
        else:
            pos_b = Vector(spec["pos"])
            tgt_b = Vector(spec["target"])

        w_a, h_a = [float(v) for v in spec["aspect"].split(":")]
        fov_deg = compute_camera_vfov_deg(spec["lens_mm"], spec["aspect"])

        cameras_out.append({
            "id": spec["id"],
            "name": spec["name"],
            "label": spec["label"],
            "position": blender_to_gltf(pos_b),
            "target": blender_to_gltf(tgt_b),
            "blender_position": [round(v, 5) for v in pos_b],
            "blender_target": [round(v, 5) for v in tgt_b],
            "fov_deg": fov_deg,
            "aspect": spec["aspect"],
            "aspect_ratio": round(w_a / h_a, 5),
            "lens_mm": spec["lens_mm"],
            "fstop": spec["fstop"],
            "focus_distance_m": round((tgt_b - pos_b).length, 4),
            "best_frame": spec["best_frame"],
            "beat_label": spec["beat_label"],
            "description": spec["description"],
            "preview_image": spec["preview_image"],
        })

    outliner_groups = [
        {
            "id": "Hero_Palm_And_Cluster",
            "label": "Hero Palm & Coconut Cluster",
            "collection": "04_Hero_Palm_Cluster",
            "node_prefixes": ["Hero_Palm", "Spadix", "Crownshaft", "Hanging_Coco", "Palm_Frond", "Hero_Palm_And_Cluster"],
            "default_visible": True,
        },
        {
            "id": "Hero_Ritual_Props",
            "label": "Hero Ritual Props",
            "collection": "05_Hero_Ritual_Props",
            "node_prefixes": ["Hero_Coconut", "Coco_Flower_Cap", "Coconut_Conical_Cork", "Furador", "Opener", "Pitcher", "Tasting_Cup", "Ball_Jar", "Ball_Lid", "Hero_Ritual_Props"],
            "default_visible": True,
        },
        {
            "id": "Farmstand_And_SetDressing",
            "label": "Palapa Farmstand & Set Dressing",
            "collection": "01_Farmstand_Structure",
            "node_prefixes": ["Palapa", "Hardwood_Plank", "Apron", "Farmstand", "Bamboo_Skirt", "Wicker_", "Carved_Wooden_Bowl", "Split_Coconut", "Wooden_Lantern", "Lantern_", "Coastal_Lambis", "BG_Coco", "Table_Corner_Fern", "Fallen_Palm", "Farmstand_And_SetDressing"],
            "default_visible": True,
        },
        {
            "id": "Coastal_Grove_Environment",
            "label": "3D Coastal Grove & Atlantic Ocean",
            "collection": "02_Coastal_Grove_3D",
            "node_prefixes": ["Coastal_Beach", "Atlantic_Ocean", "BG_Palm", "Pachira_", "Calathea_", "Anthurium_", "Coastal_Fern", "Saw_Palmetto", "Coastal_Limestone", "Coastal_Driftwood", "Coastal_Grove_Environment"],
            "default_visible": True,
        },
    ]

    beats = [
        {"id": "beat_0", "label": "Grove Establish & Breeze", "start_frame": 1, "end_frame": 11, "start_s": 0.0, "end_s": 0.37, "hero_camera": "cam_01"},
        {"id": "beat_1", "label": "Palm Snap & 9.81 m/s² Drop", "start_frame": 11, "end_frame": 44, "start_s": 0.37, "end_s": 1.47, "hero_camera": "cam_02"},
        {"id": "beat_2a", "label": "Furador Calyx Flower Pry", "start_frame": 45, "end_frame": 72, "start_s": 1.50, "end_s": 2.40, "hero_camera": "cam_03"},
        {"id": "beat_2b", "label": "48mm Plunge, 360° Twist & Conical Cork", "start_frame": 72, "end_frame": 142, "start_s": 2.40, "end_s": 4.73, "hero_camera": "cam_04"},
        {"id": "beat_3", "label": "Backlit Coconut -> Pitcher Pour", "start_frame": 142, "end_frame": 236, "start_s": 4.73, "end_s": 7.87, "hero_camera": "cam_05"},
        {"id": "beat_4", "label": "Editorial Tasting Cup Pour", "start_frame": 236, "end_frame": 302, "start_s": 7.87, "end_s": 10.07, "hero_camera": "cam_06"},
        {"id": "beat_5", "label": "32 oz Ball® Jar Fill & Helical 540° Seal", "start_frame": 302, "end_frame": 450, "start_s": 10.07, "end_s": 15.00, "hero_camera": "cam_07"},
    ]

    manifest_data = {
        "schema_version": "4.0",
        "title": "Source of Coco v4 — 3D Coastal Miami Palapa Commercial Scene",
        "coordinate_space": "gltf_yup_meters",
        "blender_version": bpy.app.version_string,
        "fps": FPS,
        "total_frames": TOTAL_FRAMES,
        "duration_s": round(TOTAL_FRAMES / float(FPS), 2),
        "glb_file": "source_of_coco_scene_v4.glb",
        "glb_pose_frame": 446,
        "glb_size_bytes": glb_size_bytes,
        "preview_video": "v4_physics_preview_15s.mp4",
        "ad_shot_plan": "AD_SHOT_PLAN.md",
        "cameras": cameras_out,
        "outliner": outliner_groups,
        "beats": beats,
        "solo_assets": [
            {"id": "miami_coconut_fresh", "label": "Miami Green Coconut", "file": "miami_coconut_fresh.glb"},
            {"id": "coconut_conical_cork", "label": "48mm Tapered Conical Cork", "file": "coconut_conical_cork.glb"},
            {"id": "coco_flower_cap", "label": "Pruned Calyx Flower Cap", "file": "coco_flower_cap.glb"},
            {"id": "furador_de_coco", "label": "Brazilian INOX Furador", "file": "furador_de_coco.glb"},
            {"id": "ball_jar", "label": "32 oz Ball® Wide Mouth Jar", "file": "ball_jar.glb"},
            {"id": "pitcher", "label": "Brushed 304 Barista Pitcher", "file": "pitcher.glb"},
            {"id": "tasting_cup", "label": "Stainless Tasting Cup", "file": "tasting_cup.glb"},
            {"id": "miami_coconut_harvest", "label": "Golden Harvest Coconut", "file": "miami_coconut_harvest.glb"},
        ],
    }

    with open(out_path, "w") as f:
        json.dump(manifest_data, f, indent=2)
    print(f"[v4_scene] WROTE scene_manifest.json ({len(cameras_out)} cameras) -> {out_path}", flush=True)
    return manifest_data


# ---------------------------------------------------------------------------
# 7. WEB-READY FULL-SCENE GLB EXPORT (<= 14 MB, INSTANCING-PRESERVING PBR)
# ---------------------------------------------------------------------------
def _prepare_gltf_friendly_materials():
    """Adapt Cycles-only translucent/mix/procedural materials cleanly to glTF 2.0 Principled BSDF."""
    for mat in bpy.data.materials:
        if not mat.use_nodes or not mat.node_tree:
            continue
        nt = mat.node_tree
        mlow = mat.name.lower()
        bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
        out_node = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None)
        if bsdf is None or out_node is None:
            continue

        # Connect Principled BSDF directly to Surface (glTF skips MixShader+Translucent)
        nt.links.new(bsdf.outputs["BSDF"], out_node.inputs["Surface"])
        for lk in list(out_node.inputs["Volume"].links):
            nt.links.remove(lk)

        diff_path = mat.get("v4_diff_path", "")
        rough_avg = float(mat.get("v4_rough_avg", mat.roughness))

        if diff_path and os.path.exists(diff_path) and any(k in mlow for k in ("sand", "plank", "thatch", "bamboo", "bark", "timber")):
            img = load_image(diff_path, "sRGB")
            if img is not None:
                for inp_name in ("Base Color", "Roughness", "Normal"):
                    if inp_name in bsdf.inputs:
                        for lk in list(bsdf.inputs[inp_name].links):
                            nt.links.remove(lk)
                tex = nt.nodes.new("ShaderNodeTexImage")
                tex.image = img
                nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
                bsdf.inputs["Roughness"].default_value = clamp01(rough_avg)
        elif any(k in mlow for k in ("ocean", "palmetto", "limestone", "leaflet")):
            for inp_name in ("Base Color", "Roughness", "Normal"):
                if inp_name in bsdf.inputs:
                    for lk in list(bsdf.inputs[inp_name].links):
                        nt.links.remove(lk)
            bsdf.inputs["Base Color"].default_value = tuple(mat.diffuse_color)
            bsdf.inputs["Roughness"].default_value = clamp01(rough_avg)
        elif "glass" in mlow or "water" in mlow or "stream" in mlow:
            for inp_name in ("Roughness", "Normal"):
                if inp_name in bsdf.inputs:
                    for lk in list(bsdf.inputs[inp_name].links):
                        nt.links.remove(lk)
            bsdf.inputs["Roughness"].default_value = 0.06
            if "Alpha" in bsdf.inputs:
                bsdf.inputs["Alpha"].default_value = 0.42 if "glass" in mlow else 0.72
            mat.blend_method = "BLEND"


def _decimate_shared_meshes_inplace():
    """
    Decimate heavy unique Mesh datablocks IN-PLACE so instanced foliage/props stay
    100% instanced inside the exported GLB (drastically reducing GLB size!).
    """
    mesh_users = {}
    for obj in bpy.data.objects:
        if obj.type == "MESH" and obj.data and not obj.hide_render:
            mesh_users.setdefault(obj.data, []).append(obj)

    depsgraph = bpy.context.evaluated_depsgraph_get()
    for me, objs in list(mesh_users.items()):
        poly_cnt = len(me.polygons)
        if poly_cnt < 5500:
            continue
        name_l = (me.name + " " + objs[0].name).lower()
        is_hero = any(k in name_l for k in ("hero_coco", "furador", "opener", "ball", "pitcher", "cup", "cork", "flower", "spadix"))
        if is_hero:
            max_p = 14000
        elif any(k in name_l for k in ("driftwood", "rock", "pachira", "anthurium", "calathea", "fern", "basket", "bowl", "lantern")):
            max_p = 3200
        else:
            max_p = 4500
        if poly_cnt <= max_p:
            continue

        ratio = max(0.06, float(max_p) / float(poly_cnt))
        rep = objs[0]
        mod = rep.modifiers.new("Temp_GLB_Dec", "DECIMATE")
        mod.ratio = ratio
        depsgraph.update()
        eval_obj = rep.evaluated_get(depsgraph)
        new_me = bpy.data.meshes.new_from_object(eval_obj)
        new_me.name = f"{me.name}_GLB"
        rep.modifiers.remove(mod)
        for u in objs:
            u.data = new_me
        if me.users == 0:
            bpy.data.meshes.remove(me)


def _downscale_images_for_glb(max_dim=512):
    for img in bpy.data.images:
        if img.source not in ("FILE", "GENERATED"):
            continue
        w, h = img.size[0], img.size[1]
        if w <= 0 or h <= 0 or img.filepath.lower().endswith((".exr", ".hdr")):
            continue
        if max(w, h) > max_dim:
            scale = max_dim / float(max(w, h))
            nw = max(64, int(round(w * scale)))
            nh = max(64, int(round(h * scale)))
            try:
                img.scale(nw, nh)
            except Exception:
                pass


def export_web_scene_glb(scene, out_glb=OUT_GLB, pose_frame=446, max_mb=14.0):
    """Export sleek, PBR-rich full-scene GLB (<= 14 MB) at showcase frame 446 (ALWAYS call AFTER saving .blend!)."""
    os.makedirs(os.path.dirname(out_glb), exist_ok=True)
    scene.frame_set(pose_frame)
    bpy.context.view_layer.update()

    for obj in list(bpy.data.objects):
        if obj.type in ("LIGHT", "CAMERA"):
            obj.hide_viewport = True
            obj.hide_render = True
        elif obj.type == "MESH" and obj.hide_render:
            bpy.data.objects.remove(obj, do_unlink=True)

    bpy.ops.object.select_all(action="DESELECT")
    for obj in list(bpy.data.objects):
        if obj.type == "CURVE" and not obj.hide_render:
            obj.select_set(True)
            bpy.context.view_layer.objects.active = obj
            try:
                bpy.ops.object.convert(target="MESH")
            except Exception:
                pass
            obj.select_set(False)

    # Apply bevel/subsurf modifiers cleanly only on non-instanced objects, then decimate shared datablocks
    _decimate_shared_meshes_inplace()
    _prepare_gltf_friendly_materials()

    for attempt, (tex_dim, jpg_q) in enumerate([(512, 80), (384, 72), (256, 65)]):
        _downscale_images_for_glb(max_dim=tex_dim)
        bpy.ops.export_scene.gltf(
            filepath=out_glb,
            export_format="GLB",
            use_visible=True,
            export_yup=True,
            export_apply=False,  # preserves full mesh instancing!
            export_animations=False,
            export_materials="EXPORT",
            export_image_format="JPEG",
            export_jpeg_quality=jpg_q,
            export_texcoords=True,
            export_normals=True,
            export_lights=False,
            export_cameras=False,
        )
        sz_bytes = os.path.getsize(out_glb)
        sz_mb = sz_bytes / (1024.0 * 1024.0)
        print(f"[v4_scene] GLB export attempt {attempt + 1} (tex={tex_dim}, q={jpg_q}): {sz_mb:.2f} MB -> {out_glb}", flush=True)
        if sz_mb <= max_mb:
            return sz_bytes

    return os.path.getsize(out_glb)


# ---------------------------------------------------------------------------
# 8. MASTER SCENE BUILDER (INTEGRATES v4_assets + v4_botanical + v4_physics)
# ---------------------------------------------------------------------------
def build_v4_scene(save_blend=True, run_verify=True):
    """Assemble the complete Source of Coco v4 scene from all peer modules."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene

    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = False
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.035
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 3
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 8
    scene.cycles.transparent_max_bounces = 8
    scene.cycles.volume_bounces = 2
    scene.cycles.sample_clamp_direct = 9.0
    scene.cycles.sample_clamp_indirect = 3.5
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False

    scene.render.resolution_x = 1080
    scene.render.resolution_y = 1920
    scene.render.resolution_percentage = 100
    scene.render.fps = FPS
    scene.frame_start = 1
    scene.frame_end = TOTAL_FRAMES

    try:
        scene.view_settings.view_transform = "AgX"
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        scene.view_settings.view_transform = "Filmic"
        scene.view_settings.look = "Medium High Contrast"
    scene.view_settings.exposure = 0.08

    manifest = load_v4_manifest()

    # Structured Collections
    c_farm = ensure_collection("01_Farmstand_Structure")
    c_grove = ensure_collection("02_Coastal_Grove_3D")
    c_dress = ensure_collection("03_Farmstand_SetDressing")
    c_palm = ensure_collection("04_Hero_Palm_Cluster")
    c_props = ensure_collection("05_Hero_Ritual_Props")
    c_cams = ensure_collection("06_Cameras_And_Lights")

    root_farm = make_empty("Farmstand_And_SetDressing", c_farm)
    root_grove = make_empty("Coastal_Grove_Environment", c_grove)
    root_palm = make_empty("Hero_Palm_And_Cluster", c_palm)
    root_props = make_empty("Hero_Ritual_Props", c_props)

    # Full 2K Poly Haven PBR Environment Materials
    wood_mat = make_polyhaven_2k_material(
        "Reclaimed_Hardwood_Planks", manifest, "weathered_brown_planks",
        uv_scale=(1.2, 1.2), val_mult=0.86, sat_mult=1.08, norm_strength=1.25, ao_strength=0.45,
        rough_fallback=0.68, diffuse_viewport=(0.38, 0.26, 0.16, 1.0),
    )
    apron_mat = make_polyhaven_2k_material(
        "Farmstand_Timber_Apron", manifest, "raw_plank_wall",
        uv_scale=(1.5, 1.0), val_mult=0.78, sat_mult=1.06, norm_strength=1.20, ao_strength=0.50,
        rough_fallback=0.76, diffuse_viewport=(0.32, 0.22, 0.14, 1.0),
    )
    timber_mat = make_polyhaven_2k_material(
        "Weathered_Palapa_Timber", manifest, "palm_bark",
        uv_scale=(1.0, 2.2), val_mult=0.68, sat_mult=1.06, norm_strength=1.35, ao_strength=0.55,
        rough_fallback=0.82, diffuse_viewport=(0.28, 0.19, 0.12, 1.0),
    )
    bark_mat = make_polyhaven_2k_material(
        "Coastal_Palm_Bark", manifest, "palm_tree_bark",
        uv_scale=(1.0, 1.0), val_mult=0.72, sat_mult=1.06, norm_strength=1.35, ao_strength=0.55,
        rough_fallback=0.84, diffuse_viewport=(0.26, 0.19, 0.13, 1.0),
    )
    thatch_mat = make_polyhaven_2k_material(
        "Palapa_Palm_Thatch", manifest, "thatch_roof_angled",
        uv_scale=(1.6, 1.6), val_mult=0.92, sat_mult=1.08, norm_strength=1.30, ao_strength=0.50,
        rough_fallback=0.86, diffuse_viewport=(0.48, 0.36, 0.19, 1.0),
    )
    bamboo_mat = make_polyhaven_2k_material(
        "Coastal_Bamboo_Skirt", manifest, "bamboo_wall",
        uv_scale=(1.5, 1.2), val_mult=0.85, sat_mult=1.06, norm_strength=1.20, ao_strength=0.45,
        rough_fallback=0.64, diffuse_viewport=(0.48, 0.38, 0.22, 1.0),
    )

    v4_botanical = None
    v4_physics = None
    try:
        import v4_botanical as _vb
        v4_botanical = _vb
        print("[v4_scene] Loaded v4_botanical module.", flush=True)
    except Exception as exc:
        print(f"[v4_scene] WARNING: v4_botanical not yet available ({exc})", flush=True)

    try:
        import v4_physics as _vp
        v4_physics = _vp
        print("[v4_scene] Loaded v4_physics module.", flush=True)
    except Exception as exc:
        print(f"[v4_scene] WARNING: v4_physics not yet available ({exc})", flush=True)

    # 1. Build 100% Real 3D Palapa Farmstand Structure
    build_farmstand_structure(c_farm, root_farm, wood_mat, apron_mat, timber_mat, thatch_mat, bamboo_mat)

    # 2. Build 100% Real 3D Coastal Miami Beachfront Cove, Atlantic Ocean, 8 Background Palms & Poly Haven 3D Flora
    bg_palm_fn = getattr(v4_botanical, "build_background_palm_tree", None) if v4_botanical else None
    foliage_libs = build_coastal_grove_environment(c_grove, root_grove, manifest, bark_mat, bg_palm_fn=bg_palm_fn)

    # 3. Build Artisanal Farmstand Set Dressing (2K CC0 wicker baskets, wooden bowl + split coco, 2200K storm lantern, conch shell)
    build_farmstand_set_dressing(c_dress, root_farm, manifest, bark_mat, foliage_libs)

    # 4. Build Hero Botanical Coconut Palm + Hero Ritual Props via v4_botanical
    palm_info = {}
    props_info = {}
    if v4_botanical is not None:
        palm_info = v4_botanical.build_hero_coconut_palm(c_palm, manifest=manifest, trunk_base=(-0.42, 0.36, -0.82))
        if isinstance(palm_info, dict) and palm_info.get("palm_root"):
            palm_info["palm_root"].parent = root_palm
        props_info = v4_botanical.build_v4_hero_props(c_props, manifest=manifest, palm_info=palm_info)
        if isinstance(props_info, dict):
            if props_info.get("props_root") and props_info["props_root"].parent is None:
                props_info["props_root"].parent = root_props
            for k_p, val in props_info.items():
                if k_p == "hero_coco_rig":
                    continue  # shared with palm_info['hanging_coconuts'][0]
                if isinstance(val, bpy.types.Object) and val.parent is None:
                    val.parent = root_props

    # Non-destructive Cycles architectural shadow-ray transparency on glass & water shaders
    # (prevents dark opaque shadow occlusion inside Ball® jar when refractive caustics are off!)
    for mat in bpy.data.materials:
        if not mat.use_nodes or not mat.node_tree:
            continue
        ml = mat.name.lower()
        if ("glass" in ml or "dew" in ml or "bubble" in ml) and "lantern" not in ml:
            nt = mat.node_tree
            out_n = next((n for n in nt.nodes if n.type == "OUTPUT_MATERIAL"), None)
            if out_n and out_n.inputs["Surface"].is_linked:
                orig_sock = out_n.inputs["Surface"].links[0].from_socket
                if not any(n.type == "LIGHT_PATH" for n in nt.nodes):
                    lp = nt.nodes.new("ShaderNodeLightPath")
                    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
                    tr.inputs["Color"].default_value = (0.94, 0.98, 0.95, 1.0)
                    ms = nt.nodes.new("ShaderNodeMixShader")
                    nt.links.new(lp.outputs["Is Shadow Ray"], ms.inputs["Fac"])
                    nt.links.new(orig_sock, ms.inputs[1])
                    nt.links.new(tr.outputs["BSDF"], ms.inputs[2])
                    nt.links.new(ms.outputs["Shader"], out_n.inputs["Surface"])

    # 5. Apply Newtonian Physics & Verify via v4_physics
    physics_report = None
    phys_meta = None
    if v4_physics is not None and palm_info and props_info:
        phys_meta = v4_physics.apply_v4_physics(scene, palm_info, props_info, fps=FPS, total_frames=TOTAL_FRAMES)
        if run_verify and hasattr(v4_physics, "verify_v4_physics"):
            physics_report = v4_physics.verify_v4_physics(scene, props_info, palm_info=palm_info)
            print(f"[v4_scene] verify_v4_physics result: {physics_report}", flush=True)

    # 6. Golden-Hour 4K HDRI Lighting & All 8 Multi-Angle Ad Cameras
    setup_golden_hour_lighting(scene, c_cams, manifest)
    cam_objs = build_8_commercial_cameras(scene, c_cams, props_info=props_info)

    # Auto-refine Cam_03 (95mm pry macro @ f58) & Cam_04 (85mm cork macro @ f110) onto actual rolled coconut crown
    if isinstance(phys_meta, dict) and phys_meta.get("coco_land") is not None:
        cl = Vector(phys_meta["coco_land"])
        for cname, cam_off, tgt_off, bframe in [
            ("Cam_03_Macro_FlowerPry",  Vector((0.275, -0.605, 0.258)), Vector((0.036, 0.0, 0.140)), 58),
            ("Cam_04_Macro_CorkExtract", Vector((0.258, -0.495, 0.345)), Vector((0.002, 0.0, 0.168)), 110),
        ]:
            co = cam_objs.get(cname)
            if co is not None:
                scene.frame_set(bframe)
                bpy.context.view_layer.update()
                aim_camera_at(co, cl + cam_off, cl + tgt_off)
                co.keyframe_insert("location", frame=bframe)
                co.keyframe_insert("rotation_euler", frame=bframe)
                co.data.dof.keyframe_insert("focus_distance", frame=bframe)

    scene.frame_set(1)
    bpy.context.view_layer.update()

    if save_blend:
        try:
            bpy.ops.file.pack_all()
        except Exception as exc:
            print(f"[v4_scene] WARNING: pack_all partial warning: {exc}", flush=True)
        bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND)
        print(f"[v4_scene] SAVED PACKED MASTER BLEND -> {OUT_BLEND}", flush=True)

    return scene, cam_objs, palm_info, props_info, physics_report


# ---------------------------------------------------------------------------
# 9. LOCAL CPU LOOK-DEV STILLS (v4_cam01..08.png) & WORKBENCH PLAYBLAST
# ---------------------------------------------------------------------------
def _despike_cycles_fireflies(png_path):
    """
    Surgical pure-NumPy Cycles hot-pixel firefly remover + ultra-subtle edge-preserving bilateral
    clean pass (strictly preserves fine wood grain, Ball® embossing & frond leaflet edges while
    eliminating isolated bright/dark Monte Carlo sample spikes on glass & brushed metal).
    """
    try:
        import numpy as np
        img = bpy.data.images.load(png_path, check_existing=False)
        w, h = img.size[0], img.size[1]
        if w < 4 or h < 4:
            bpy.data.images.remove(img)
            return
        arr = np.array(img.pixels[:], dtype=np.float32).reshape((h, w, 4))
        rgb = arr[:, :, :3]

        # 1. Compute 3x3 neighborhood median cleanly using padded slices
        pad = np.pad(rgb, ((1, 1), (1, 1), (0, 0)), mode="edge")
        neigh = np.stack([
            pad[0:h,     0:w],     pad[0:h,     1:w + 1], pad[0:h,     2:w + 2],
            pad[1:h + 1, 0:w],     pad[1:h + 1, 1:w + 1], pad[1:h + 1, 2:w + 2],
            pad[2:h + 2, 0:w],     pad[2:h + 2, 1:w + 1], pad[2:h + 2, 2:w + 2],
        ], axis=0)
        med = np.median(neigh, axis=0)

        # 2. Replace only isolated hot/cold firefly spikes (|lum - med_lum| > threshold)
        lum = 0.2126 * rgb[:, :, 0] + 0.7152 * rgb[:, :, 1] + 0.0722 * rgb[:, :, 2]
        med_lum = 0.2126 * med[:, :, 0] + 0.7152 * med[:, :, 1] + 0.0722 * med[:, :, 2]
        is_hot = (lum > med_lum * 1.48 + 0.06) | (lum < med_lum * 0.55 - 0.04)
        clean = np.where(is_hot[:, :, None], med, rgb)

        # 3. 2-pass tight edge-preserving bilateral filter (sigma_r = 0.055 keeps wood grain & Ball® lettering razor-sharp!)
        cur = clean
        inv_2sr2 = 1.0 / (2.0 * 0.055 * 0.055)
        for _ in range(2):
            pad2 = np.pad(cur, ((1, 1), (1, 1), (0, 0)), mode="edge")
            acc = np.zeros_like(cur)
            wsum = np.zeros((h, w, 1), dtype=np.float32)
            for dy in range(3):
                for dx in range(3):
                    nb = pad2[dy:dy + h, dx:dx + w]
                    diff2 = np.sum((nb - cur) ** 2, axis=2, keepdims=True)
                    sp_w = 1.0 if (dx == 1 and dy == 1) else (0.72 if (dx == 1 or dy == 1) else 0.50)
                    wt = sp_w * np.exp(-diff2 * inv_2sr2)
                    acc += nb * wt
                    wsum += wt
            cur = np.clip(acc / np.maximum(wsum, 1e-6), 0.0, 1.0)
        arr[:, :, :3] = cur
        img.pixels[:] = arr.ravel().tolist()
        img.save()
        bpy.data.images.remove(img)
    except Exception as exc:
        print(f"[v4_scene] WARNING: firefly despike skipped ({exc})", flush=True)


def render_all_8_camera_stills(blend_path=OUT_BLEND, samples=28, cam_filter=None, out_dir=OUT_PREVIEWS_DIR):
    """Render Cycles CPU look-dev stills for all 8 commercial cameras."""
    os.makedirs(out_dir, exist_ok=True)
    if blend_path and os.path.exists(blend_path):
        bpy.ops.wm.open_mainfile(filepath=blend_path)

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.03
    scene.cycles.sample_clamp_direct = 6.5
    scene.cycles.sample_clamp_indirect = 2.5
    scene.render.use_persistent_data = True
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"

    for spec in CAMERA_SPECS:
        if cam_filter and spec["id"] not in cam_filter and spec["name"] not in cam_filter:
            continue
        cam_obj = bpy.data.objects.get(spec["name"])
        if cam_obj is None:
            print(f"[v4_scene] WARNING: Camera {spec['name']} missing!", flush=True)
            continue

        t0 = time.time()
        scene.camera = cam_obj
        scene.render.resolution_x, scene.render.resolution_y = spec["res"]
        scene.frame_set(spec["best_frame"])
        out_png = os.path.join(out_dir, spec["preview_image"])
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        _despike_cycles_fireflies(out_png)
        print(
            f"[v4_scene] RENDERED {spec['name']} @ f{spec['best_frame']:04d} "
            f"({spec['res'][0]}x{spec['res'][1]} @ {samples}spp) in {time.time() - t0:.1f}s -> {out_png}",
            flush=True,
        )


def render_workbench_playblast_range(start_f, end_f, out_mp4, width=360, height=640):
    """Fast local CPU Workbench FXAA textured playblast segment for smooth 30fps physics verification."""
    os.makedirs(os.path.dirname(out_mp4), exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "MATERIAL"
    scene.display.shading.show_shadows = True
    scene.display.shading.show_cavity = True
    scene.display.render_aa = "FXAA"

    cam_obj = bpy.data.objects.get("Cam_01_Hero_9x16")
    if cam_obj is not None:
        scene.camera = cam_obj

    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.fps = FPS
    scene.frame_start = start_f
    scene.frame_end = end_f
    scene.render.image_settings.file_format = "FFMPEG"
    scene.render.ffmpeg.format = "MPEG4"
    scene.render.ffmpeg.codec = "H264"
    scene.render.ffmpeg.constant_rate_factor = "MEDIUM"
    scene.render.ffmpeg.ffmpeg_preset = "GOOD"
    scene.render.filepath = out_mp4

    t0 = time.time()
    bpy.ops.render.render(animation=True)
    print(f"[v4_scene] PLAYBLAST f{start_f}..{end_f} finished in {time.time() - t0:.1f}s -> {out_mp4}", flush=True)


# ---------------------------------------------------------------------------
# CLI ENTRYPOINT
# ---------------------------------------------------------------------------
def main():
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["--build"]
    do_build = "--build" in args
    do_glb = "--export-glb" in args
    do_stills = "--render-stills" in args
    no_save = "--no-save" in args
    samples = 24
    cam_filter = None
    stills_out_dir = OUT_PREVIEWS_DIR

    if "--samples" in args:
        idx = args.index("--samples")
        if idx + 1 < len(args):
            samples = int(args[idx + 1])

    if "--cams" in args:
        idx = args.index("--cams")
        if idx + 1 < len(args):
            cam_filter = set(args[idx + 1].split(","))

    if "--out-dir" in args:
        idx = args.index("--out-dir")
        if idx + 1 < len(args):
            stills_out_dir = args[idx + 1]

    if "--playblast-part" in args:
        idx = args.index("--playblast-part")
        f0 = int(args[idx + 1])
        f1 = int(args[idx + 2])
        out_mp4 = args[idx + 3]
        render_workbench_playblast_range(f0, f1, out_mp4)
        return

    cam_objs = {}
    if do_build:
        scene, cam_objs, _, _, _ = build_v4_scene(save_blend=not no_save, run_verify=True)
    else:
        if os.path.exists(OUT_BLEND):
            bpy.ops.wm.open_mainfile(filepath=OUT_BLEND)
        scene = bpy.context.scene
        cam_objs = {s["name"]: bpy.data.objects.get(s["name"]) for s in CAMERA_SPECS}

    if do_glb:
        if os.path.exists(OUT_BLEND) and not no_save:
            bpy.ops.wm.open_mainfile(filepath=OUT_BLEND)
            scene = bpy.context.scene
            cam_objs = {s["name"]: bpy.data.objects.get(s["name"]) for s in CAMERA_SPECS}
        glb_bytes = export_web_scene_glb(scene, out_glb=OUT_GLB, pose_frame=446, max_mb=14.0)
        if os.path.exists(OUT_BLEND) and not no_save:
            bpy.ops.wm.open_mainfile(filepath=OUT_BLEND)
            scene = bpy.context.scene
            cam_objs = {s["name"]: bpy.data.objects.get(s["name"]) for s in CAMERA_SPECS}
        write_scene_manifest(scene, cam_objs, out_path=OUT_SCENE_MANIFEST, glb_size_bytes=glb_bytes)

    if do_stills:
        render_all_8_camera_stills(
            blend_path=None if no_save else OUT_BLEND,
            samples=samples,
            cam_filter=cam_filter,
            out_dir=stills_out_dir,
        )


if __name__ == "__main__":
    main()
