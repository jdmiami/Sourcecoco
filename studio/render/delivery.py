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
# Freeze the first unit at the seal. The planks, lantern and contents
# share one transform; the coast stays fixed behind them.
farm=[];coast=[];daylights=[]
rig=bpy.data.objects.new("Farmstand carriage",None);s.collection.objects.link(rig)
origin=Vector((.168,.005,0))
for o in list(s.objects):
 if o in keep or o.hide_render:continue
 if o.type=='LIGHT':
  daylights.append(o);continue
 if o.type!='MESH':continue
 path=[o];a=o
 while a.parent:
  a=a.parent;path.append(a)
 names=[p.name for p in path]
 if any(k in names for k in ('Hardwood_Tabletop_Planks','Artisanal_Set_Dressing','Hero_Ritual_Props','Hero_Coconut_Rig','Coconut_Conical_Cork_Rig','Tabletop_SubDeck_ShadowLiner','Cup_Capillary_Meniscus')):
  farm.append(o)
 elif 'Coastal_Grove_Environment' in names or 'Hero_Palm_And_Cluster' in names or 'Palapa_Farmstand_Structure' in names:coast.append(o)
for o in farm+coast+daylights:
 m=o.matrix_world.copy();m.translation-=origin
 o.animation_data_clear();o.parent=rig if o in farm or o.name=='Wick' else None;o.matrix_world=m
 if o.type=='LIGHT':o.data.animation_data_clear()
keep.extend(farm+coast+daylights+[rig])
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
shadow=panel('Soft contact',m);shadow.scale=(.147,.143,1);shadow.hide_render=shadow.hide_viewport=True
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
  t=f-451;hit=max(0,t-35-j%4);q=sin(.7*hit)*exp(-.15*hit);drop=1-ease(t/18)+ease((t-82)/16)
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
cuts=[451,490,550,568,585,602,650,697,751]
# One depth move, staged in three consecutive legs. In each location the
# surface is stationary at world zero. The optical axis has no lateral offset.
legs=[0,.033,.067,.109]
for f in (451,596):
 for component in (jar,lid):key(component,'location')
 camera.data.keyframe_insert('dof.focus_distance',frame=f)
for idx,name in enumerate(names[:2]):
 start,end=cuts[idx],cuts[idx+1]-1
 s.timeline_markers.new(name,frame=start)
 m,new,link=newmat(name)
 out=new('ShaderNodeOutputMaterial');em=new('ShaderNodeEmission');tex=new('ShaderNodeTexImage')
 tex.image=bpy.data.images.load(str(Path.cwd()/'studio/render/set'/('studio.png' if idx>=4 else 'coast.png')),check_existing=True)
 tex.extension='EXTEND'
 em.inputs[1].default_value=1.19
 link(tex.outputs[0],em.inputs[0]);link(em.outputs[0],out.inputs[0])
 p=panel(name,m);show(p,490,556) if idx==1 else show(p,800,801)
 for u in p.data.uv_layers.active.data:u.uv=(.008+.484*u.uv.x+.5*(idx%2),.008+.484*u.uv.y+.5*(1-(idx//2)%2))
 p.parent=camera
 if idx==1:p.location=(0,0,-1.1)
 for f in range(start,end+1):
  t=(f-start)/(end-start)
  u=ease(t);ride=idx==1
  d=1.65;scale=1.067
  roll=.025*sin(.09*f);dx=.012*sin(f*.06);dy=0
  if idx==0:dy=-.144;scale=1.57
  if ride:
   roll=.076*sin(7*t)+.019*sin(f*.58);dx=.044*sin(6*t);dy=-.03*t;scale=1.12+.51*t
  p.scale=(.75*d*36/55*scale,d*36/55*scale,1);p.location=(dx*1.5,dy*1.5,-d);p.rotation_euler.z=roll;key(p,'scale','location','rotation_euler')
  # Rig follows the jar. Only tiny residual road vibration reaches screen.
  jolt=.0011*sin(f*1.7) if ride else 0
  camera.location=(.0024*sin(.085*f),-.474,.137+jolt)
  camera.rotation_euler=(Vector((0,0,.086+jolt))-camera.location).to_track_quat('-Z','Y').to_euler()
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
  for strike in [486,628,676,741]:
   t=f-strike
   if t>=0:val+=(.78 if strike<597 else .145)*exp(-.102*t)*sin(.56*t+axis)
  if 490<=f<=549:val+=(.51*sin(.31*f+axis*2)+.21*sin(.83*f+axis))*(1-ease((f-536)/13))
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
shadow.hide_render=shadow.hide_viewport=True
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
# Handoffs. At each transfer, the glass clears both supports before
# either can cross the central axis.
def ramp(f,a,b):return ease((f-a)/(b-a))
def lift(f):
 return (.073*ramp(f,451,464)*(1-ramp(f,475,487))
        +.077*ramp(f,528,540))
for o in farm:show(o,451,469)
for o in coast:show(o,451,489)
for o in daylights:
 initial=o.data.energy
 for f in range(451,471):
  o.data.energy=initial*(1-ramp(f,455,469));key(o.data,'energy')
for o in (left,right,top):
 initial=o.data.energy
 for f in range(451,471):
  o.data.energy=initial*ramp(f,454,468);key(o.data,'energy')
show(card,451,750)
for f in range(451,490):
 mix.inputs[0].default_value=.29*ramp(f,454,471);key(mix.inputs[0],'default_value')
for f in range(451,471):
 rig.location=(-.52*ramp(f,457,469),.085*ramp(f,458,470),-.32*ramp(f,459,470))
 key(rig,'location')
 s.view_settings.exposure=-.33+.21*ramp(f,452,469)
 s.keyframe_insert('view_settings.exposure',frame=f)
s.view_settings.exposure=-.12
# Move the whole cooler including all loose ice. Face of the ice bed is
# supported by submerged cubes so the jar can touch down at height zero.
base=block('Ice bed',(.304,.215,.016),.004,ice)
carried(base,0,0,-.008)
cold=[o for o in s.objects if o.name.startswith(('Wet ice','Cooler wall','Chill rail','Ice well','Frost','Ice bed'))]
for o in cold:
 for curve in list(o.animation_data.action.fcurves):
  if curve.data_path in ('hide_render','hide_viewport'):o.animation_data.action.fcurves.remove(curve)
 show(o,464,548)
 for f in range(463,550):
  t=f-451
  src=Vector(tuple(o.animation_data.action.fcurves.find('location',index=i).evaluate(f) for i in range(3)))
  src.z+=.154*(1-ease(t/18)+ease((t-82)/16))
  incoming=1-ramp(f,464,477);outgoing=ramp(f,536,549)
  src.x+=.39*incoming-.39*outgoing
  src.z-=.033*(incoming+outgoing)
  o.location=src;key(o,'location')
# The hero mark remains on the optical axis through every approach.
for f in range(451,550):
 h=lift(f)
 card.location=(0,.093,.072+h);key(card,"location")
 jar.location=(0,0,h);lid.location=(0,0,.14965+h)
 key(jar,'location');key(lid,'location')
 jolt=.0011*sin(f*1.7) if 490<=f<=528 else 0
 camera.location=(.0024*sin(.085*f)*ramp(f,472,489),-.474,.137+h+jolt)
 camera.rotation_euler=(Vector((0,0,.086+h+jolt))-camera.location).to_track_quat('-Z','Y').to_euler()
 camera.data.dof.aperture_fstop=4.8+3.7*ramp(f,454,468)
 camera.data.dof.focus_distance=.443+.007*ramp(f,454,468)
 key(camera.data,'dof.focus_distance','dof.aperture_fstop')
 key(camera,'location','rotation_euler')
# Room sets. The plates are vertical extensions set in world space. Each
# photographed floor is masked by its own horizontal, ray-traced surface.
def textured(name,color,rough,frequency,strength,metal=0):
 m=mat(name,color,rough,metal);nt=m.node_tree
 n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=frequency;n.inputs['Detail'].default_value=3.5
 v=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(v.outputs['Object'],n.inputs['Vector'])
 b=nt.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=strength;b.inputs['Distance'].default_value=.0005
 nt.links.new(n.outputs['Fac'],b.inputs['Height']);nt.links.new(b.outputs[0],nt.nodes.get('Principled BSDF').inputs['Normal'])
 return m
stone=textured('Honey travertine',(.52,.36,.22),.29,55,.18)
shelf=textured('Satin stainless shelf',(.41,.49,.51),.26,420,.032,.67)
rubber=textured('Gym flooring',(.047,.044,.04),.61,650,.44)
wood=textured('Oiled oak',(.44,.235,.092),.34,148,.15)
sage=textured('Sage yoga foam',(.14,.225,.134),.56,640,.38)
graphite=textured('Cast weights',(.025,.026,.027),.42,400,.18,.28)
steel=mat('Knurled steel',(.46,.49,.5),.26,.87)
white=mat('Shelf trim',(.67,.72,.74),.23)
def cylinder(name,r,l,loc,rot,m,vertices=64,bevel=.001):
 bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=l,location=loc,rotation=rot)
 o=bpy.context.object;o.name=name;o.data.materials.append(m)
 mod=o.modifiers.new('Edge','BEVEL');mod.width=bevel;mod.segments=3
 return o
def part(o,loc=None):
 if loc is not None:o.location=loc
 o.parent=room;show(o,start,end);return o
photo=bpy.data.images.load(str(Path.cwd()/'studio/render/set/low.png'),check_existing=True)
# Build six adjoining carts. The wall joints, thresholds and props move
# in world space at a common speed, so the near floor crosses first.
pitch=.49
track=bpy.data.objects.new("Location track",None)
s.collection.objects.link(track)
brass=mat("Champagne threshold",(.38,.235,.102),.26,.72)
changes=[(561,574),(578,591),(594,610),(641,659),(688,706)]
def travel(f,a,b):
 # Quintic starts and stops with a longer middle at cruising speed.
 u=(f-a)/(b-a)
 return sum(ease((u-i*.06)/.4) for i in range(11))/11
def progress(f):return sum(travel(f,a,b) for a,b in changes)
for idx in range(2,8):
 start,end=543,750
 name=names[idx];s.timeline_markers.new(name,frame=cuts[idx])
 room=bpy.data.objects.new(name+' set',None);s.collection.objects.link(room)
 room.parent=track;room.location.x=pitch*(idx-2)
 q=[3,1,2,0,1,2][idx-2]
 m,new,link=newmat(name+' backdrop')
 out=new('ShaderNodeOutputMaterial');em=new('ShaderNodeEmission');tex=new('ShaderNodeTexImage')
 tex.image=photo;tex.extension='EXTEND';em.inputs[1].default_value=[1.32,1.35,1.23,1.48,1.41,1.35][idx-2]
 link(tex.outputs[0],em.inputs[0]);link(em.outputs[0],out.inputs[0])
 # Set the near edge below the floor to hide the photo's original ground.
 y=.65
 tall=[.71,.72,.72,.77,.768,.765][idx-2]
 lower=[.11,.19,.19,.13,.217,.222][idx-2]
 p=part(panel(name,m),(0,y,tall*(.5-lower)))
 p.scale=(pitch,tall,1);p.rotation_euler.x=pi/2
 if idx>2:
  part(block('Room jamb',(.016,.026,.86),.003,brass),(-pitch/2,y-.009,.418))
  part(block('Sill',(.005,.96,.001),.0003,brass),(-pitch/2,.17,.0001))
 for a in p.data.uv_layers.active.data:a.uv=(.008+.484*a.uv.x+.5*(q%2),.008+.484*a.uv.y+.5*(1-(q//2)))
 floor=[stone,rubber,wood,shelf,rubber,wood][idx-2]
 if idx==5:
  part(block('Chilled shelf',(pitch,.96,.013),.002,floor),(0,.17,-.0065))
  part(block('Rolled front edge',(pitch,.009,.017),.002,white),(0,-.306,-.009))
  for side in (-1,1):
   part(block('Refrigerator rail',(.024,.465,.016),.004,steel),(side*.163,.074,.007))
 elif idx==7:
  for j in range(-2,3):
   part(block('Oak plank',(.0978,1.3,.022),.00065,wood),(j*.098,0,-.011))
  # The mat sits beside the glass, never beneath the base.
  matpad=part(block('Yoga mat',(.182,1.28,.0055),.002,sage),(.154,0,.00275))
  part(cylinder('Rolled end',.041,.182,(.154,.332,.0465),(0,pi/2,0),sage))
  part(cylinder('Mat core',.014,.002,(.062,.332,.0465),(0,pi/2,0),graphite))
  for z in (.024,.071):
   part(block('Cork yoga block',(.125,.18,.046),.005,stone),(-.155,.253,z))
 else:
  part(block('Landing surface',(pitch,1.3,.036),.002,floor),(0,0,-.018))
 if idx==6:
  # A hex dumbbell just left of the jar, its handle receding in perspective.
  for yp in (.134,.318):
   weight=part(cylinder('Hex head',.053,.055,(-.134,yp,.0459),(pi/2,0,0),graphite,6,.003))
   weight.rotation_euler.y=pi/6
  part(cylinder('Grip',.013,.18,(-.134,.226,.0459),(pi/2,0,0),steel))
  part(block('Bench foot',(.113,.061,.042),.007,graphite),(.1785,.291,.021))
  part(block('Bench upright',(.042,.054,.38),.004,steel),(.186,.306,.226))

# A single lift out of the ice carries the jar through all three entrances.
# Only the three final destinations get a landing. Lift before moving a cart.
for f in range(543,751):
 step=progress(f)
 track.location=(.58*(1-ramp(f,543,555))-pitch*step,0,-.083*(1-ramp(f,545,556)))
 key(track,'location')
 if f<550:continue
 fridge=ramp(f,604,628)
 gym=ramp(f,658,676)
 yoga=ramp(f,706,741)
 lift1=ramp(f,634,646)
 lift2=ramp(f,682,694)
 h=(.077-.021*ramp(f,550,574)+.006*ramp(f,574,591))*(1-fridge)
 h+=.055*(lift1-gym)+.055*(lift2-yoga)
 pos=.033*fridge+.034*gym+.042*yoga
 dist=.474+pos*.59
 dip=.106-.054*ramp(f,550,587)-.179*fridge+.167*lift1-.182*gym+.182*lift2-.177*yoga
 jar.location=(0,pos,h);lid.location=(0,pos,.14965+h);key(jar,'location');key(lid,'location')
 focus=Vector((0,pos,.086+h))
 camera.location=focus+Vector((0,-dist,dist*math.tan(dip)))
 camera.rotation_euler=(focus-camera.location).to_track_quat('-Z','Y').to_euler()
 camera.data.dof.focus_distance=(focus-camera.location).length-.033
 camera.data.dof.aperture_fstop=9.2
 key(camera,'location','rotation_euler');key(camera.data,'dof.focus_distance','dof.aperture_fstop')
 left.location=(-.31+.03*sin(f*.094),-.21+pos,.253+h)
 left.rotation_euler=(focus-left.location).to_track_quat('-Z','Y').to_euler()
 key(left,'location','rotation_euler')
 cool=travel(f,594,610)-travel(f,641,659)
 left.data.color=(1-.23*cool,.895+.045*cool,.73+.27*cool)
 energy=[3.15,3.3,3.8,3.45,3.1,3.6]
 left.data.energy=(energy[0]+sum((energy[i+1]-energy[i])*travel(f,a,b) for i,(a,b) in enumerate(changes)))*(1+.05*cos(.09*f))
 key(left.data,'energy','color')
 right.location=(.235,pos+.16,.216+h)
 right.rotation_euler=(focus-right.location).to_track_quat('-Z','Y').to_euler()
 key(right,'location','rotation_euler')
 card.location=(0,pos+.093,.072+h);key(card,'location')
s.frame_set(451)

# Short shutter across the moving thresholds. The matched camera and
# product remain sharp while fast foreground edges sweep past the lens.
s.render.use_motion_blur=True
for f,value in ((451,0),(538,0),(544,.32),(750,.32)):
 s.render.motion_blur_shutter=value
 s.render.keyframe_insert('motion_blur_shutter',frame=f)
s.frame_set(451)
