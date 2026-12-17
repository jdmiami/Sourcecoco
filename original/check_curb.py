"""Run inside Blender against the packed production Flow file, without rendering."""
import bpy,sys,runpy
from pathlib import Path
from mathutils import Vector
# From the project root, run once per clip with Blender 4.3.2:
# blender -b -Y original/Flow.blend --python-exit-code 1 -P original/check_curb.py -- open
clip=sys.argv[-1]
script='prep' if clip in ('open','taste') else 'take'
sys.argv+=['0','0','252','4']
stage=runpy.run_path(str(Path.cwd()/'original'/(script+'.py')))
s=bpy.context.scene
O=bpy.data.objects.get
action=stage[{'open':'openFruit','taste':'sample','strain-0':'pour','seal':'pour'}[clip]]
table={f'Hardwood_Plank_{i:02}' for i in range(6,14)}
legacy=[o for root in ['Farmstand_And_SetDressing','Coastal_Grove_Environment','Hero_Palm_And_Cluster'] for o in O(root).children_recursive if o.type in ('MESH','CURVE','SURFACE') and o.name not in table]
assert len(legacy)>100 and len([o for o in s.objects if o.name.startswith('Companion_')])==4

if script=='prep':
 # The companion must carry its weight on its flank, on one board.
 rear=O('Companion_1_Hero_Coconut_Body')
 flower=O('Companion_1_Coco_Flower_Cap_Rig_BractRosette')
 board=O('Hardwood_Plank_09')
 bpy.context.view_layer.update()
 top=max((board.matrix_world@v.co).z for v in board.data.vertices)
 pts=[rear.matrix_world@v.co for v in rear.data.vertices]
 assert abs(min(v.z for v in pts)-top)<1e-6
 contacts=[v for v in pts if abs(v.z-top)<1e-6]
 assert len(contacts)>=3 and all(-.103<v.x<-.002 and abs(v.y)<.309 for v in contacts)
 # Vertical projection of the uniform-density centre of the uncut hull.
 center=rear.matrix_world@Vector((-.00398263,-.0002978,.08649248))
 from mathutils.geometry import convex_hull_2d
 hull=convex_hull_2d([v.xy for v in contacts])
 support=[contacts[i].xy-center.xy for i in hull]
 crosses=[a.cross(b) for a,b in zip(support,support[1:]+support[:1])]
 assert len(hull)>=3 and (min(crosses)>0 or max(crosses)<0)
 assert .20<rear.matrix_world[2][2]<.38
 assert min((flower.matrix_world@v.co).z for v in flower.data.vertices)>top
 rest=rear.matrix_world.copy(),flower.matrix_world.copy()
 print('Stable rest',len(contacts),'contacts on plank 09',center,flush=True)
def snap(obj):
 return [round(k,5) for k in (*obj.matrix_world.translation,*obj.matrix_world.to_quaternion())]
def line():
 return [snap(O(name)) for name in ['Ball_Jar_Rig','Ball_Lid_Rig','Pitcher_Rig','Tasting_Cup_Rig']]
n={'open':310,'taste':222,'strain-0':181,'seal':90}[clip]
for i in range(n):
 action(i)
 bpy.context.view_layer.update()
 if script=='prep':assert rear.matrix_world==rest[0] and flower.matrix_world==rest[1]
 assert all(o.hide_render for o in legacy)
 assert all(not O(name).hide_render for name in table)
 assert (O('Ball_Jar_Rig').matrix_world.translation-Vector((.168,.005,0))).length<.0001
 assert O('Ball_Lid_Rig').location.z>=-1e-5
 if clip!='seal':assert O('Ball_Lid_Rig').location.z<.0001
 if script=='take':
  pos=O('Strainer').location
  if pos.z<.1625:assert (pos.xy-Vector((.168,.005))).length>.076
  assert pos.z>=.01263
  if clip=='seal' and i==0 or clip=='strain-0' and i==n-1:
   assert (pos-Vector((.265,.105,.01264))).length<1e-5
   assert (s.camera.location-Vector((.168,-.64116,.30258))).length<.00005
  if i in [0,n-1]: print('BOUNDARY',clip,i,line(),snap(O('Strainer')),snap(s.camera),flush=True)
 elif i in [0,n-1]:print('BOUNDARY',clip,i,line(),flush=True)
 if clip=='taste' and i==n-1:assert abs(O('Tasting_Cup_Rig').location.z)<1e-6
print('Verified',clip,n,'frames',len(legacy),'excluded objects',flush=True)
