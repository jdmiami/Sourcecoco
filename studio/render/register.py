"""Apply the final vertical tracking correction to Trip.blend.
Bake the small pitch changes into the camera and preserve the plate positions.
"""
from mathutils import Vector
import bpy
s=bpy.context.scene
cam=s.camera
jar=bpy.data.objects['Ball_Jar_Rig']
def ease(x):
 x=min(1,max(x,0))
 return x*x*x*(10+x*(-15+6*x))
for f in range(597,751):
 s.frame_set(f)
 target=jar.matrix_world.translation+Vector((0,0,.083+.003*(1-ease((f-597)/35))))
 plates=[(o,o.matrix_world.copy()) for o in cam.children if not o.hide_render]
 cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.keyframe_insert('rotation_euler',frame=f)
 bpy.context.view_layer.update()
 for o,original in plates:
  o.matrix_world=original
  o.keyframe_insert('rotation_euler',frame=f);o.keyframe_insert('location',frame=f)
s.frame_set(451)
