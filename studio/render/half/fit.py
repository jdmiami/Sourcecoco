"""Check hidden contact over every frame of approach, engagement and recoil."""
import bpy as b,numpy as np
from mathutils.bvhtree import BVHTree
s=b.context.scene;s.frame_set(90)
def mesh(n):
 o=next(o for o in s.objects if o.name.startswith(n))
 g=o.evaluated_get(b.context.evaluated_depsgraph_get()).to_mesh()
 p=np.empty(len(g.vertices)*3,'f');g.vertices.foreach_get('co',p);p=p.reshape(-1,3)*1000
 return o,p,[tuple(f.vertices) for f in g.polygons if p[f.vertices[0],2]>198 or o.parent==s.objects['Wide mouth | helical band']]
def tree(ob):
 o,p,f=ob
 A=np.array(s.objects["Ball | 64 US fl oz"].matrix_world.inverted()@o.matrix_world)
 return BVHTree.FromPolygons(p@A[:3,:3].T+1000*A[:3,3],f)
j=[tree(mesh(k)) for k in ['Moulded','8 mm lead']]
parts=[mesh(k) for k in ['Tin seal','96 pressed']]
for i in range(1,91):
 s.frame_set(i);lid=s.objects['Wide mouth | helical band'];jar=s.objects['Ball | 64 US fl oz']
 if i>=40:assert abs((lid.rotation_euler.z-jar.rotation_euler.z)/(3*3.14159265359)*.012+.21018-lid.location.z)<.000001
 if 1000*lid.location.z>225.61:continue
 for part in parts:
  lid_tree=tree(part)
  for k,t in enumerate(j):
   hit=t.overlap(lid_tree)
   if hit:raise ValueError((i,part[0].name,k,len(hit)))
print('All 90 poses clear of glass and thread penetration')
