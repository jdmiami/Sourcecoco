"""Second unit, frames 451-750. Track the jar in camera space while the sets move."""
import bpy,random,math,os
from mathutils import Vector,Matrix
from math import sin,cos,pi,exp
from pathlib import Path
s=bpy.context.scene;O=bpy.data.objects.get
s.frame_end=750;s.frame_set(450);s.timeline_markers.clear()
jar,lid=O('Ball_Jar_Rig'),O('Ball_Lid_Rig')
camera=s.camera
keep=[jar,lid,*jar.children_recursive,*lid.children_recursive,camera]
for o in keep:
 m=o.matrix_world.copy()
 if o in (jar,lid,camera):o.parent=None
 o.animation_data_clear();o.matrix_world=m
for o in list(s.objects):
 if o not in keep: bpy.data.objects.remove(o,do_unlink=True)
camera.data.animation_data_clear()
camera.data.dof.aperture_fstop=8.5;camera.data.dof.focus_distance=.45
s.frame_start=451
s.view_settings.exposure=-.12
s.render.use_persistent_data=True
jar.location=(0,0,0);lid.location=(0,0,.14965)
jar.rotation_euler=lid.rotation_euler=(0,0,0)
camera.location=(0,-.474,.137)
camera.rotation_euler=(Vector((0,0,.086))-camera.location).to_track_quat('-Z','Y').to_euler()
s.camera=camera
s.frame_set(451)
def key(o,*keys):
 for k in keys:o.keyframe_insert(k,frame=f)
def show(o,a,b):
 for t,state in [(450,True),(a,False),(b+1,True)]:
  o.hide_render=o.hide_viewport=state
  for n in ('hide_render','hide_viewport'):o.keyframe_insert(n,frame=t)
def ease(x):
 x=max(0,min(1,x));return x*x*x*(10+x*(-15+6*x))
def light(name,loc,power,size,h,col):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='RECTANGLE';d.size=size;d.size_y=h;d.color=col
 o=bpy.data.objects.new(name,d);s.collection.objects.link(o);o.location=loc
 o.rotation_euler=(Vector((0,0,.083))-o.location).to_track_quat('-Z','Y').to_euler()
 return o
left=light('Window',(-.31,-.21,.25),4,.095,.45,(1,.91,.76))
right=light('Rim',(.24,.15,.18),5,.08,.33,(.84,.96,1))
top=light('Bounce',(-.04,.07,.45),2,.32,.22,(1,.97,.9))
def mat(name,c,r,metal=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 b=m.node_tree.nodes.get('Principled BSDF');b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal
 return m
def block(name,dim,bev,m):
 bpy.ops.mesh.primitive_cube_add(size=1)
 o=bpy.context.object;o.name=name;o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 b=o.modifiers.new('Roundovers','BEVEL');b.width=bev;b.segments=4
 o.data.materials.append(m);return o
def panel(name,mat):
 bpy.ops.mesh.primitive_plane_add(size=1)
 obj=bpy.context.object;obj.name=name;obj.data.materials.append(mat);obj.visible_shadow=False
 return obj
def newmat(name):
 m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear()
 return m,nt.nodes.new,nt.links.new
m,new,link=newmat('Contact penumbra')
out=new('ShaderNodeOutputMaterial');a=new('ShaderNodeBsdfTransparent')
uv=new('ShaderNodeTexCoord');dist=new('ShaderNodeVectorMath');dist.operation='DISTANCE';dist.inputs[1].default_value=(.5,.5,0);link(uv.outputs['UV'],dist.inputs[0])
r=new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.07,.055,.045,1);r.color_ramp.elements[1].position=.494
e=r.color_ramp.elements.new(.238);e.color=(.27,.255,.23,1)
r.color_ramp.interpolation='EASE';link(dist.outputs['Value'],r.inputs[0]);link(r.outputs[0],a.inputs[0]);link(a.outputs[0],out.inputs[0])
shadow=panel('Soft contact',m);shadow.scale=(.147,.143,1);show(shadow,597,750)
# Ice floats and settles around the base on the first impact. Leave a clear cylinder for glass.
rng=random.Random(226)
ice=mat('Glacier',(.81,.956,1),.077)
bs=ice.node_tree.nodes.get('Principled BSDF')
bs.inputs['Transmission Weight'].default_value=.87;bs.inputs['IOR'].default_value=1.31
noise=ice.node_tree.nodes.new('ShaderNodeTexNoise');noise.inputs['Scale'].default_value=4
bump=ice.node_tree.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.28;bump.inputs['Distance'].default_value=.001
ice.node_tree.links.new(noise.outputs[0],bump.inputs['Height']);ice.node_tree.links.new(bump.outputs[0],bs.inputs['Normal'])
for n in range(32):
 layer=n//16;j=n%16
 ang=2*pi*(j+.35*layer)/16;rad=.065+layer*.03
 w=rng.uniform(.019,.027) if not layer else rng.uniform(.024,.033)
 cube=block('Wet ice %02d'%n,(w,w*.97,w*1.12),.0045,ice);show(cube,451,549)
 x,y,z=rad*sin(ang),rad*cos(ang),rng.uniform(.002,.026)
 rot=[rng.uniform(-.55,.55) for i in range(3)]
 for f in range(451,551):
  t=f-451;hit=max(0,t-15-j%4);q=sin(.7*hit)*exp(-.15*hit);drop=1-ease(t/18)+ease((t-82)/16)
  cube.location=(x*(1+.05*q),y*(1+.05*q),z-.154*drop+.008*q+.001*sin(t*.75+n))
  cube.rotation_euler=(rot[0]+q*.42,rot[1]+.03*sin(t*.42+n),rot[2]+q*.25)
  key(cube,'rotation_euler','location')
# Passing verticals at different depths sell the forward ride past palms.
trunk=mat('Passing palm bark',(.091,.047,.019),.74)
for j in range(7):
 bpy.ops.mesh.primitive_cylinder_add(vertices=16,radius=.017,depth=2)
 o=bpy.context.object;o.name='Boulevard palm';o.data.materials.append(trunk)
 a=492+j*7;show(o,a,a+8)
 for f in range(a,a+9):
  t=(f-a)/8;o.location=((1 if j%2 else -1)*(.076+.16*t),.64-.53*t,.08)
  o.rotation_euler.y=.07*sin(j);key(o,'location')
# Set extensions stand behind the jar and are visible through the refractive surfaces.
names=['Ice','Ocean Drive','Residence','Club','Studio','Fridge','Strength','Yoga']
cuts=[451,490,550,571,584,597,646,695,751]
# One depth move, staged in three consecutive legs. In each location the
# surface is stationary at world zero. The optical axis has no lateral offset.
legs=[0,.033,.067,.109]
for f in (451,596):
 for component in (jar,lid):key(component,'location')
 camera.data.keyframe_insert('dof.focus_distance',frame=f)
for idx,name in enumerate(names):
 start,end=cuts[idx],cuts[idx+1]-1
 s.timeline_markers.new(name,frame=start)
 m,new,link=newmat(name)
 out=new('ShaderNodeOutputMaterial');em=new('ShaderNodeEmission');tex=new('ShaderNodeTexImage')
 tex.image=bpy.data.images.load(str(Path.cwd()/'studio/render/set'/('studio.png' if idx>=4 else 'coast.png')),check_existing=True)
 tex.extension='EXTEND'
 em.inputs[1].default_value=1.19
 link(tex.outputs[0],em.inputs[0]);link(em.outputs[0],out.inputs[0])
 p=panel(name,m);show(p,start,end)
 for u in p.data.uv_layers.active.data:u.uv=(.008+.484*u.uv.x+.5*(idx%2),.008+.484*u.uv.y+.5*(1-(idx//2)%2))
 p.parent=camera
 for f in range(start,end+1):
  t=(f-start)/(end-start)
  u=ease(t);ride=idx==1
  d=1.1;scale=1.067
  roll=.025*sin(.09*f);dx=.012*sin(f*.06);dy=0
  if idx==0:dy=-.105*(1-ease(t*2));scale=1.32-.16*u
  if ride:
   roll=.076*sin(7*t)+.019*sin(f*.58);dx=.044*sin(6*t);dy=-.03*t;scale=1.12+.51*t
  if idx in (2,3,4):
   progress=(f-550)/47;scale=1.035+.29*progress;dx=.007*sin(progress*5);roll=.009*cos(progress*6)
  if idx>=5:
   leg=idx-5;land=ease(t/.94)
   progress=legs[leg]+(legs[leg+1]-legs[leg])*land
   # The jar travels away from the viewer, with a small vertical release.
   height=(.016 if leg==0 else .011)*(1-ease((t-.16)/.80))
   jar.location=(0,progress,height);lid.location=(0,progress,height+.14965)
   for component in (jar,lid):key(component,'location')
   dx=roll=0
   dy=(.015,0,0)[leg]
   scale=(1.08,1.068,1.035)[leg]+.025*land
   shadow.location=(0,progress,0)
   size=.145-.9*height
   shadow.scale=(size,size,1)
   key(shadow,'location','scale')
  p.scale=(.75*d*36/55*scale,d*36/55*scale,1);p.location=(dx,dy,-d);p.rotation_euler.z=roll;key(p,'scale','location','rotation_euler')
  # Rig follows the jar. Only tiny residual road vibration reaches screen.
  jolt=.0011*sin(f*1.7) if ride else 0
  camera.location=(.0024*sin(.085*f),-.474,.137+jolt)
  camera.rotation_euler=(Vector((0,0,.086+jolt))-camera.location).to_track_quat('-Z','Y').to_euler()
  if idx>=5:
   # Keep the center of the glass on axis and preserve a level horizon.
   # The camera follows a fraction of the movement; the jar recedes 16%.
   dist=.474+progress*.84
   angle=.106+.059*ease((f-597)/148)
   focus=Vector((0,progress,.083+height*.6))
   camera.location=focus+Vector((0,-dist,dist*math.tan(angle)))
   camera.rotation_euler=(focus-camera.location).to_track_quat('-Z','Y').to_euler()
   camera.data.dof.focus_distance=(focus-camera.location).length-.034
   camera.data.keyframe_insert('dof.focus_distance',frame=f)
  key(camera,'location','rotation_euler')
  left.location.x=-.32+.073*sin(f*.094);left.rotation_euler=(Vector((0,0,.085))-left.location).to_track_quat('-Z','Y').to_euler()
  key(left,'location','rotation_euler')
  left.data.color=(.73,.91,1) if idx==5 else (1,.91,.79)
  left.data.energy=[3.5,4.2,3.2,3.9,4.1,5,3.25,4.6][idx]*(1+.2*sin(f*.56) if ride else 1+.06*sin(.085*f))
  key(left.data,'energy','color')
# Rotate only the surface of the liquid in response to vehicle and set downs.
liquid=O('Ball_Jar_Liquid')
for axis in range(2):
 k=liquid.shape_key_add(name='Swell '+str(axis),from_mix=False);k.slider_min=-2
 for pt in k.data:pt.co.z+=pt.co[axis]*.093*ease((pt.co.z-.124)/.012)
 for f in range(451,751):
  val=0
  for strike in [466,551,642,691,746]:
   t=f-strike
   if t>=0:val+=(.78 if strike<597 else .145)*exp(-.102*t)*sin(.56*t+axis)
  if 490<=f<=549:val+=.51*sin(.31*f+axis*2)+.21*sin(.83*f+axis)
  k.value=val;key(k,'value')
s.frame_set(451)
# Insulated ice well, brushed rim and deeper bed in front of the camera.
lining=mat('Pearl liner',(.48,.58,.61),.24,.36)
rail=mat('Steel trim',(.59,.66,.72),.185,.85)
def carried(o,x,y,z):
 global f
 show(o,451,549)
 for f in range(451,551):
  t=f-451;drop=1-ease(t/18)+ease((t-82)/16)
  o.location=(x,y,z-.154*drop);key(o,'location')
for y in (-.124,.125):
 carried(block('Cooler wall',(.36,.012,.128),.003,lining),0,y,-.061)
 carried(block('Chill rail',(.36,.014,.007),.003,rail),0,y,.003)
carried(block('Ice well',(.36,.245,.02),.003,lining),0,0,-.029)
for j in range(8):
 o=block('Frost',(.026,.027,.026),.005,ice)
 o.rotation_euler=(rng.uniform(-.3,.3),rng.uniform(-.3,.3),rng.uniform(-.4,.4))
 carried(o,(j-3.5)*.028,-.107,.002+rng.uniform(0,.007))
# The doorway cuts catch the bottle between pickup and set down.
show(shadow,550,750)
for f in range(550,597):
 shadow.location=(0,0,0);shadow.scale=(.142,.14,1);key(shadow,'location','scale')
# Soften and brighten transmitted light behind the water only.
m,new,link=newmat('Bounce through coconut water')
out=new('ShaderNodeOutputMaterial');emit=new('ShaderNodeEmission')
emit.inputs[0].default_value=(1,.98,.86,1);emit.inputs[1].default_value=1.52
trans=new("ShaderNodeBsdfTransparent");mix=new("ShaderNodeMixShader");mix.inputs[0].default_value=.29;link(trans.outputs[0],mix.inputs[1]);link(emit.outputs[0],mix.inputs[2]);link(mix.outputs[0],out.inputs[0])
card=panel('Diffusion card',m);card.visible_camera=False;card.visible_glossy=False;card.visible_diffuse=False
card.rotation_euler.x=pi/2;card.scale=(.14,.26,1);card.location=(0,.093,.072)
s.frame_set(451)
