"""Surface work on the production coconut and its two closed companions."""
from math import cos,sin,pi,sqrt,acos,atan2
from pathlib import Path
from mathutils import Vector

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
 link(photo('skin'),dye.inputs[1]);dye.inputs[2].default_value=(.335,.48,.35,1)
 color=dye.outputs[0]
 pore=photo('pore')
 bump=new('Bump')
 bump.inputs['Strength'].default_value=.38;bump.inputs['Distance'].default_value=.0004
 link(pore,bump.inputs['Height'])

 link(bump.outputs[0],bs.inputs['Normal'])
 mix=new('MixRGB')
 mix.inputs[0].default_value=1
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
  # Three outlines with different shoulder widths and unequal basal taper.
  k=[1.041,.932,.807][n]+[.12,-.37,-.21][n]*max(0,1-h*1.57)**1.38
  k+=[-.065,.042,.10][n]*sin(2*pi*(h-.35))
  k+=.049*sin(3*a+2*h+n)+.008*cos(7*a-h)
  v.co.x=x*(1+f*(k-1))+.0056*sin(pi*h)*f*cos(n+h*2)
  v.co.y=y*(1+f*(k-1-.025*cos(n)))+.0021*sin(pi*h)*f*sin(n+h*2)
  # Match the pith height at the inner boundary and remove the raised torus.
  newR=sqrt(v.co.x**2+v.co.y**2)
  if z>.10 and newR<.045:
   t=max(0,min(1,(.045-newR)/.009))
   z+=(shoulder(newR)-z)*t*t*(3-2*t)
  v.co.z=z if hero else z*[.85,1,1.118][n]
  us.append((.5+a/(2*pi),1-acos(max(-1,min(1,2*h-1)))/pi))
 uv=data.uv_layers.new(name='Rind')
 for poly in data.polygons:
  uvset=[us[k]for k in poly.vertices]
  seam=max(x for x,y in uvset)-min(x for x,y in uvset)>.5
  for i,(x,y)in zip(poly.loop_indices,uvset):uv.data[i].uv=(x+int(seam and x<.5),y)
 data.update()
 if not hero:
  # The long fruit is modelled from its pointed end. After sculpting,
  # seat its broad flank on plank 09. The hull support triangle under the
  # centre of mass gives the roll and pitch, with the stem facing left.
  if n==2:
   ob.rotation_euler=(-1.085377,.9343466,2.5536125)
   ob.location.xy=(-.006687,.177791)
  orient=ob.rotation_euler.to_matrix()
  ob.location.z=-min((orient@v.co).z for v in data.vertices)
  crown=O('Companion_%d_Coco_Flower_Cap_Rig_BractRosette'%(0 if n==0 else 1))
  if n==2:
   plank=O('Hardwood_Plank_09')
   bpy.context.view_layer.update()
   ob.location.z+=max((plank.matrix_world@v.co).z for v in plank.data.vertices)
   crown.rotation_euler=ob.rotation_euler
  crown.location=ob.location+orient@Vector((0,0,.1334*[.85,1,1.118][n]))
  bracts(crown,n)

def recess():
 # Replace the broad, proud legacy cut shell with a shallow annulus.
 # Use the actual inner ring of the rind for a gapless outside seam.
 O('Crown • torn yellow husk').hide_render=True
 h=O('Hero_Coconut_Body')
 import bmesh
 bm=bmesh.new();bm.from_mesh(h.data)
 rim=[v.co.copy() for v in bm.verts if v.is_boundary and v.co.z>.125]
 bm.free()
 print('RIM',len(rim))
 rim.sort(key=lambda v:atan2(v.y,v.x))
 if len(rim)<8:
  rim=[Vector((.0208*cos(i*pi/80),.0208*sin(i*pi/80),.133)) for i in range(160)]
 vs=[];faces=[];colors=[];N=len(rim)
 for j in range(9):
  for i,v in enumerate(rim):
   a=atan2(v.y,v.x)
   u=j/8
   rr=v.xy.length*(1-u)+(.00965+.00018*sin(9*a))*u
   z=(1-u)*v.z+u*.1325+.00013*sin(117*a)*sin(pi*u)
   vs.append((cos(a)*rr,sin(a)*rr,z))
   m=.85+.12*cos(89*a)+.12*sin(47*a)
   colors.append([k*m for k in (.39-.22*u**4,.38-.31*u**4,.14-.12*u**4)])
   if j:
    b=i+(j-1)*N;d=(i+1)%N+(j-1)*N
    faces.append((b,d,d+N,b+N))
 mesh=bpy.data.meshes.new('Trimmed flesh');mesh.from_pydata(vs,[],faces)
 att=mesh.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
 att.data.foreach_set('color',[x for col in colors for x in (*col,1)])
 coloured(mesh,'Raw pith')
 ob=bpy.data.objects.new('Flush inner collar',mesh)
 bpy.context.scene.collection.objects.link(ob);ob.parent=h
def apply():
 bracts(O('Coco_Flower_Cap_Rig_BractRosette'),1)
 for j,n in enumerate((0,2)):skin(O('Companion_%d_Hero_Coconut_Body'%j),n,False)
 skin(O('Hero_Coconut_Body'),1,True)
 recess()
