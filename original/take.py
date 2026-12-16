"""Retarget the original packed Miami scenes. Time is in output frames."""
import bpy,sys,math,os
from math import sin,cos,pi
from mathutils import Vector
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from curb import exterior
s=bpy.context.scene
O=bpy.data.objects.get
clip,start,end,width,samples=sys.argv[-5:]
width=int(width)
s.render.resolution_x=width;s.render.resolution_y=width*16//9
s.render.resolution_percentage=100
s.cycles.samples=int(samples)
s.cycles.use_denoising=True
if os.getenv('GITHUB_ACTIONS'):s.cycles.denoiser='OPENIMAGEDENOISE'
else:s.cycles.use_denoising=False
s.render.use_persistent_data=True
s.render.image_settings.file_format='PNG'
s.render.image_settings.color_mode='RGB'
s.render.image_settings.color_depth='8'
s.render.image_settings.compression=10
# Calibrate the original jar to 64 US fl oz at the last fill. Keep the ray paths
# and distances to the original reflection cards the same.
wall=[(5.6,26),(7,33.8),(9,36.2),(11,37.35),(15,37.85),(113,37.85),(119,37.25),(125,35.45),(129,33.15),(134,30.2),(138,27.65),(138.5,27.56875)]
volume=sum(pi*(b-a)*(r*r+r*R+R*R)/3 for (a,r),(b,R) in zip(wall,wall[1:]))
s.unit_settings.scale_length=(1892705.892/volume)**(1/3)
def smooth(v):
 t=min(1,max(0,v))
 return t**3*(10+t*(-15+6*t))
def ramp(x,a,b):return smooth((x-a)/(b-a))
def frame(f):
 i=math.floor(f)
 s.frame_set(i,subframe=f-i)
jar=O('Ball_Jar_Rig');lid=O('Ball_Lid_Rig')
serving=clip.startswith('strain') or clip=='seal'
if serving:
 frame(384)
 exterior()
 for o in s.objects:
  if o.name.startswith(('Splash_Jar','Jar_MicroBubbles','Cup_Capillary','Ripple_Cup','Cup_Liquid')):
   o.animation_data_clear();o.hide_render=True
 for o in (jar,lid):
  o.animation_data_clear()
 jar.rotation_euler.z=0
 lid.rotation_euler=(0,0,0)
 body=O('Ball_Jar_Liquid')
 body.animation_data_clear()
 keys=body.data.shape_keys;keys.animation_data_clear()
 cam=O('Cam_07_Dolly_BallJarSeal')
 cam.animation_data_clear();cam.data.animation_data_clear()
 s.timeline_markers.clear();s.camera=cam
 # Form a real crimped wire bowl with a double lip and bent steel handle.
 material=O('Pitcher_pitcher_body').active_material
 sieve=bpy.data.objects.new('Strainer',None);s.collection.objects.link(sieve)
 def wires(radius,paths):
  curve=bpy.data.curves.new('INOX','CURVE');curve.dimensions='3D';curve.bevel_depth=radius;curve.bevel_resolution=1;curve.use_fill_caps=True
  for path in paths:
   line=curve.splines.new('POLY');line.points.add(len(path)-1)
   for p,v in zip(line.points,path):p.co=(*v,1)
  ob=bpy.data.objects.new('Mesh strainer',curve);s.collection.objects.link(ob);ob.parent=sieve;curve.materials.append(material)
 wires(.001,[[ (.030*cos(i*pi/60),.030*sin(i*pi/60),h) for i in range(121)] for h in [.001,.0029]])
 wires(.00115,[[ (.029,-.006,.002),(.118,-.006,.013)]+[(.118+.006*cos(i*pi/24),.006*sin(i*pi/24),.013) for i in range(-12,13)]+[(.029,.006,.002)]])
 paths=[]
 for i in range(-21,22):
  a=i*.00118
  b=(.0256**2-a**2)**.5
  def bowl(t):return -.0125*(1-(a*a+t*t)/.0256**2)
  paths.append([(a,b*k/24,bowl(b*k/24)) for k in range(-24,25)])
  paths.append([(b*k/24,a,.00024+bowl(b*k/24)) for k in range(-24,25)])
 for i in range(112):
  a=i*pi/56
  paths.append([(.0255*cos(a),.0255*sin(a),0),(.03*cos(a),.03*sin(a),.002)])
 wires(.00013,paths)
 # Subframe sampling between consecutive baked liquid profiles, by actual
 # surface height. One continuous symbolic fill per order.
 levels=[.0125+.126*smooth(i/59) for i in range(60)]
 def fill(h):
  body.hide_render=h<=.0125
  for k in list(keys.key_blocks)[1:]:k.value=0
  j=next((i for i in range(1,60) if levels[i]>=h),59)
  a=min(1,max(0,(h-levels[j-1])/(levels[j]-levels[j-1])))
  keys.key_blocks[str(353+j)].value=1-a
  keys.key_blocks[str(354+j)].value=a
 # Preserve the baked solve on a driver. Blender reevaluates animated
 # properties when rendering a still, so corrections go on the unkeyed rig.
 jug=O('Pitcher_Rig')
 driver=jug.copy()
 s.collection.objects.link(driver)
 jug.animation_data_clear()
 def pour(i):
  seal=clip=='seal'
  t=i/30
  f=436 if seal else (321+31*ramp(t,0,1.78) if t<1.78 else 352+(t-1.78)*60/2.56 if t<4.34 else 412+24*ramp(t,4.34,5.99))
  frame(f)
  jug.location=driver.location
  jug.rotation_euler=driver.rotation_euler
  if not seal and t<1.78:
   # Start at the exact taste return. Rise before turning the spout.
   base=ramp(t,.24,1.29)
   angle=ramp(t,.81,1.78)
   jug.location.x=.008+(jug.location.x-.008)*base
   jug.location.y=.002+(jug.location.y-.002)*base
   jug.location.z*=base
   jug.rotation_euler=(jug.rotation_euler.x*angle,jug.rotation_euler.y*angle,pi+(jug.rotation_euler.z-pi)*ramp(t,.54,1.36))
  phase=1 if seal else ramp(f,354,413)
  fill(.0125+.126*phase)
  # The mesh receives the original stream. Continue the falling ribbon
  # from the mesh to this portion's current surface.
  flow=O('Flow Pitcher_To_Jar')
  if 352<=f<=412:
   h=.0125+.126*phase
   bottom=.0125+.126*smooth((f-354)/59)
   scale=(.15-h)/(.15-bottom)
   # Retarget only vertices under the bowl, keeping the original spout contact.
   key=flow.data.shape_keys
   for k in list(key.key_blocks)[1:]:
    if k.value<.00001:continue
    src=clean[k.name]
    for j,v in enumerate(k.data):
     z=src[j];v.co.z=z if z>.15 else .15+(z-.15)*scale
  seat=0 if seal else ramp(t,.08,1.12)*(1-ramp(t,4.88,5.98))
  across=ramp(seat,.28,.81)
  sieve.location=(.265-.097*across,.105-.1*across,.01264+.201*ramp(seat,0,.48)-.05104*ramp(seat,.77,1))
  sieve.rotation_euler.z=.33
  x=t if seal else -1
  turn=.54*ramp(x,1.30,1.90)+.024*ramp(x,1.90,2)+.436*ramp(x,2,2.567)
  carry=ramp(x,.37,.93)
  lid.location=(.266-.098*carry,-.09+.095*carry,.00005+.222*ramp(x,0,.57)-(.07240-.012/s.unit_settings.scale_length)*ramp(x,.93,1.30)-.012/s.unit_settings.scale_length*turn)
  lid.rotation_euler.z=3*pi*(1-turn)
  jar.rotation_euler.z=-.015*ramp(x,2.48,2.57)*(1-ramp(x,2.57,3))
  close=1 if seal else ramp(t,4.38,6.04)
  dolly=ramp(x,0,2.82)
  target=Vector((.168,.005,.14-.042*close-.012*dolly))
  cam.location=(.203-.035*close,-.657+.151*close+.037*dolly,.203-.061*close-.005*dolly)
  # Show the pickup marks and follow each implement back to the jar.
  wide=(1-ramp(t,.14,1.62)+.62*ramp(t,4.48,6)) if not seal else .62*(1-ramp(t,.35,1.55))
  target.x+=.023*wide
  cam.location.y-=.218*wide
  cam.location.z+=.259*wide
  cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
  cam.data.dof.focus_distance=(target-cam.location).length-.034
  cam.data.dof.aperture_fstop=4.8
 clean={k.name:[p.co.z for p in k.data]for k in O('Flow Pitcher_To_Jar').data.shape_keys.key_blocks}
else:
 # Isolate the selected last set so neighbouring rooms cannot appear.
 startF,endF={'home':(611,632),'gym':(659,681),'yoga':(706,748)}[clip]
 def landing(i):
  frame(startF+(endF-startF)*i/125)
for i in range(int(start),int(end)):
 if serving:pour(i)
 else:landing(i)
 s.render.filepath=os.path.abspath(f'frames/{clip}-{i:04}.png')
 bpy.ops.render.render(write_still=True)
