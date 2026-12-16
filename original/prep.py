"""One reusable workbench motion. Use only the commercial's actual models and world."""
import bpy,sys,math,os
from mathutils import Vector
from math import sin,cos,pi
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from curb import exterior
s=bpy.context.scene
O=bpy.data.objects.get
clip,start,end,width,samples=sys.argv[-5:]
width=int(width)
s.render.resolution_x=width;s.render.resolution_y=width*16//9;s.render.resolution_percentage=100
s.cycles.samples=int(samples);s.cycles.use_denoising=bool(os.getenv('GITHUB_ACTIONS'))
if s.cycles.use_denoising:s.cycles.denoiser='OPENIMAGEDENOISE'
s.render.use_persistent_data=True
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
s.render.image_settings.color_depth='8';s.render.image_settings.compression=10
def ramp(t,a,b):
 t=min(1,max(0,(t-a)/(b-a)))
 return t**3*(10+t*(-15+6*t))
def frame(f):s.frame_set(int(f),subframe=f-int(f))
frame(236)
s.timeline_markers.clear()
for o in O('Hero_Palm_And_Cluster').children_recursive:o.visible_camera=False
cam6=O('Cam_06_TopDown_Editorial')
cam6.animation_data_clear();cam6.data.animation_data_clear()
cam6.data.lens=62
# The opening shot eases in while the pod comes to rest at the tool.
frame(45)
cam3=O('Cam_03_Macro_FlowerPry')
cam3.animation_data_clear();cam3.data.animation_data_clear();cam3.parent=None;cam3.rotation_mode="XYZ"

fruit=O('Hero_Coconut_Rig');husk=O('Hero_Coconut_Body')
cup=O('Tasting_Cup_Rig');jug=O('Pitcher_Rig');water=O('Cup_Liquid')
# Short frustum with two broad cut faces.
cork=O('Coconut_Conical_Cork_Body')
for v in cork.data.vertices:
 r=math.hypot(v.co.x,v.co.y)
 if .00012<r<.00725:
  v.co.xy=v.co.xy*(.00725/r)
# Weathered satin skin and irregular longitudinal fibers.
m=husk.active_material;tree=m.node_tree
def node(n):return tree.nodes.new('ShaderNode'+n)
def link(a,b):tree.links.new(a,b)
bs=next(n for n in tree.nodes if n.type=='BSDF_PRINCIPLED')
base=bs.inputs['Base Color'];src=base.links[0].from_socket
coords=node('TexCoord');stretch=node('VectorMath');stretch.operation='MULTIPLY'
stretch.inputs[1].default_value=(13,13,1.3);link(coords.outputs['Generated'],stretch.inputs[0])
n=node('TexNoise');n.inputs['Scale'].default_value=9;n.inputs['Detail'].default_value=3
link(stretch.outputs[0],n.inputs['Vector'])
patina=node('ValToRGB');patina.color_ramp.elements[0].position=.265;patina.color_ramp.elements[0].color=(.26,.14,.034,1)
patina.color_ramp.elements[1].position=.52;patina.color_ramp.elements[1].color=(1.05,.81,.57,1)
link(n.outputs['Fac'],patina.inputs[0])
mul=node('MixRGB');mul.blend_type='MULTIPLY';mul.inputs[0].default_value=.87
link(src,mul.inputs[1]);link(patina.outputs[0],mul.inputs[2]);link(mul.outputs[0],base)
bump=node('Bump');bump.inputs['Strength'].default_value=.24;bump.inputs['Distance'].default_value=.00014
if bs.inputs['Normal'].links:link(bs.inputs['Normal'].links[0].from_socket,bump.inputs['Normal'])
link(n.outputs['Fac'],bump.inputs['Height']);link(bump.outputs[0],bs.inputs['Normal'])
# Variation lives in object coordinates, including when the fruit tips over.
# One low-frequency warp for the longitudinal bundles, with narrower highlights
# on the raised fibres and matte, chestnut-coloured pressure scuffs.
def noise(vector,scale,detail,warp):
 tex=node('TexNoise')
 tex.inputs['Scale'].default_value=scale
 tex.inputs['Detail'].default_value=detail
 tex.inputs['Distortion'].default_value=warp
 link(vector,tex.inputs['Vector'])
 return tex.outputs['Fac']
def scaleVector(xyz):
 scale=node('VectorMath');scale.operation='MULTIPLY'
 link(coords.outputs['Generated'],scale.inputs[0]);scale.inputs[1].default_value=xyz
 return scale.outputs[0]
def band(value,low,a,high,b):
 r=node('ValToRGB')
 for elem,at,col in zip(r.color_ramp.elements,[low,high],[a,b]):
  elem.position=at;elem.color=(*col,1)
 link(value,r.inputs[0])
 return r.outputs['Color']
def blendSurf(a,b,amount,kind='MULTIPLY'):
 k=node('MixRGB');k.blend_type=kind
 link(a,k.inputs[1])
 if isinstance(b,tuple):k.inputs[2].default_value=(*b,1)
 else:link(b,k.inputs[2])
 if isinstance(amount,float):k.inputs[0].default_value=amount
 else:link(amount,k.inputs[0])
 return k.outputs[0]
def relief(signal,prev,height,amt):
 b=node('Bump')
 b.inputs['Strength'].default_value=amt;b.inputs['Distance'].default_value=height
 link(signal,b.inputs['Height']);link(prev,b.inputs['Normal'])
 return b.outputs['Normal']
bundles=noise(scaleVector((52,52,3)),1,3.2,.52)
wax=noise(scaleVector((6.8,6.8,4.6)),1,3,.28)
spot=noise(scaleVector((17,17,10)),1,3.5,.42)
pits=noise(scaleVector((230,230,108)),1,1.8,.31)
wear=band(spot,.645,(0,0,0),.76,(.94,.94,.94))
abraded=blendSurf(wear,band(n.outputs['Fac'],.38,(.24,.24,.24),.58,(1,1,1)),1.)
fibres=band(bundles,.29,(.59,.62,.49),.67,(1.25,1.20,1.14))
tone=band(wax,.29,(.57,.62,.36),.75,(1.04,.88,.71))
green=blendSurf(blendSurf(mul.outputs[0],fibres,.63),tone,.94)
dry=blendSurf(green,(.114,.052,.012),abraded,'MIX')
dust=band(pits,.691,(1,1,1),.774,(.20,.108,.057))
link(blendSurf(dry,dust,.89),base)
normal=relief(bundles,bump.outputs[0],.00032,.37)
link(relief(pits,normal,.000078,.36),bs.inputs['Normal'])
rough=band(wax,.26,(.46,.46,.46),.7,(.295,.295,.295))
link(blendSurf(rough,(.84,.84,.84),abraded,'MIX'),bs.inputs['Roughness'])
bs.inputs['Coat Weight'].default_value=.115
bs.inputs['Coat Roughness'].default_value=.324
exterior()
from fruit import apply
apply()
# The open jar stays on its mark throughout the tasting.
O('Ball_Lid_Rig').animation_data_clear()
O('Ball_Lid_Rig').location=(.266,-.09,.00005)
for ob in s.objects:
 if ob.name.startswith(('Cup_Capillary','Splash_Cup','Ripple_Cup','Spout_Drip_Cup')):
  ob.animation_data_clear();ob.hide_render=True
# Keep the camera on the task and the consumed fruit on the worktop.
def aim(cam,target,eye,focus,stop=5.2):
 s.camera=cam
 cam.location=eye;cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.data.dof.focus_distance=(Vector(focus)-cam.location).length;cam.data.dof.aperture_fstop=stop
def spent(u):
 fruit.animation_data_clear()
 fruit.rotation_euler=(.1484+.143*u,-.64*u,0)
 fruit.location.x=-.2119-.063*u;fruit.location.y=-.0466+.069*u
 R=fruit.rotation_euler.to_matrix()
 fruit.location.z=-min((R@v.co).z for v in husk.data.vertices)
def openFruit(i):
 t=i/30
 f=45+115*max(t-.85,0)/4 if t<4.85 else 160+54*(t-4.85)/2.49 if t<7.34 else min(236,214+(t-7.34)*27)
 frame(f)
 if f<72:
  cam=O('Cam_03_Macro_FlowerPry');s.camera=cam
  # Read both forks in profile against the shoulder before the steel enters.
  slide=ramp(t,0,1.82)
  ease=ramp(t,.1,1.24)
  aim(cam,(-.215+.006*slide,-.039,.123+.02*ramp(f,54,70)),
      (-.306+.165*slide,-.425-.059*ease,.595-.165*ease),(-.210,-.044,.141),6.3)
 elif f<142:s.camera=O('Cam_04_Macro_CorkExtract')
 elif f<219:s.camera=O('Cam_05_Backlit_CocoPour')
 else:
  r=ramp(t,8.18,9.74)
  if f>=236:spent(r)
  q=ramp(t,7.48,10.32)
  x=-.203-.059*r+.165*ramp(t,9.37,10.32)
  z=.08+.076*(1-ramp(t,7.49,8.04))
  aim(O('Cam_06_TopDown_Editorial'),(x,-.024,z),(x+.11*(1-q),-.54+.036*q,.423+.096*q),(x,-.06,z),6)
def sample(i):
 t=i/30
 f=236+22*ramp(t,0,.86) if t<.86 else 258+(t-.86)*40/1.23 if t<2.09 else min(302,298+30*(t-2.09))
 frame(f)
 spent(1)
 # Return the jug to the wood before lifting the sample.
 if f>=302:
  jug.animation_data_clear()
  d=ramp(t,2.224,2.78);r=ramp(t,2.224,2.5)
  jug.rotation_euler.y=.4189*(1-r)
  jug.location.x=.008+.0621*(1-d);jug.location.y=.002-.0454*(1-d)
  jug.location.z=.1135*(1-d)+.036*sin(pi*d)
 s.camera=O('Cam_06_TopDown_Editorial')
 focus=ramp(t,.15,.91)-ramp(t,2.09,3.31)
 close=ramp(t,2.09,3.31)
 target=Vector((-.098+.026*focus,-.036,.08-.026*close))
 eye=Vector((-.098-.047*focus,-.504+.048*close,.519-.232*focus-.347*close))
 aim(s.camera,target,eye,(-.098,-.057,.062),5.6)
 lift=ramp(t,3.38,4.84)-ramp(t,5.65,6.89);arc=4*lift*(1-lift)
 cup.animation_data_clear()
 cup.scale.x=cup.scale.y=1.096
 cup.location=(-.098-.16*lift,-.042-.066*arc,.418*lift+.0008*max(0,1-((t-6.92)/.03)**2))
 cup.rotation_euler=(.022*arc+.71*(ramp(t,4.84,5.20)-ramp(t,5.38,5.65)),0,-.21*lift)
 if t>5.1:
  water.animation_data_clear();water.hide_render=True
def lever(i):
 # Seat the blade edge under the rising lip. Measure the bract underside
 # at a point on the steel's path instead of aiming at the fruit centre.
 rig=O('Furador_Rig');rig.delta_location=(0,0,0)
 if i<31 or i>44:return
 bpy.context.view_layer.update()
 from mathutils.bvhtree import BVHTree
 from fruit import shoulder
 B=husk.matrix_world
 T=B.inverted()@O('Furador_Rig_Blade').matrix_world
 tip=min((T@v.co for v in O('Furador_Rig_Blade').data.vertices),key=lambda x:x.xy.length)
 ob=O('Coco_Flower_Cap_Rig_BractRosette')
 M=B.inverted()@ob.matrix_world
 shell=BVHTree.FromPolygons([M@v.co for v in ob.data.vertices],[p.vertices[:] for p in ob.data.polygons])
 amount=ramp(i,31,35)*(1-ramp(i,40,44))
 p=ramp(i,35,41)
 target=Vector((.025-.016*p,-.010+.006*p,0))
 point=shell.ray_cast(target,Vector((0,0,1)))[0]
 floor=shoulder(target.xy.length)+.00029
 target.z=max(floor,point.z-.00032 if point else floor+.002)
 if i>=41:target.z=min(target.z,.162)
 target.z+=.003*(1-ramp(i,31,35))
 offset=B.to_3x3()@(target-tip)*amount
 if rig.parent:offset=rig.parent.matrix_world.to_3x3().inverted()@offset
 rig.delta_location=offset
def capContact():
 # The outer edge hinges against the shoulder, then the whole cap is free.
 # Evaluate from the original rig each time so distributed chunks agree.
 from fruit import shoulder
 cap=O('Coco_Flower_Cap_Rig')
 M=cap.matrix_world
 shapes=[O('Coco_Flower_Cap_Rig_'+k) for k in ('BractRosette','CutUnderside')]
 level=0
 B=husk.matrix_world
 if M.translation.z<.052:
  low=min((M@v.co).z for ob in shapes for v in ob.data.vertices)
  level=max(0,.00018-low)
 elif s.frame_current<=66:
  R=B.inverted()@M
  for ob in shapes:
   for v in ob.data.vertices:
    pt=R@v.co
    if pt.xy.length>.058:continue
    level=max(level,shoulder(pt.xy.length)+.00012-pt.z)
 rise=Vector((0,0,level))
 if s.frame_current<=66 and M.translation.z>=.052:rise=B.to_3x3()@rise
 offset=M.to_3x3().inverted()@rise
 for ob in shapes:ob.location=offset
 return level
for i in range(int(start),int(end)):
 if clip=='open':openFruit(i)
 else:sample(i)
 bpy.context.view_layer.update();capContact()
 if clip=='open':lever(i)
 s.render.filepath=os.path.abspath(f'frames/{clip}-{i:04}.png')
 bpy.ops.render.render(write_still=True)
