"""
Bake the Source Coco v4 15 s choreography onto the shipped static scene GLB.

Run:
  blender -b --python bake_sequence.py -- <out_dir>

Steps
  1. Import studio/viewer/source_coco_scene_v4.glb (static rest layout, no animation).
  2. Re-create hero objects that were stripped from the web GLB because they start hidden
     (conical cork, white-meat bore ring, pitcher / cup / jar coconut water).
  3. Run the ORIGINAL v4_physics.apply_v4_physics() choreography (450 frames @ 30 fps).
  4. Build the 8 ORIGINAL commercial cameras from v4_scene.build_8_commercial_cameras().
  5. Sample every animated object, pour stream and camera per frame in glTF Y-up space and write
     sequence_tracks.json, plus export the re-created / physics FX meshes to sequence_fx.glb.
"""
import json
import math
import os
import sys

import bpy
from mathutils import Euler, Matrix, Quaternion, Vector

REPO = "/home/antigravity/jdmiami/Sourcecoco"
BLENDER_DIR = os.path.join(REPO, "studio", "blender")
VIEWER_DIR = os.path.join(REPO, "studio", "viewer")
SCENE_GLB = os.path.join(VIEWER_DIR, "source_coco_scene_v4.glb")

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT_DIR = argv[0] if argv else os.path.join(REPO, "studio", "player")
os.makedirs(OUT_DIR, exist_ok=True)

if BLENDER_DIR not in sys.path:
    sys.path.insert(0, BLENDER_DIR)
import v4_physics  # noqa: E402
import v4_scene  # noqa: E402

FPS = 30
TOTAL = 450

# Blender Z-up -> glTF Y-up basis change (x, y, z) -> (x, z, -y)
C = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))
C_INV = C.inverted()


def log(*a):
    print("[bake]", *a, flush=True)


# ---------------------------------------------------------------------------
# 1. Import static scene
# ---------------------------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=SCENE_GLB)
original_names = {o.name for o in bpy.data.objects}
log("imported", len(original_names), "objects")

for o in bpy.data.objects:
    if o.rotation_mode != "XYZ":
        e = o.matrix_basis.to_euler("XYZ")
        o.rotation_mode = "XYZ"
        o.rotation_euler = e
bpy.context.view_layer.update()

O = bpy.data.objects.get
hero = O("Hero_Coconut_Rig")
hero_body = O("Hero_Coconut_Body")
props_parent = O("Hero_Ritual_Props")
pitcher_rig = O("Pitcher_Rig")
cup_rig = O("Tasting_Cup_Rig")
jar_rig = O("Ball_Jar_Rig")
lid_rig = O("Ball_Lid_Rig")

fx_coll = bpy.data.collections.new("Sequence_FX_Rebuilt")
scene.collection.children.link(fx_coll)


def water_material(name="Seq_Coco_Water", milky=0.14):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = (0.93, 0.95, 0.90, 1.0)
    b.inputs["Roughness"].default_value = 0.04
    b.inputs["IOR"].default_value = 1.333
    b.inputs["Transmission Weight"].default_value = 1.0 - milky
    b.inputs["Alpha"].default_value = 0.62
    m.blend_method = "BLEND"
    return m


def plain_material(name, rgb, rough=0.6):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = (*rgb, 1.0)
    b.inputs["Roughness"].default_value = rough
    return m


WATER = water_material()


def add_cylinder(name, radius, depth, z_center, parent, mat, verts=40):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=(0, 0, 0))
    ob = bpy.context.active_object
    ob.name = name
    ob.data.name = name + "_M"
    for c in list(ob.users_collection):
        c.objects.unlink(ob)
    fx_coll.objects.link(ob)
    ob.parent = parent
    ob.location = (0.0, 0.0, z_center)
    ob.data.materials.append(mat)
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob


def local_bounds(rig):
    bpy.context.view_layer.update()
    inv = rig.matrix_world.inverted()
    pts = []
    for m in [c for c in rig.children_recursive if c.type == "MESH"]:
        xm = inv @ m.matrix_world
        pts += [xm @ Vector(c) for c in m.bound_box]
    mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
    mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    return mn, mx


# ---------------------------------------------------------------------------
# 2. Re-create hero objects stripped from the static web GLB
# ---------------------------------------------------------------------------
# 2a. Conical cork (standalone shipped GLB)
before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=os.path.join(VIEWER_DIR, "coconut_conical_cork.glb"))
created = [o for o in bpy.data.objects if o not in before]
cork_mesh = next(o for o in created if o.type == "MESH")
mw = cork_mesh.matrix_world.copy()
cork_rig = bpy.data.objects.new("Coconut_Conical_Cork_Rig", None)
fx_coll.objects.link(cork_rig)
cork_mesh.parent = None
cork_mesh.matrix_world = mw
for o in created:
    if o is not cork_mesh:
        bpy.data.objects.remove(o, do_unlink=True)
for c in list(cork_mesh.users_collection):
    c.objects.unlink(cork_mesh)
fx_coll.objects.link(cork_mesh)
cork_mesh.name = "Coconut_Conical_Cork_Body"
cork_mesh.rotation_mode = "XYZ"
cork_mesh.parent = cork_rig
cmn, cmx = local_bounds(cork_rig)
log("cork bounds", tuple(round(v, 4) for v in cmn), tuple(round(v, 4) for v in cmx))
cork_mesh.location.z -= cmn.z  # base of cone on rig origin (physics expects z-min = 0)

# 2b. White-meat bore ring on hero crown (revealed at f102 by physics)
hmn, hmx = local_bounds(hero)
log("hero coconut local bounds", tuple(round(v, 4) for v in hmn), tuple(round(v, 4) for v in hmx))
bore_z = max(0.115, min(0.155, hmx.z - 0.0042))
bpy.ops.mesh.primitive_torus_add(major_radius=0.0118, minor_radius=0.0036, major_segments=32, minor_segments=10)
bore = bpy.context.active_object
bore.name = "Hero_Coconut_Bore"
for c in list(bore.users_collection):
    c.objects.unlink(bore)
fx_coll.objects.link(bore)
bore.parent = hero
bore.location = (0.0, 0.0, bore_z - 0.0012)
bore.data.materials.append(plain_material("Seq_Coconut_WhiteMeat", (0.95, 0.93, 0.86), 0.45))
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.0094, depth=0.003)
hole = bpy.context.active_object
hole.name = "Hero_Coconut_Bore_Cavity"
for c in list(hole.users_collection):
    c.objects.unlink(hole)
fx_coll.objects.link(hole)
hole.parent = bore
hole.location = (0.0, 0.0, 0.0002)
hole.data.materials.append(plain_material("Seq_Bore_Cavity", (0.10, 0.09, 0.07), 0.8))

# 2c. Coconut water volumes (same dimensions as v4_botanical.build_v4_hero_props)
pitcher_liquid = add_cylinder("Pitcher_Liquid", 0.0392, 0.106, 0.0055 + 0.053, pitcher_rig, WATER)
cup_liquid = add_cylinder("Cup_Liquid", 0.0170, 0.049, 0.0050 + 0.0245, cup_rig, WATER, verts=32)

before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=os.path.join(VIEWER_DIR, "ball_jar.glb"))
created = [o for o in bpy.data.objects if o not in before]
jar_liquid = None
for o in created:
    if o.type == "MESH" and "coco_water" in o.name.lower():
        jar_liquid = o
if jar_liquid is not None:
    _mw_keep = jar_liquid.matrix_world.copy()
    jar_liquid.parent = None
    jar_liquid.matrix_world = _mw_keep
_drop = [o.name for o in created if o is not jar_liquid]
for n in _drop:
    ob = bpy.data.objects.get(n)
    if ob is not None:
        bpy.data.objects.remove(ob, do_unlink=True)
if jar_liquid is not None:
    mw = jar_liquid.matrix_world.copy()
    jar_liquid.parent = None
    for c in list(jar_liquid.users_collection):
        c.objects.unlink(jar_liquid)
    fx_coll.objects.link(jar_liquid)
    jar_liquid.name = "Ball_Jar_Liquid"
    jar_liquid.rotation_mode = "XYZ"
    jar_liquid.parent = jar_rig
    jar_liquid.matrix_parent_inverse = Matrix.Identity(4)
    jar_liquid.matrix_basis = mw  # ball_jar.glb is authored in jar-local space
    jar_liquid.data.materials.clear()
    jar_liquid.data.materials.append(WATER)
log("jar liquid", jar_liquid.name if jar_liquid else None)

bpy.context.view_layer.update()

# ---------------------------------------------------------------------------
# 3. Run original physics choreography
# ---------------------------------------------------------------------------
fronds = [O(f"Hero_Palm_Frond_{i:02d}") for i in range(12)]
fronds = [f for f in fronds if f is not None]
sib_l = O("Hanging_Coconut_Sibling_L")
sib_r = O("Hanging_Coconut_Sibling_R")
palm_info = {
    "palm_root": O("Hero_Coconut_Palm_Root"),
    "trunk": O("Hero_Palm_Trunk"),
    "crownshaft": O("Hero_Palm_Crownshaft"),
    "spadix_root": O("Hero_Palm_Spadix_Root"),
    "fronds": fronds,
    "hanging_coconuts": [
        {"rig": hero, "body": hero_body, "home_loc": hero.matrix_world.translation.copy(),
         "home_rot": hero.matrix_world.to_euler("XYZ")},
        {"rig": sib_l, "body": O("Hanging_Coconut_Sibling_L_Body")},
        {"rig": sib_r, "body": O("Hanging_Coconut_Sibling_R_Body")},
    ],
}
props_info = {
    "hero_coco_rig": hero,
    "flower_cap_rig": O("Coco_Flower_Cap_Rig"),
    "bore_ring": bore,
    "conical_cork_rig": cork_rig,
    "furador_rig": O("Furador_Rig"),
    "pitcher_rig": pitcher_rig,
    "pitcher_liquid": pitcher_liquid,
    "cup_rig": cup_rig,
    "cup_liquid": cup_liquid,
    "jar_rig": jar_rig,
    "jar_liquid": jar_liquid,
    "jar_bubbles": None,
    "lid_rig": lid_rig,
    "lid_z_home": lid_rig.location.z,
    "water_mat": WATER,
    "stream_mat": WATER,
}
log("running apply_v4_physics ...")
phys_meta = v4_physics.apply_v4_physics(scene, palm_info, props_info, fps=FPS, total_frames=TOTAL)
log("physics summary", {k: v for k, v in phys_meta.items() if k not in ("beats", "fluid_fx")} if isinstance(phys_meta, dict) else phys_meta)
try:
    rep = v4_physics.verify_v4_physics(scene, props_info, palm_info=palm_info, verbose=False)
    log("verify_v4_physics passed:", rep.get("passed"), "checks:",
        {k: v.get("passed") if isinstance(v, dict) else v for k, v in (rep.get("checks") or {}).items()})
except Exception as exc:  # verification is informative only
    log("verify_v4_physics error", exc)
    rep = None

# ---------------------------------------------------------------------------
# 4. Original 8 commercial cameras
# ---------------------------------------------------------------------------
cam_coll = bpy.data.collections.new("06_Cameras_And_Lights")
scene.collection.children.link(cam_coll)
cam_objs = v4_scene.build_8_commercial_cameras(scene, cam_coll, props_info=props_info)
if isinstance(phys_meta, dict) and phys_meta.get("coco_land") is not None:
    cl = Vector(phys_meta["coco_land"])
    for cname, cam_off, tgt_off, bframe in [
        ("Cam_03_Macro_FlowerPry", Vector((0.275, -0.605, 0.258)), Vector((0.036, 0.0, 0.140)), 58),
        ("Cam_04_Macro_CorkExtract", Vector((0.258, -0.495, 0.345)), Vector((0.002, 0.0, 0.168)), 110),
    ]:
        co = cam_objs.get(cname)
        if co is not None:
            scene.frame_set(bframe)
            v4_scene.aim_camera_at(co, cl + cam_off, cl + tgt_off)
            co.keyframe_insert("location", frame=bframe)
            co.keyframe_insert("rotation_euler", frame=bframe)
            co.data.dof.keyframe_insert("focus_distance", frame=bframe)

# ---------------------------------------------------------------------------
# 5. Sample tracks
# ---------------------------------------------------------------------------
def has_anim(o):
    ad = o.animation_data
    return ad is not None and ad.action is not None


def r5(v):
    return round(float(v), 5)


tracked = []
for o in bpy.data.objects:
    if o.type in ("CAMERA", "LIGHT", "CURVE"):
        continue
    if has_anim(o):
        tracked.append(o)
# include parent-driven descendants that need explicit visibility (meshes under keyed-visibility rigs are keyed themselves)
tracked_names = [o.name for o in tracked]
log("tracked objects:", len(tracked), tracked_names)

curves = [o for o in bpy.data.objects if o.type == "CURVE"]
log("stream curves:", [c.name for c in curves])
cams = [cam_objs[s["name"]] for s in v4_scene.CAMERA_SPECS if s["name"] in cam_objs]

tracks = {o.name: {"m": [], "v": []} for o in tracked}
streams = {c.name: [] for c in curves}
cam_tracks = {c.name: {"p": [], "q": [], "lens": [], "focus": []} for c in cams}


def to_gltf_matrix(mw):
    return C @ mw @ C_INV


def vis(o):
    return not o.hide_render


for f in range(1, TOTAL + 1):
    scene.frame_set(f)
    for o in tracked:
        m = to_gltf_matrix(o.matrix_world)
        loc, rot, sca = m.decompose()
        tracks[o.name]["m"].append([r5(loc.x), r5(loc.y), r5(loc.z),
                                    r5(rot.x), r5(rot.y), r5(rot.z), r5(rot.w),
                                    r5(sca.x), r5(sca.y), r5(sca.z)])
        tracks[o.name]["v"].append(1 if vis(o) else 0)
    for c in curves:
        if not vis(c) or not c.data.splines:
            streams[c.name].append(None)
            continue
        mw = to_gltf_matrix(c.matrix_world) @ C  # curve points are in Blender local space
        pts = []
        bev = float(c.data.bevel_depth or 0.004)
        for p in c.data.splines[0].points:
            w = mw @ Vector((p.co.x, p.co.y, p.co.z))
            pts.append([r5(w.x), r5(w.y), r5(w.z), r5(bev * p.radius)])
        streams[c.name].append(pts)
    for c in cams:
        mw = c.matrix_world
        pos = C @ mw.translation.to_4d()
        R = (C.to_3x3() @ mw.to_3x3().normalized())
        q = R.to_quaternion()
        cam_tracks[c.name]["p"].append([r5(pos.x), r5(pos.y), r5(pos.z)])
        cam_tracks[c.name]["q"].append([r5(q.x), r5(q.y), r5(q.z), r5(q.w)])
        cam_tracks[c.name]["lens"].append(r5(c.data.lens))
        cam_tracks[c.name]["focus"].append(r5(c.data.dof.focus_distance))

# Drop tracks that never change (keeps JSON lean)
for name in list(tracks):
    ms = tracks[name]["m"]
    vs = tracks[name]["v"]
    if all(m == ms[0] for m in ms) and all(v == vs[0] for v in vs) and name in original_names:
        del tracks[name]
log("tracks kept:", len(tracks))

# ---------------------------------------------------------------------------
# 6. Export FX GLB (re-created hero objects + physics-generated FX meshes)
# ---------------------------------------------------------------------------
scene.frame_set(1)
fx_objects = [o for o in bpy.data.objects
              if o.name not in original_names and o.type in ("MESH", "EMPTY")
              and not o.name.startswith("MultiAngle_Ad_Cameras")]
fx_names = [o.name for o in fx_objects]
log("fx objects:", fx_names)
# Tracks are already sampled; drop keyed visibility/transform so the exporter sees every FX mesh.
for o in fx_objects:
    o.animation_data_clear()
    o.hide_render = False
    o.hide_viewport = False
    for c in o.users_collection:
        c.hide_viewport = False
        c.hide_render = False
bpy.context.view_layer.update()
bpy.ops.object.select_all(action="DESELECT")
for o in fx_objects:
    o.hide_set(False)
    o.select_set(True)
log("selected for export:", sum(1 for o in fx_objects if o.select_get()))
fx_path = os.path.join(OUT_DIR, "sequence_fx.glb")
bpy.ops.export_scene.gltf(
    filepath=fx_path,
    export_format="GLB",
    use_selection=True,
    export_yup=True,
    export_apply=False,
    export_animations=False,
    export_materials="EXPORT",
    export_cameras=False,
    export_lights=False,
)
log("wrote", fx_path, os.path.getsize(fx_path))

beats = [
    {"id": "snap", "label": "Snap", "title": "Palm Snap & Drop", "start": 1, "end": 44, "cam": "Cam_02_LowHero_PalmDrop"},
    {"id": "pry", "label": "Pry", "title": "Calyx Flower Cap Pry", "start": 45, "end": 72, "cam": "Cam_03_Macro_FlowerPry"},
    {"id": "cork", "label": "Cork", "title": "Plunge, 360° Twist & Cork", "start": 72, "end": 142, "cam": "Cam_04_Macro_CorkExtract"},
    {"id": "pour", "label": "Pour", "title": "Coconut → Pitcher Pour", "start": 142, "end": 236, "cam": "Cam_05_Backlit_CocoPour"},
    {"id": "taste", "label": "Taste", "title": "Tasting Cup Pour", "start": 236, "end": 302, "cam": "Cam_06_TopDown_Editorial"},
    {"id": "seal", "label": "Seal", "title": "Ball® Jar Fill & 540° Seal", "start": 302, "end": 450, "cam": "Cam_07_Dolly_BallJarSeal"},
]
out = {
    "schema": "sourcecoco-sequence-v1",
    "source": "v4_physics.apply_v4_physics + v4_scene.build_8_commercial_cameras (Blender %s)" % bpy.app.version_string,
    "space": "gltf_yup_meters_world",
    "fps": FPS,
    "frames": TOTAL,
    "beats": beats,
    "physics_verified": bool(rep and rep.get("passed")),
    "fx_nodes": fx_names,
    "tracks": tracks,
    "streams": streams,
    "cameras": [{
        "name": c.name,
        "label": next(s["label"] for s in v4_scene.CAMERA_SPECS if s["name"] == c.name),
        "aspect": next(s["aspect"] for s in v4_scene.CAMERA_SPECS if s["name"] == c.name),
        "sensor": 36.0,
        **cam_tracks[c.name],
    } for c in cams],
}
tracks_path = os.path.join(OUT_DIR, "sequence_tracks.json")
with open(tracks_path, "w") as fh:
    json.dump(out, fh, separators=(",", ":"))
log("wrote", tracks_path, os.path.getsize(tracks_path))
