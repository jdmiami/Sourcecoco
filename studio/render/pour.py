"""Revise drink geometry in the packed crown scene. All dimensions here are in metres."""
import bpy, math, random, sys, bmesh
from math import sin,cos,pi,sqrt,exp
from mathutils import Vector,Matrix
import numpy as np
s=bpy.context.scene
O=bpy.data.objects.get
s.frame_set(1)
def smooth(x):
 x=min(1,max(x,0));return x*x*x*(10+x*(-15+6*x))
def surface(name,rows,N,mat,parent=None):
 faces=[]
 for i in range(len(rows)//N-1):
  for j in range(N):
   a=i*N+j;b=i*N+(j+1)%N;faces.append((a,b,b+N,a+N))
 me=bpy.data.meshes.new(name)
 me.from_pydata(rows,[],faces)
 for p in me.polygons:p.use_smooth=True
 me.materials.append(mat)
 obj=bpy.data.objects.new(name,me);s.collection.objects.link(obj);obj.parent=parent
 return obj
def bs(m):return next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
def remove(o):bpy.data.objects.remove(o,do_unlink=True)
jar=O('Ball_Jar_Rig')
old=O('BallJar_jar_glass');glass=old.active_material
remove(old)
P=[(0,1.4),(19,1.1),(27,0),(31,0),(34,.8),(36.5,2.4),(38.5,4.8),(39.9,7.7),(40.8,11),(41,15),(41,111),(40.8,116),(40.3,119),(39.3,122.5),(38,126),(36,130),(33.3,134),(31,137.5),(30,140),(29.8,143),(29.8,146),(30.7,146.7),(31.4,147.3),(31.5,148.3),(31,149.2),(30.1,149.5),(30.1,165),(29.9,166.7),(29,167.5),(27.8,167.4),(27.3,166.5),(27.3,142),(27.9,138),(30.4,134),(33.3,129),(35.6,125),(37.4,119),(38,113),(38,15),(37.6,11),(36.3,8.7),(34,6.7),(30,5.5),(25,5),(0,5.5)]
# Lower the glass lip and its closure together. Keep the threaded travel
# and the distance from the liner to the rim intact.
SEAT=.14965
lower=.1546-SEAT
P=[(r,z-lower*1000 if z>=165 else z) for r,z in P]
# A short smooth neck below the bead leaves the threads under the skirt.
N=192
angles=[2*pi*i/N for i in range(N)]
g=surface('BallJar_jar_glass',[(.001*r*sin(a),-.001*r*cos(a),.001*z) for r,z in P for a in angles],N,glass,jar)
# Continuous projection across the front seam. Relief on the outer wall only.
uv=g.data.uv_layers.new(name='Ball relief')
for l in g.data.loops:
 i,j=divmod(l.vertex_index,N);a=angles[j];a=a if a<pi else a-2*pi
 uv.data[l.index].uv=(max(.001,min(.999,.5+a/2.31)),min(.999,max(.001,(P[i][1]-13)/109))) if i<15 and abs(a)<1.23 else (.001,.001)
bs(glass).inputs['Roughness'].default_value=.036
for n in glass.node_tree.nodes:
 if n.type=='BUMP':n.inputs['Distance'].default_value=.00088
for o in list(jar.children):
 if 'ticks' in o.name:
  o.location.x*=.87;o.scale.x*=.87
 if 'neck_thread' in o.name:
  o.scale.xy=(.759,.759)
  o.location.z=-.00028
 if 'Dew' in o.name:o.scale.xy=(.872,.872)
for o in O('Ball_Lid_Rig').children:
 o.scale.xy=(.757,.757)
 bs(o.active_material).inputs['Roughness'].default_value=.195
lid=O('Ball_Lid_Rig')
for f in range(1,451):
 s.frame_set(f)
 # Keep the cap flush on the wood and clear of the shoulder while passing.
 shift=1-smooth((f-330)/6) if f<=352 else smooth((f-426)/3)
 # Small wrist clearance on the approach once the band is over the neck.
 clearance=.010*(smooth((f-330)/6)*(1-smooth((f-336)/6))+smooth((f-421)/5)*(1-smooth((f-426)/3)))
 lid.location.z-=lower*shift+clearance
 lid.keyframe_insert('location',index=2,frame=f)
s.frame_set(1)
# Chilled beads cling to the glass barrel.
rng=random.Random(132)
bm=bmesh.new()
for _ in range(520):
 a=rng.uniform(-pi,pi);z=rng.uniform(.016,.114);r=.00014+.00068*rng.random()**4
 if abs(a)<.8 and .031<z<.104 and rng.random()<.79:continue
 bmesh.ops.create_icosphere(bm,subdivisions=2,radius=r,matrix=Matrix.Translation((.041*sin(a),-.041*cos(a),z)))
me=bpy.data.meshes.new('Beads');bm.to_mesh(me);bm.free()
dew=O('Jar_Condensation_Dew');me.materials.append(dew.active_material);dew.data=me;dew.scale=(1,1,1)
for p in me.polygons:p.use_smooth=True
water=O('Pitcher_Liquid').active_material
bs(water).inputs['Transmission Weight'].default_value=.93
bs(water).inputs['Base Color'].default_value=(.87,.97,.91,1)
bs(water).inputs['Roughness'].default_value=.022
juice=water.copy();juice.name='Fresh opalescent coconut water'
bs(juice).inputs['Transmission Weight'].default_value=.765
bs(juice).inputs['Base Color'].default_value=(.86,.91,.76,1)
def visible(obj,a,b):
 for f,h in [(1,True),(a,False),(b+1,True)]:
  obj.hide_render=obj.hide_viewport=h
  for prop in ['hide_render','hide_viewport']:obj.keyframe_insert(prop,frame=f)
def morph(o,vs,f):
 if o.data.shape_keys is None:
  o.shape_key_add(name='Basis')
 k=o.shape_key_add(name=str(f),from_mix=False)
 k.data.foreach_set('co',np.asarray(vs,dtype='f').ravel())
 for t,v in [(f-1,0),(f,1),(f+1,0)]:
  k.value=v;k.keyframe_insert('value',frame=t)
def liquid(f):
 h=.0125+.126*smooth((f-354)/59)
 surf=min(1,max(0,(f-354)/4))*min(1,max(0,(422-f)/10))
 R=lambda z:np.interp(z,[.0056,.007,.009,.011,.015,.113,.119,.125,.129,.134,.138,.142],[.026,.0338,.0362,.03735,.03785,.03785,.03725,.03545,.03315,.0302,.02765,.027])
 r=R(h)
 # Sample the wall separately from the meniscus. Positive spacing keeps
 # the side normals stable at every fill level, including at the shoulder.
 rows=[(0,.0056),(.026,.0056),(.0338,.007),(.0362,.009),(.03735,.011)]
 rows += [(R(z),z) for z in np.linspace(.011,h-.00065,35)[1:]]
 rows += [(r,h+.00018),(r-.00017,h+.00052),(r-.00038,h+.00049),(r-.00085,h+.00012)]
 ktop=len(rows)-4
 for k in range(21):
  d=(r-.0013)*(20-k)/20
  rows.append((d,h+surf*(.00125*sin(d*552-f*1.24)*exp(-d*40)-.0028*exp(-(d/.005)**2))))
 return [(d*sin(a),-d*cos(a),z+(.00037*surf*sin(a+f*.48)*d/r if i>=ktop else 0)) for i,(d,z) in enumerate(rows) for a in angles[::3]]
remove(O('Ball_Jar_Liquid'))
body=surface('Ball_Jar_Liquid',liquid(354),64,juice,jar)
visible(body,354,999)
for f in range(354,424):morph(body,liquid(f),f)
# Hold the last surface throughout the trip
last=body.data.shape_keys.key_blocks[-1];last.value=1;last.keyframe_insert('value',frame=424)
for o in list(s.objects):
 if o.name.startswith('Ripple_Jar'):remove(o)
# Connect the moving pool to the projecting spout, including a flared wet lip.
pitch=O('Pitcher_Rig')
for start,stop in [(258,298),(352,412)]:
 for f in range(start-3,stop+4):
  s.frame_set(f)
  pool=O('Pitcher_Liquid')
  z=pool.location.z+.053*pool.scale.z
  inv=pitch.matrix_world.to_3x3().transposed()@Vector((0,0,1))
  lip=.1455
  vs=[]
  for i in range(15):
   t=i/14;x=.025+.037*t
   v=(z-x*inv.x/inv.z-.002)*(1-smooth(t))+(lip+.001)*smooth(t)
   for j in range(20):
    a=j*pi/10;vs.append((x,(.022-(.018 if start==258 else .0192)*t)*cos(a),v+(.0028+.004*(1-t))*sin(a)))
  if f==start-3:
   tongue=surface('Pour over lip '+str(start),vs,20,water,pitch);visible(tongue,start-3,stop+3)
  morph(tongue,vs,f)
# Sample the ballistic path. Advect asymmetric waves downstream in flight time.
for name,start,end,rad in [('Coco_To_Pitcher',160,214,.0068),('Pitcher_To_Cup',258,298,.00435),('Pitcher_To_Jar',352,412,.00425)]:
 old=O('Stream_'+name)
 for f in range(start,end+1):
  s.frame_set(f);pts=old.data.splines[0].points
  A,B,C=[Vector(pts[i].co[:3]) for i in (0,5,10)]
  q=2*(A+C-2*B);v=C-A-q
  T=max(.002,sqrt(abs(2*q.z)/9.81))
  vs=[]
  for i in range(61):
   t=i/60;p=A+t*v+t*t*q
   age=f-30*T*t
   phase=age*1.48+sin(age*.41)
   w=sin(phase)+.5*sin(phase*1.69)
   p.x+=.00095*t*w;p.y+=.0014*t*cos(phase*1.21)
   tangent=(v+2*t*q).normalized()
   X=tangent.cross(Vector((0,1,0))).normalized();Y=tangent.cross(X)
   r=rad*sqrt(max(.01,v.length)/max(.01,(v+2*t*q).length))**.78
   r*=min(1,.34+(f-start)*.27)*(.94+.11*sin(.56*age)+.055*cos(.94*age)+.08*w)
   r*=max(.035,min(1,(end-f+t*2.5)/3))
   if start==352:
    # Let a thin trailing thread drain away from the spout instead of
    # leaving a blunt cylinder hanging over the mouth.
    r*=1-.29*smooth((age-393)/14)
    if f>=409:
     r*=.43+.57*smooth((t+.03)/.55)
     r*=sqrt(max(.0001,min(1,t*22)))
   if f<start+4:r*=min(1,sqrt((1-t)*15))
   if f>end-4:r*=min(1,sqrt(t*15))
   for j in range(18):
    a=j*pi/9;rr=r*(1+.088*sin(3*a+phase)+.047*sin(5*a-phase*.7)+.09*cos(2*a+2.5*t))
    vs.append(tuple(p+rr*(cos(a)*X+sin(a)*Y)))
  if f==start:
   obj=surface('Flow '+name,vs,18,water);visible(obj,start,end)
  morph(obj,vs,f)
 remove(old)
# One small bead grows at the lip and then accelerates into the jar.
drip=O('Spout_Drip_Jar')
s.frame_set(412)
origin=drip.location.copy()
for f in range(409,419):
 s.frame_set(f)
 t=(f-412)/30
 drip.scale*=.64
 if t>=0:
  drip.location=origin+Vector((.024*t,0,-.5*9.81*t*t))
  drip.scale.z*=1-.29*smooth(t/.072)
 drip.keyframe_insert('location',frame=f);drip.keyframe_insert('scale',frame=f)
 drip.hide_render=drip.hide_viewport=f>=417
 for k in ('hide_render','hide_viewport'):drip.keyframe_insert(k,frame=f)
s.frame_set(1)
# Bring the existing shell and harvest basket into frame.
O('Coastal_Lambis_Shell_CC0').location=(.192,-.164,0)
O('Coastal_Lambis_Shell_CC0').scale*=.64
for n in ['Wicker_Harvest_Basket_CC0','BG_Coco_InBasket_1','BG_Coco_InBasket_2']:
 o=O(n);o.location.x+=.19;o.location.y+=.085
# Frame the seal centrally and stay with the jar on the cut to ice.
cam=next(o for o in s.objects if o.name.startswith('Cam_07_'))
for mark in s.timeline_markers:
 if mark.frame==438:mark.camera=cam
for f in range(302,451):
 s.frame_set(f)
 u=smooth((f-397)/50);target=Vector((.168,.005,.14-.054*u))
 cam.location.x=.168+.035*(1-u);cam.location.y=-.657+.188*u;cam.location.z=.203-.066*u
 cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.data.dof.focus_distance=(target-cam.location).length-.034
 cam.data.dof.aperture_fstop=4.8
 cam.data.keyframe_insert('dof.focus_distance',frame=f)
 for prop in ['location','rotation_euler']:cam.keyframe_insert(prop,frame=f)
s.frame_set(1)
# Rake light through the moving water; preserve the warm edge.
lamp=bpy.data.lights.new('Diffusion behind beverage','AREA')
lamp.shape='RECTANGLE';lamp.size=.24;lamp.size_y=.37;lamp.energy=2.2
obj=bpy.data.objects.new(lamp.name,lamp);s.collection.objects.link(obj)
obj.location=(.34,.34,.234);obj.rotation_euler=(Vector((.146,.005,.102))-obj.location).to_track_quat('-Z','Y').to_euler()
# Show the distance from lip to cup during the overhead beat.
over=next(o for o in s.objects if o.name.startswith('Cam_06_'))
for f in range(236,303):
 s.frame_set(f);u=smooth((f-236)/26)*(1-smooth((f-286)/21))
 aim=Vector((-.105,.002-.043*u,.07+.012*u))
 a=.14+.69*u
 d=.99-.49*u
 over.location=aim+Vector((-.14*sin(a),-.99*sin(a),cos(a)))*d
 over.rotation_euler=(aim-over.location).to_track_quat('-Z','Y').to_euler()
 over.data.dof.focus_distance=d;over.data.keyframe_insert('dof.focus_distance',frame=f)
 for prop in ['location','rotation_euler']:over.keyframe_insert(prop,frame=f)
s.frame_set(1)
