"""Surface work on the production coconut and its two closed companions."""
from math import cos,sin,pi,sqrt,acos,atan2
from pathlib import Path
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from calyx import cap
import bpy,random
root=Path(__file__).parent
O=bpy.data.objects.get
def coloured(mesh,mat):
 m=bpy.data.materials.new(mat)
 m.use_nodes=True
 t=m.node_tree
 albedo=t.nodes.new('ShaderNodeVertexColor');albedo.layer_name='Pigment'
 bs=t.nodes.get('Principled BSDF')
 t.links.new(albedo.outputs[0],bs.inputs['Base Color'])
 noise=t.nodes.new('ShaderNodeTexNoise')
 noise.inputs['Scale'].default_value=164
 noise.inputs['Detail'].default_value=3
 bump=t.nodes.new('ShaderNodeBump')
 bump.inputs['Strength'].default_value=.34;bump.inputs['Distance'].default_value=.000125
 t.links.new(noise.outputs[0],bump.inputs['Height']);t.links.new(bump.outputs[0],bs.inputs['Normal'])
 bs.inputs['Roughness'].default_value=.50
 mesh.materials.append(m)
def shoulder(r):
 return .13346-12.9*max(0,r-.016)**2
def bracts(ob,n):
 v,c,tri=cap(n)
 # Tuck the edges down the shoulder. Leave a slight, irregular rolled edge.
 for i,(x,y,z) in enumerate(v):
  r=sqrt(x*x+y*y)
  if z<.007:
   floor=shoulder(r)-.1334
   v[i][2]=floor+.00049+max(0,z-.00196)*.84
 mesh=bpy.data.meshes.new('Sheathing green calyx')
 mesh.from_pydata(v,[],[t[::-1] for t in tri])
 colors=mesh.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
 colors.data.foreach_set('color',[x for col in c for x in (*col,1)])
 for f in mesh.polygons:f.use_smooth=True
 coloured(mesh,'Cuticle and sun-dried sepal edges')
 ob.data=mesh
 mod=ob.modifiers.new('Dry edge','SOLIDIFY');mod.thickness=.00018;mod.offset=-1
def skin(ob,n,hero):
 data=ob.data=ob.data.copy()
 m=data.materials[0]=data.materials[0].copy()
 t=m.node_tree;bs=next(k for k in t.nodes if k.type=='BSDF_PRINCIPLED')
 new=lambda name:t.nodes.new('ShaderNode'+name)
 link=t.links.new
 coords=new('UVMap');coords.uv_map='Rind'
 def photo(key):
  a=new('TexImage')
  a.image=bpy.data.images.load(str(root/(key+str((2*n+1)%5)+'.jpg')))
  if key=='pore':a.image.colorspace_settings.name='Non-Color'
  link(coords.outputs[0],a.inputs[0])
  return a.outputs[0]
 dye=new('MixRGB');dye.blend_type='MULTIPLY';dye.inputs[0].default_value=1
 link(photo('skin'),dye.inputs[1]);dye.inputs[2].default_value=(.49,.64,.44,1)
 color=dye.outputs[0]
 pore=photo('pore')
 bump=new('Bump')
 bump.inputs['Strength'].default_value=.38;bump.inputs['Distance'].default_value=.0004
 link(pore,bump.inputs['Height'])
 if bs.inputs['Normal'].links:link(bs.inputs['Normal'].links[0].from_socket,bump.inputs['Normal'])
 link(bump.outputs[0],bs.inputs['Normal'])
 mix=new('MixRGB')
 mix.inputs[0].default_value=.82
 link(bs.inputs['Base Color'].links[0].from_socket,mix.inputs[1]);link(color,mix.inputs[2])
 # The trimmed shoulder stays registered to the pry, bore and cork.
 mask=new('Attribute');mask.attribute_name='Rind blend'
 base=new('MixRGB')
 link(mask.outputs['Fac'],base.inputs[0])
 link(bs.inputs['Base Color'].links[0].from_socket,base.inputs[1])
 link(mix.outputs[0],base.inputs[2]);link(base.outputs[0],bs.inputs['Base Color'])
 attr=data.attributes.new(name='Rind blend',type='FLOAT',domain='POINT')
 us=[]
 for i,v in enumerate(data.vertices):
  x,y,z=v.co
  a=atan2(y,x)
  h=z/.135
  r=sqrt(x*x+y*y)
  f=1 if h<.78 else min(1,max(0,(r-.015+.0022*cos(13*a)+.0015*sin(41*a))/.013))
  attr.data[i].value=f
  taper=max(0,1-h*2)
  k=[1.036,.996,.935][n]+[.11,.018,-.221][n]*taper**1.7
  k+=.022*sin(3*a+2*h+n)+.008*cos(7*a-h)
  v.co.x=x*(1+f*(k-1))+.0029*sin(pi*h)*f*cos(n+h*2)
  v.co.y=y*(1+f*(k-1-.025*cos(n)))+.0021*sin(pi*h)*f*sin(n+h*2)
  # Match the pith height at the inner boundary and remove the raised torus.
  newR=sqrt(v.co.x**2+v.co.y**2)
  if z>.10 and newR<.045:
   t=max(0,min(1,(.045-newR)/.012))
   z+=(shoulder(newR)-z)*t*t*(3-2*t)
  v.co.z=z if hero else z*[.927,1,1.046][n]
  us.append((.5+a/(2*pi),1-acos(max(-1,min(1,2*h-1)))/pi))
 uv=data.uv_layers.new(name='Rind')
 for poly in data.polygons:
  uvset=[us[k]for k in poly.vertices]
  seam=max(x for x,y in uvset)-min(x for x,y in uvset)>.5
  for i,(x,y)in zip(poly.loop_indices,uvset):uv.data[i].uv=(x+int(seam and x<.5),y)
 data.update()
 if not hero:
  orient=ob.rotation_euler.to_matrix()
  ob.location.z=-min((orient@v.co).z for v in data.vertices)
  crown=O('Companion_%d_Coco_Flower_Cap_Rig_BractRosette'%(0 if n==0 else 1))
  crown.location=ob.location+orient@Vector((0,0,.1334*[.927,1,1.046][n]))
  bracts(crown,n)
 dew(ob,n)
def dew(ob,n):
 # Half-domes aligned to the actual local rind normal. No loose particle cloud.
 rng=random.Random(n+823)
 data=ob.data;vs=[v.co for v in data.vertices]
 tree=BVHTree.FromPolygons(vs,[p.vertices[:] for p in data.polygons])
 points=[];faces=[];centers=[]
 for i in range(270):
  a=rng.random()*pi*2;z=rng.uniform(.021,.119)
  axis=Vector((cos(a),sin(a),0))
  loc,norm,_,_=tree.ray_cast(axis*.11+Vector((0,0,z)),-axis)
  if loc is None or norm.dot(axis)<.45:continue
  size=.00022+.00143*rng.random()**4
  if any((loc-q).length<size+qr for q,qr in centers):continue
  centers.append((loc,size))
  u=norm.cross(Vector((0,0,1))).normalized()
  v=norm.cross(u)
  for j in range(7):
   angle=j*pi/11
   for k in range(12):
    theta=k*pi/6
    point=loc+size*(norm*(.635*cos(angle)-.023)+(u*cos(theta)+v*sin(theta)*1.06)*sin(angle))
    b=len(points);points.append(point)
    if j:
     h=b+1 if k<11 else b-11
     faces.append((b-12,b,h,h-12))
 mesh=bpy.data.meshes.new('Condensed beads')
 mesh.from_pydata(points,[],faces)
 for p in mesh.polygons:p.use_smooth=True
 drop=bpy.data.objects.new('Cool dew',mesh)
 bpy.context.scene.collection.objects.link(drop);drop.parent=ob
 m=bpy.data.materials.new('Surface water');m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 bs.inputs['Roughness'].default_value=.08
 bs.inputs['IOR'].default_value=1.333
 bs.inputs['Transmission Weight'].default_value=1
 mesh.materials.append(m)
def apply():
 bracts(O('Coco_Flower_Cap_Rig_BractRosette'),1)
 for j,n in enumerate((0,2)):skin(O('Companion_%d_Hero_Coconut_Body'%j),n,False)
 skin(O('Hero_Coconut_Body'),1,True)
