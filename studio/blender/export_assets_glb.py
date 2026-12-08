"""Export standalone, PBR-packed 3D .glb hero assets for Source of Coco into assets_glb/."""
import os
import shutil
import sys
import bpy

sys.path.insert(0, "/home/antigravity/sourcecoco_studio")
from coco_and_furador import (
    load_hy3d_coconut,
    build_brazilian_furador,
    build_coco_flower_cap,
    build_conical_cork,
    set_bsdf,
)

OUT_DIR = "/home/antigravity/sourcecoco_studio/assets_glb"
PROPS_DIR = "/home/antigravity/sourcecoco_studio/props"
os.makedirs(OUT_DIR, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_opener_glb_material():
    mat = bpy.data.materials.new("Furador_Brushed_INOX_304")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.86, 0.87, 0.89, 1.0)
    bsdf.inputs["Metallic"].default_value = 1.0
    bsdf.inputs["Roughness"].default_value = 0.22
    set_bsdf(bsdf, "Specular", 0.65)
    return mat


def export_coconut(stem, out_name):
    reset_scene()
    load_hy3d_coconut(
        name=stem,
        stem=stem,
        target_height=0.160,
        hsv_hue=0.504 if "fresh" in stem else 0.500,
        hsv_sat=1.14 if "fresh" in stem else 1.05,
        hsv_val=0.86 if "fresh" in stem else 0.90,
    )
    out_path = os.path.join(OUT_DIR, out_name)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_materials="EXPORT",
        export_image_format="JPEG",
        export_texcoords=True,
        export_normals=True,
        export_apply=True,
    )
    print(f"EXPORTED: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


def export_furador():
    reset_scene()
    mat = make_opener_glb_material()
    build_brazilian_furador("Furador_de_Coco_INOX", mat)
    out_path = os.path.join(OUT_DIR, "furador_de_coco.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_materials="EXPORT",
        export_texcoords=True,
        export_normals=True,
        export_apply=True,
    )
    print(f"EXPORTED: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


def export_flower_cap():
    reset_scene()
    calyx_mat = bpy.data.materials.new("Calyx_Woody_GLB")
    calyx_mat.use_nodes = True
    c_bsdf = calyx_mat.node_tree.nodes["Principled BSDF"]
    c_bsdf.inputs["Base Color"].default_value = (0.18, 0.14, 0.048, 1.0)
    c_bsdf.inputs["Metallic"].default_value = 0.0
    c_bsdf.inputs["Roughness"].default_value = 0.76

    pith_mat = bpy.data.materials.new("Pruned_Underside_Pith")
    pith_mat.use_nodes = True
    p_bsdf = pith_mat.node_tree.nodes["Principled BSDF"]
    p_bsdf.inputs["Base Color"].default_value = (0.88, 0.83, 0.64, 1.0)
    p_bsdf.inputs["Metallic"].default_value = 0.0
    p_bsdf.inputs["Roughness"].default_value = 0.56

    build_coco_flower_cap("Coco_Flower_Cap", calyx_mat=calyx_mat, meat_mat=pith_mat)
    out_path = os.path.join(OUT_DIR, "coco_flower_cap.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_materials="EXPORT",
        export_texcoords=True,
        export_normals=True,
        export_apply=True,
    )
    print(f"EXPORTED: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


def export_conical_cork():
    reset_scene()
    cork_mat = bpy.data.materials.new("Conical_Cork_GLB")
    cork_mat.use_nodes = True
    bsdf = cork_mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.93, 0.88, 0.72, 1.0)
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Roughness"].default_value = 0.44
    build_conical_cork("Coconut_Conical_Cork", cork_mat=cork_mat)
    out_path = os.path.join(OUT_DIR, "coconut_conical_cork.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_materials="EXPORT",
        export_texcoords=True,
        export_normals=True,
        export_apply=True,
    )
    print(f"EXPORTED: {out_path} ({os.path.getsize(out_path) / 1024:.1f} KB)")


if __name__ == "__main__":
    export_coconut("miami_coconut_fresh", "miami_coconut_fresh.glb")
    export_coconut("miami_coconut_harvest", "miami_coconut_harvest.glb")
    export_furador()
    export_flower_cap()
    export_conical_cork()
    for fname in ("ball_jar.glb", "pitcher.glb", "tasting_cup.glb"):
        src = os.path.join(PROPS_DIR, fname)
        dst = os.path.join(OUT_DIR, fname)
        if os.path.exists(src):
            shutil.copy2(src, dst)
            print(f"COPIED: {dst} ({os.path.getsize(dst) / 1024:.1f} KB)")
