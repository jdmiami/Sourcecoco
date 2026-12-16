"""One sealed Flow product, one move. Load location furniture only, never Trip glass."""
import bpy,runpy,os,sys,math
from pathlib import Path
from mathutils import Vector
from math import sin,cos,pi
root=Path(__file__).parent
clip,start,end,width,samples=sys.argv[-5:]
sys.argv[-5:-2]=['seal','0','0']
flow=runpy.run_path(str(root/'take.py'))
flow['pour'](89)
from curb import finish,panel
s=bpy.context.scene
O=bpy.data.objects.get
cam=s.camera
ramp=flow['ramp']
jar,lid=flow['jar'],flow['lid']
bpy.context.view_layer.update()
hero=set([jar,lid]+list(jar.children_recursive)+list(lid.children_recursive))
center=jar.location.copy()
top=lid.location.copy()
cam0=cam.location.copy()
aim0=Vector((.168,.005,.086))
# Keep curb glazing in the distance until the next room slides in front of it.
props=[]
for ob in list(s.objects):
 if ob in hero or ob.hide_render or ob.type not in ['MESH','CURVE','SURFACE']:continue
 if ob.name.split('.')[0] in ['Pavement','Sill','Glazing','Mullion','Rim']:continue
 world=ob.matrix_world.copy()
 ob.animation_data_clear()
 ob.parent=None
 ob.matrix_world=world
 props.append((ob,world.translation.copy()))

def group(name):
 g=bpy.data.objects.new(name,None);s.collection.objects.link(g)
 return g

def office():
 stage=group('Brickell office')
 def block(name,at,size,m,b=0):
  ob=panel(name,at,size,m)
  ob.visible_shadow=True
  ob.parent=stage
  if b:
   mod=ob.modifiers.new('Roundover','BEVEL');mod.width=b;mod.segments=4
  return ob
 def mat(name,color,metal=0,r=.46,glow=(0,0,0)):return finish(name,color,glow,r,metal)
 charcoal=mat('Anodized charcoal',(.048,.055,.059),.73,.28)
 ink=mat('Key caps',(.007,.009,.011),.2)
 brass=mat('Satin brass',(.62,.36,.135),.86,.21)
 linen=mat('Linen',(.78,.67,.455))
 calf=mat('Evergreen leather',(.014,.05,.031),0,.42)
 desk=mat('Walnut',(.26,.095,.03),0,.32)
 tree=desk.node_tree
 nodes=tree.nodes
 tex=nodes.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=9;tex.inputs['Detail'].default_value=5;tex.inputs['Distortion'].default_value=.74
 coord=nodes.new('ShaderNodeTexCoord')
 grain=nodes.new('ShaderNodeVectorMath');grain.operation='MULTIPLY';grain.inputs[1].default_value=(1.2,33,12)
 tree.links.new(coord.outputs['Generated'],grain.inputs[0]);tree.links.new(grain.outputs[0],tex.inputs['Vector'])
 tone=nodes.new('ShaderNodeValToRGB')
 for ep,level,color in zip(tone.color_ramp.elements,[.29,.72],[(.055,.019,.009,1),(.382,.153,.059,1)]):ep.position=level;ep.color=color
 tree.links.new(tex.outputs['Fac'],tone.inputs[0])
 bs=nodes.get('Principled BSDF')
 tree.links.new(tone.outputs[0],bs.inputs['Base Color'])
 relief=nodes.new('ShaderNodeBump');relief.inputs['Distance'].default_value=.00012;relief.inputs['Strength'].default_value=.24
 tree.links.new(tex.outputs['Fac'],relief.inputs['Height']);tree.links.new(relief.outputs[0],bs.inputs['Normal'])
 block('Walnut writing surface',(0,.027,-.017),(.49,.80,.034),desk,.002)
 block('Journal',(.151,.114,.011),(.146,.187,.019),linen,.002)
 for z in (.0009,.0213):block('Bound cover',(.151,.114,z),(.152,.191,.0018),calf,.00084)
 for z in (.006,.009,.016):block('Page edges',(.151,.02046,z),(.135,.0004,.00028),brass)
 block('Pen',(.093,.118,.027),(.009,.123,.009),charcoal,.0043)
 block('Barrel ring',(.093,.089,.027),(.0092,.003,.0092),brass,.0014)
 block('Clip',(.093,.075,.0316),(.002,.031,.0017),brass,.0007)
 block('Laptop',(-.149,.153,.006),(.179,.215,.012),charcoal,.004)
 block('Palm rest',(-.148,.102,.0121),(.092,.064,.0004),ink,.0002)
 for i in range(8):
  for j in range(6):block('Key',(-.222+.019*i,.15+.018*j,.0128),(.016,.014,.0016),ink,.00074)
 block('Display',(-.149,.271,.121),(.18,.007,.223),charcoal,.003).rotation_euler.x=-.119
 display=mat('Display glass',(.012,.021,.032),.35,.16,(.014,.035,.042))
 block('Display glass',(-.149,.266,.121),(.169,.001,.207),display,.0004).rotation_euler.x=-.119
 for k in range(8):
  block('Light on glass',(-.125,.265+.003*k,.125+.025*k),(.088,.0008,.001),brass)
 vista=mat('Sky',(.54,.775,.90),0,.7,(.56,.77,.98))
 ocean=mat('Bay',(.052,.255,.286),.1,.32,(.06,.162,.19))
 block('Sky',(0,1.23,.28),(.68,.006,.97),vista).visible_shadow=False
 block('Biscayne Bay',(0,1.19,-.03),(.67,.012,.42),ocean).visible_shadow=False
 tower=mat('Blue glass',(.105,.26,.313),.25,.25,(.024,.062,.077))
 sandstone=mat('Limestone',(.497,.408,.303))
 for i in range(8):
  x=(i-3.5)*.078
  h=[.178,.223,.12,.154,.106,.204,.144,.251][i]
  block('Tower',(x,1.106,.146+h/2),(.066,.045,h),tower)
  for j in range(int(h/.012)):
   block('Balcony',(x,1.08,.152+j*.012),(.07,.009,.0026),sandstone)
 for x in [-.234,-.111,.045,.232]:
  block('Window frame',(x,.69,.29),(.012,.024,.78),charcoal)
  block('Window edge',(x-.006,.677,.29),(.002,.003,.78),brass)
 # Warm desk lamp with a black enamel shade, offset from the jar.
 block('Lamp stem',(.171,.358,.153),(.008,.008,.306),brass,.0039)
 block('Lamp foot',(.171,.358,.004),(.104,.081,.008),brass,.003)
 block('Lamp arm',(.129,.358,.306),(.092,.008,.008),brass,.003)
 bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=.072,radius2=.036,depth=.057,location=(.091,.358,.273))
 lamp=bpy.context.object;lamp.parent=stage;lamp.data.materials.append(calf)
 bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=.071,depth=.003,location=(.091,.358,.244))
 shade=bpy.context.object;shade.parent=stage;shade.data.materials.append(mat('Lamp glow',(.87,.49,.143),.2,.32,(2.3,1.19,.31)))
 return stage

if clip=='office':room=office()
else:
 names={
  'home':['Chilled shelf','Fridge','Refrigerator rail','Rolled front edge'],
  'gym':['Bench foot','Bench upright','Grip','Hex head','Landing surface.003','Strength'],
  'yoga':['Cork yoga block','Mat core','Oak plank','Rolled end','Yoga','Yoga mat']
 }[clip]
 with bpy.data.libraries.load(str(root/'Trip.blend')) as (src,dst):
  dst.objects=[name for name in src.objects if name in names or name.split('.')[0] in names]
 room=group('Room '+clip)
 for ob in dst.objects:
  assert ob.type=='MESH',ob.name
  s.collection.objects.link(ob)
  ob.animation_data_clear();ob.hide_render=False
  ob.parent=room;ob.matrix_parent_inverse.identity()
  ob.visible_shadow=False if ob.name in ['Strength','Fridge','Yoga'] else True
trim=panel('Traveling bronze edge',(-.245,.646,.286),(.012,.024,.80),finish('Champagne trim',(.41,.24,.12),(.064,.031,.012),.3,.71))
trim.parent=room
assert sum(o.name.startswith('BallJar_jar_glass') for o in s.objects)==1
def move(i):
 t=i/30
 lift=ramp(t,.067,.99)-ramp(t,2.36,3.45)
 travel=ramp(t,.56,2.75)
 height=.056*lift+.00069*max(0,1-((t-3.49)/.047)**2)
 shift=Vector((0,.028*travel,height))
 jar.location=center+shift
 lid.location=top+shift
 room.location=center+Vector((.495*(1-travel),0,0))
 for ob,at in props:ob.location=at-Vector((.495*travel,0,0))
 low=ramp(t,.02,3.33)
 aim=aim0+shift
 cam.location=cam0+shift+Vector((.021*sin(pi*low),-.044*low+.017*ramp(t,2.95,4.2),-.097*low))
 cam.rotation_euler=(aim-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.data.dof.focus_distance=(aim-cam.location).length-.034
 cam.data.dof.aperture_fstop=4.8+4.2*low
 # Light cabinet and window positions must not jump between frames.
for i in range(int(start),int(end)):
 move(i)
 s.render.filepath=os.path.abspath(f'frames/{clip}-{i:04}.png')
 bpy.ops.render.render(write_still=True)
