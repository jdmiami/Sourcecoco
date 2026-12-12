"""Render the changed areas with extra surrounding pixels for feathering."""
from pathlib import Path
import sys
import math
import bpy
from mathutils import Vector

scene=bpy.context.scene
scene.timeline_markers.clear()
render=scene.render
render.use_border=True
render.use_crop_to_border=True
render.image_settings.file_format='PNG'
render.image_settings.color_mode='RGB'
render.image_settings.color_depth='16'
render.image_settings.compression=15
scene.cycles.samples=8
scene.cycles.use_adaptive_sampling=False
scene.cycles.use_denoising=True
scene.cycles.denoiser='OPENIMAGEDENOISE'
render.use_persistent_data=True
objects=bpy.data.objects
Path('patches').mkdir(exist_ok=True)
camera,first,last=map(int,sys.argv[-3:])
scene.camera=next(obj for obj in scene.objects if obj.name.startswith(f'Cam_{camera:02d}_'))
width,height=(1920,1080) if camera==8 else (1080,1920)
render.resolution_x=width
render.resolution_y=height
render.resolution_percentage=100
scene.cycles.samples=12 if camera in (3,4) else 8

def ring_points(obj,radius,z0,z1):
    return [obj.matrix_world @ Vector((radius*math.cos(i*math.pi/8),radius*math.sin(i*math.pi/8),z)) for i in range(16) for z in (z0,z1)]

def bounds(pts,projection):
    clip=[projection @ point.to_4d() for point in pts]
    coords=[p.xyz / p.w for p in clip if p.w > 0]
    if not coords: return None
    x=[(p.x+1)*width*.5 for p in coords]
    y=[(p.y+1)*height*.5 for p in coords]
    pad=42 if camera in [3,4,5] else 24
    box=(max(0,int(min(x))-pad),max(0,int(min(y))-pad),min(width,int(max(x))+pad),min(height,int(max(y))+pad))
    return box if box[2]>box[0]+3 and box[3]>box[1]+3 else None

def area(box):
    return (box[2]-box[0])*(box[3]-box[1])

def merge(boxes):
    output=[]
    for box in boxes:
        if box is None: continue
        for idx,other in enumerate(output):
            combined=(min(box[0],other[0]),min(box[1],other[1]),max(box[2],other[2]),max(box[3],other[3]))
            if area(combined)<area(box)+area(other)+48000:
                output[idx]=combined
                break
        else:
            output.append(box)
    return output

for frame in range(first,last+1):
    scene.frame_set(frame)
    camera_obj=scene.camera
    projection=camera_obj.calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=width,y=height) @ camera_obj.matrix_world.inverted()
    groups=[ring_points(objects['Hero_Coconut_Rig'],.040,.121,.14),ring_points(objects['Coco_Flower_Cap_Rig'],.035,-.013,.023)]
    if frame>=102:
        groups.append(ring_points(objects['Coconut_Conical_Cork_Rig'],.011,-.002,.05))
    for x0,y0,x1,y1 in merge([bounds(group,projection) for group in groups]):
        render.border_min_x=(x0+.12)/width if x0 else 0
        render.border_min_y=(y0+.12)/height if y0 else 0
        render.border_max_x=min(1,(x1+.12)/width)
        render.border_max_y=min(1,(y1+.12)/height)
        render.filepath=str(Path('patches',f'{camera}_{frame:04d}_{x0}_{height-y1}.png').resolve())
        bpy.ops.render.render(write_still=True)
