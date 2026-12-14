"""One frame of the Miami jar pour, in memory. Use -- --still to write the PNG."""
import bpy,sys,math,random
from math import cos,sin,pi
from mathutils import Vector
from pathlib import Path
s=bpy.context.scene
O=s.objects.get
def ramp(x,a,b):
 t=max(0,min(1,(x-a)/(b-a)))
 return t*t*t*(10+t*(-15+t*6))
def fruit():
 # Reshape, retaining the actual contact timing, vertex colors and U-tool anchor.
 core=O('Coconut_Conical_Cork_Body')
 mesh=core.data
 for v in mesh.vertices:
  x,y,z=v.co
  a=math.atan2(y,x)
  t=z/.048
  r=.0056+.0027*ramp(t,0,.7)+.001*ramp(t,.7,.95)-.0006*ramp(t,.95,1)
  r*=1+.031*cos(3*a+4*t)+.016*sin(9*a+.4)
  v.co=(r*cos(a),r*sin(a),z+.00036*(.5+.5*sin(5*a))*max(0,1-7*t))
 for p in mesh.polygons:
  if len(p.vertices)>6:p.use_smooth=False
 mesh.update()
 # Re-seat the new larger foot when the plug has landed.
 rig=core.parent
 samples=[]
 for f in range(117,140):
  s.frame_set(f)
  h=min((core.matrix_world@v.co).z for v in mesh.vertices)
  samples.append((f,rig.location.z+(-h if f>=138 else max(0,-h))))
 for f,z in samples:
  rig.location.z=z;rig.keyframe_insert('location',index=2,frame=f)
 for f in (140,450):
  rig.location.z=samples[-1][1];rig.keyframe_insert('location',index=2,frame=f)
 print('Blunt foot diameter mm',min(v.co.xy.length for v in mesh.vertices)*2000)
 # Work in each cross-section's own coordinates. Preserve the ballistic
 # centerline and the matching endpoints through all 55 morphs.
 stream=O('Flow Coco_To_Pitcher')
 for k in stream.data.shape_keys.key_blocks:
  f=160 if k.name=='Basis' else int(k.name)
  for i in range(61):
   t=i/60
   ring=[k.data[i*18+j] for j in range(18)]
   mid=sum((p.co for p in ring),Vector())/18
   ratio=(.0046/.0068)*(1-.15*t)*(1-.28*ramp(f-4*t,192,210))
   ratio*=1-.79*ramp(f-3*t,208,214)
   if f>=210:ratio*=(.17+.83*ramp(t,0,.4))*(1-.74*ramp(f,210,214)*ramp(t,.48,1))
   for point in ring:point.co=mid+ratio*(point.co-mid)
   if f in (185,212,214) and i in (0,30,60):print('Pour mm',f,i,round(sum((p.co-mid).length for p in ring)/18*1000,3))
 # Rind. Grain running along the long axis, scattered lenticels, dark
 # pores and warm patches. Keep the existing scan and the cut crown.
 skin=O('Hero_Coconut_Body').active_material
 tree=skin.node_tree;L=tree.links.new
 def node(kind):return tree.nodes.new('ShaderNode'+kind)
 b=tree.nodes.get('Principled BSDF')
 alb=b.inputs['Base Color'];old=alb.links[0].from_socket
 co=node('TexCoord').outputs['Object']
 def grain(scale,stretch):
  mapping=node('VectorMath');mapping.operation='MULTIPLY';mapping.inputs[1].default_value=(1,1,stretch)
  L(co,mapping.inputs[0])
  n=node('TexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=3.2
  L(mapping.outputs[0],n.inputs['Vector']);return n.outputs['Fac']
 fibre=grain(480,.14);patch=grain(52,.63);pore=grain(660,.84)
 def tint(source,fac,low,high,a,c):
  ramp=node('ValToRGB');e=ramp.color_ramp.elements
  e[0].position=low;e[1].position=high;e[0].color=(*a,1);e[1].color=(*c,1)
  L(fac,ramp.inputs[0]);mix=node('MixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=1
  L(source,mix.inputs[1]);L(ramp.outputs[0],mix.inputs[2]);return mix.outputs[0]
 color=tint(old,patch,.26,.69,(.86,.59,.47),(1.04,1,.97))
 color=tint(color,fibre,.26,.66,(.73,.71,.55),(1.1,1.03,.95))
 color=tint(color,pore,.649,.72,(1,1,1),(.23,.11,.036))
 L(color,alb)
 bump=node('Bump');bump.inputs['Distance'].default_value=.00026;bump.inputs['Strength'].default_value=.34
 L(fibre,bump.inputs['Height']);L(bump.outputs['Normal'],b.inputs['Normal'])
 for link in list(b.inputs['Roughness'].links):tree.links.remove(link)
 rough=node('MapRange');rough.inputs[3].default_value=.27;rough.inputs[4].default_value=.55
 L(patch,rough.inputs[0]);L(rough.outputs[0],b.inputs['Roughness'])
 b.inputs['Coat Weight'].default_value=.065
 s.frame_set(1)
fruit()
import bpy,json,sys
from pathlib import Path
from mathutils import Vector
s=bpy.context.scene
s.frame_set(384)
assert s.camera.name=='Cam_07_Dolly_BallJarSeal'
assert s.render.fps==30 and not bpy.utils.blend_paths(absolute=True,packed=False)
s.frame_start=s.frame_end=384
s.render.engine='CYCLES'
s.render.resolution_x,s.render.resolution_y,s.render.resolution_percentage=1080,1920,100
s.render.use_border=False
s.render.use_motion_blur=False
s.cycles.samples=32
s.cycles.use_denoising=True
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGB'
s.render.image_settings.color_depth='16'
dg=bpy.context.evaluated_depsgraph_get()
def obj(name): return s.objects[name].evaluated_get(dg)
def minimum(o): return min((o.matrix_world@v.co).z for v in o.data.vertices)
jar_z=minimum(obj('BallJar_jar_glass'))
lid_z=minimum(obj('BallJar_lid_band'))
assert abs(jar_z)<.00001 and abs(lid_z)<.00001
liquid=obj('Ball_Jar_Liquid')
stream=s.objects['Flow Pitcher_To_Jar']
assert not stream.hide_render
mesh=bpy.data.meshes.new_from_object(stream.evaluated_get(dg),depsgraph=dg)
assert len(mesh.vertices)==18*61
def ring(i):
 return sum((stream.matrix_world@mesh.vertices[j].co for j in range(i*18,i*18+18)),Vector())/18
def pool_height(pos):
 inv=liquid.matrix_world.inverted()
 hit,pt,_,_=liquid.ray_cast(inv@pos,inv.to_3x3()@Vector((0,0,-1)))
 assert hit
 return (liquid.matrix_world@pt).z
top,mid,end=ring(0),ring(30),ring(60)
gap=end.z-pool_height(end)
assert 0<gap<.012
# Extend flight time to meet the actual dimple rather than the nominal fill level.
# Use the longitudinal quadratic from three cross sections. Keep the wet lip fixed.
q=2*(top.z+end.z-2*mid.z)
v=end.z-top.z-q
u=1.
for _ in range(6):
 u-=(top.z+v*u+q*u*u-(pool_height(end)-.0008))/(v+2*q*u)
assert 1.<u<1.1
for i in range(61):
 t=i/60
 dz=v*t*(u-1)+q*t*t*(u*u-1)
 center=ring(i)
 thin=((v+2*q*t)/(v+2*q*t*u))**.5
 for j in range(i*18,i*18+18):
  vert=mesh.vertices[j]
  point=stream.matrix_world@vert.co
  point=center+(point-center)*thin
  point.z+=dz
  vert.co=stream.matrix_world.inverted()@point
mesh.update()
stream.data=mesh
bpy.context.view_layer.update()
final=ring(60)
contact=pool_height(final+Vector((0,0,.02)))-final.z
assert .0006<contact<.001
result={'frame':384,'camera':s.camera.name,'dimensions':[1080,1920],'samples':32,'initial_gap_mm':round(gap*1000,3),'contact_depth_mm':round(contact*1000,3),'jar_z_mm':round(jar_z*1000,4),'lid_z_mm':round(lid_z*1000,4),'device':'preflight only'}
if '--still' in sys.argv:
 s.cycles.device='CPU'
 s.cycles.denoiser='OPENIMAGEDENOISE'
 out=Path('proof')
 out.mkdir(exist_ok=True)
 s.render.filepath=str((out/'Source-Coco-0384.png').resolve())
 result['device']='Cycles CPU'
 print('SC_TEST',result,flush=True)
 finished=bpy.ops.render.render(write_still=True)
 assert 'FINISHED' in finished and Path(s.render.filepath).stat().st_size>1000
 (out/'metrics.json').write_text(json.dumps(result,indent=2))
print('SC_CHECK',json.dumps(result))
