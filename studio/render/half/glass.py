"""Half-gallon wide-mouth jar • dimensions authored in mm, rendered in metres."""
import bpy as b, numpy as np, math, os, sys, random
from pathlib import Path
from mathutils import Vector as V
from math import sin,cos,pi,sqrt
R=random.Random(294);U=R.uniform
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene;s.render.engine='CYCLES'
s.render.resolution_x=1080;s.render.resolution_y=1440;s.render.resolution_percentage=100
s.frame_end=90;s.render.fps=30
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=-.39
cy=s.cycles;cy.max_bounces=16;cy.transmission_bounces=14;cy.glossy_bounces=6;cy.diffuse_bounces=2
cy.use_denoising=True;cy.samples=24;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.045;cy.adaptive_min_samples=12
cy.use_animated_seed=False;cy.sample_clamp_indirect=3.2;cy.sample_clamp_direct=12
cy.caustics_reflective=False;cy.caustics_refractive=False;cy.blur_glossy=.48
s.render.use_persistent_data=True
def add(o):s.collection.objects.link(o);return o
def xyz(x):return V(x)*.001
def empty(n):
 o=add(b.data.objects.new(n,None));return o
def mat(name,c,r=.45,metal=0):
 m=b.data.materials.new(name);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=(*c,1);bs.inputs['Roughness'].default_value=r;bs.inputs['Metallic'].default_value=metal
 return m
def node(m,k):return m.node_tree.nodes.new('ShaderNode'+k)
def link(m,a,out,d,inp):m.node_tree.links.new(a.outputs[out],d.inputs[inp])
def surface(m,a):link(m,a,0,m.node_tree.nodes['Material Output'],0)
def glass(name,ior,col,r=.034,frost=0):
 m=mat(name,(.983,.996,.937),.39)
 g=node(m,'BsdfGlass');g.inputs['Color'].default_value=(*col,1);g.inputs['IOR'].default_value=ior;g.inputs['Roughness'].default_value=r
 if frost:
  bs=m.node_tree.nodes['Principled BSDF']
  k=node(m,'MixShader');k.inputs[0].default_value=frost;link(m,g,0,k,1);link(m,bs,0,k,2);surface(m,k)
 else:surface(m,g)
 return m
clear=glass('Flint glass • air',1.515,(.973,.995,.979),.021)
wet=glass('Flint glass • coconut water',1.515/1.333,(.996,.997,.984),.023,.07)
water=glass('Top meniscus',1.333,(.995,.993,.955),.036)
dew=glass('Dew',1.333,(.991,.998,1),.022)
bubble=glass('Air suspended in water',1/1.333,(1,1,1),.023)
silver=mat('Brushed tinplate',(.71,.722,.727),.236,.98)
chrome=mat('Rolled polished edge',(.59,.605,.59),.21,1)
for m in (silver,chrome):
 bs=m.node_tree.nodes['Principled BSDF']
 bs.inputs['Anisotropic'].default_value=.32
 t=node(m,'TexCoord');mp=node(m,'VectorMath');mp.operation='MULTIPLY';mp.inputs[1].default_value=(31,31,810)
 link(m,t,'Generated',mp,0);grain=node(m,'TexNoise');grain.inputs['Scale'].default_value=1;grain.inputs['Detail'].default_value=2;link(m,mp,0,grain,0)
 bump=node(m,'Bump');bump.inputs['Distance'].default_value=.000004;bump.inputs['Strength'].default_value=.14
 link(m,grain,0,bump,'Height');link(m,bump,0,bs,'Normal')
def mesh(n,verts,faces,m,parent=None):
 data=b.data.meshes.new(n)
 data.from_pydata(verts,[],faces);data.update()
 o=add(b.data.objects.new(n,data));o.parent=parent
 for mt in m if isinstance(m,tuple) else [m]:data.materials.append(mt)
 data.polygons.foreach_set('use_smooth',np.ones(len(faces),dtype=bool))
 return o
def surf(n,X,Y,Z,m,parent=None,closed=True):
 P=np.stack(np.broadcast_arrays(X,Y,Z),-1).astype(np.float32)*.001
 rows,cols,_=P.shape
 a=np.arange((rows-1)*cols,dtype='i').reshape(rows-1,cols)
 d=np.roll(a,-1,axis=1)
 F=np.stack((a,d,d+cols,a+cols),axis=-1)
 if not closed:F=F[:,:-1]
 F=F.reshape(-1,4)
 ob=mesh(n,P.reshape(-1,3).tolist(),F.tolist(),m,parent)
 return ob
def lathe(n,rz,m,parent=None,N=256,flute=False):
 r,z=np.array(rz).T[:,:,None];A=np.arange(N)[None,:]*(2*pi/N)
 if flute:
  # A rolled internal ridge between the glass turns, with a free run-in at the skirt.
  # An 8 mm pitch keeps this gap fixed for every angle on the thread.
  inner=(r==43.86)
  phase=(z+.18-(A+.72)*8/(2*pi))%8-4
  crest=np.clip((z-1.84)/.8,0,1)*np.clip((14.9-z)/.9,0,1)*np.exp(-(phase/.84)**2)
  r=r-inner*crest*.512
  w=(~inner)*np.clip(np.minimum((z-8.7)/.95,(16.1-z)/.85),0,1)
  r=r+w*(.114*np.cos(A*96)+.039*np.cos(A*192))
 return surf(n,r*np.sin(A),-r*np.cos(A),z,m,parent)
def curve(n,points,r,m,parent=None):
 d=b.data.curves.new(n,'CURVE');d.dimensions='3D';d.bevel_depth=.001*r;d.bevel_resolution=2;d.use_fill_caps=True
 sp=d.splines.new('POLY');sp.points.add(len(points)-1)
 for p,q in zip(sp.points,points):p.co=(*xyz(q[:3]),1);p.radius=q[3] if len(q)>3 else 1
 o=add(b.data.objects.new(n,d));o.parent=parent;d.materials.append(m);return o
jar=empty('Ball | 64 US fl oz');cap=empty('Wide mouth | helical band')
# Use the same non-round section for the inside and outside. Taper the corners at the shoulders.
def shape(a,z):
 w=np.clip((z-5)/25,0,1)*np.clip((200-z)/31,0,1)
 return w*(.46*(1-np.cos(4*a))+.047*np.sin(7*a+.08*z)+.022*np.cos(13*a+.06*z)+.058*np.sin(.086*z+.5*np.sin(a*6)))
inside=[(0,8.1),(30,8.1),(37,8.12),(42,8.2),(46,9.5),(49.5,12.5),(52.5,16.7),(54.7,21.6),(55.9,26.2),(56.45,31),(56.55,42),(56.55,158),(56.45,166),(56.15,171),(55.45,175),(54,179),(51.5,183.5),(48.6,187.3),(44.3,192.3),(41.2,196.5),(39.7,200.8),(39.25,205),(39.25,223.5),(39.6,225)]
Z=np.arange(8.1,225,.01)[:,None]
rad=np.interp(Z,*np.array(inside).T[::-1])
# Integrate the actual interior and account for the curved edge of the liquid.
vol=np.cumsum(pi*(rad[:,0]**2+2*rad[:,0]*shape(pi/8,Z[:,0])+1.5*shape(pi/8,Z[:,0])**2)*.01/1000)
level=Z[np.searchsorted(vol,1892.5),0]
print('Level in mm',level,'Capacity ml',vol[-1],flush=True)
assert 184<level<222
# Slightly concave underside, heavy rounded heel, continuous swept outer wall, rolled finish and inner wall.
outer=[(0,4),(28,4),(37,3.5),(42,2.9),(46,1.5),(48,.2),(49,0),(50,0),(51,.25),(53,1.5),(55.6,5),(57.0,8.3),(58,12.5),(58.8,17),(59.22,23),(59.4,29)]
outer+=[(59.42,z) for z in np.linspace(30,165,510)]
outer+=[(59.3,169),(59,172.5),(58.3,176),(57.2,179),(55.1,183),(52.4,187),(48.3,192),(45.2,196),(43.7,199),(43.15,202),(43.0,205.6),(43.4,206.2),(44.25,206.9),(44.35,207.7),(44.05,208.2),(43.35,208.8),(42.9,209.4),(42.64,211),(42.64,221),(43.1,222.4),(43.25,223.8),(43,224.8),(42.55,225.4),(41.5,225.6),(40.5,225.55),(39.88,225.33)]
K=len(outer)
profile=outer+list(reversed(sorted(inside+[(float(np.interp(z,*np.array(inside).T[::-1])),z) for z in [level,*np.arange(48,158,5)]],key=lambda p:p[1])))
r,z=np.array(profile).T[:,:,None]
A=np.r_[np.linspace(-pi,-.87,103,endpoint=False),np.linspace(-.87,.87,512,endpoint=False),np.linspace(.87,pi,103,endpoint=False)][None,:]
rho=r+shape(A,z)*np.clip(r/16,0,1)
# Height field displaces the wall itself. There is no printed logo or floating decal.
im=b.data.images.load(os.path.abspath('studio/render/half/relief.png'));im.colorspace_settings.name='Non-Color'
buf=np.empty(len(im.pixels),np.float32);im.pixels.foreach_get(buf);H=buf.reshape(1300,1000,4)[:,:,0]
u=np.clip(np.rint(499.5+A*59.42*1000/91).astype(int),0,999)
v=np.clip(np.rint((z-40)*1300/118.3).astype(int),0,1299)
rho[:K]+=(.86+.28*(z[:K]<83))*H[v[:K],u]
# Graduations, rails, and fine mold seams are part of the vessel.
for side in (-1,1):
 delta=side*A
 rail=np.exp(-((delta-1.03)/.024)**2)*np.clip((z-33)/2,0,1)*np.clip((160-z)/2,0,1)
 rho[:K]+=.42*rail[:K]
 for j in range(1,13):
  band=np.exp(-((z-32-10.21*j)/.59)**2)*np.clip((delta-1.07)*45,0,1)*np.clip((1.18+.14*(j%2==0)-delta)*45,0,1)
  rho[:K]+=.47*band[:K]
rho[:K]+=.18*np.exp(-((np.abs(A)-pi/2)/.018)**2)
o=surf('Moulded glass • lettering in relief',rho*np.sin(A),-rho*np.cos(A),z,(clear,wet),jar)
idx=np.repeat(((np.arange(len(z)-1)>=K)&(z[:-1,0]<=level+.001)).astype('i'),A.size)
o.data.polygons.foreach_set('material_index',idx)
# Single continuous optical boundary at the fill line.
R0=float(np.interp(level,*np.array(inside).T[::-1]))
rad=np.linspace(1,.000001,45)[:,None]
rad=1-(1-rad)**2
rm=(R0+shape(A,level))*rad
surf('Concave meniscus',rm*np.sin(A),-rm*np.cos(A),level+1.26*np.exp(-(1-rad)*36),water,jar)
for start in [0]:
 pts=[]
 for j in range(620):
  u=j/619;t=-.72+u*3.29*pi+start
  pts.append((42.65*sin(t),-42.65*cos(t),210+u*13.16,max(.01,min(1,u*26,(1-u)*26))))
 curve('8 mm lead • glass thread',pts,1.1,clear,jar)
# Two-piece wide mouth canning closure. Local zero is the bottom of the rolled skirt.
lathe('96 pressed flutes',[(43.92,0),(44.6,.03),(45.15,.42),(45.28,.95),(45.17,1.58),(44.62,2.07),(44.04,2.55),(44.28,3.17),(44.54,3.87),(44.5,4.68),(44.18,5.62),(44.08,6.58),(44.33,7.26),(44.74,7.97),(44.87,8.6),(44.85,9),(44.85,9.6),(44.85,10),(44.85,15),(44.8,15.6),(44.77,16.08),(44.59,16.68),(44,17.24),(43.23,17.49),(41,17.52),(39.5,17.47),(38.9,17.09),(38.87,16.62),(39.55,16.04),(42.96,16.05),*( (43.86,z0) for z0 in np.linspace(15.66,.5,92)),(43.92,0)],silver,cap,1152,True)
lathe('Tin seal • inset disc',[(0,15.58),(34.5,15.58),(36,15.19),(38.5,15.2),(40,15.45),(42.96,15.46),(43,16.0),(40,16.01),(38.55,15.88),(36.4,15.84),(35.1,16.61),(34.3,16.68),(33.45,16.54),(32,16.15),(0,16.15)],silver,cap)
for rr,zz,th in [(45.03,1.18,.26),(44.73,8.13,.14),(39.4,17.24,.19)]:
 lathe('Polished roll',[(rr+th*cos(a),zz+th*sin(a)) for a in np.linspace(0,pi*2,13)],chrome,cap)
def ease(f,a,h):
 k=max(0,min(1,(f-a)/(h-a)));return k*k*k*(10+k*(-15+6*k))
def pose(i):
 t=ease(i,40,58)*.54+ease(i,58,61)*.024+ease(i,61,78)*.436
 recoil=max(i-78,0)/30
 tip=-.011*ease(i,75,78)*cos(25*recoil)*math.exp(-11*recoil)
 jar.rotation_euler.z=tip;cap.rotation_euler.z=tip+(1-t)*pi*3
 cap.location.z=(210.18+12*(1-t)+21*(1-ease(i,26,40)))*.001
 for ob in [jar,cap]:ob.keyframe_insert(data_path='rotation_euler',frame=i)
 cap.keyframe_insert(data_path='location',frame=i)
# Individual spherical-cap droplets and a few pin bubbles.
def beads(n,beads,mat,root):
 verts=[];faces=[];nlon=10
 for c,w,h,d,e in beads:
  B=len(verts)
  for j in range(8):
   q=j*pi/7-pi/2
   for k in range(nlon):
    u=2*pi*k/nlon
    p=c+V((w*cos(u)*cos(q),d*sin(u)*cos(q),h*sin(q)))
    verts.append((p.x*cos(e)-p.y*sin(e),p.y*cos(e)+p.x*sin(e),p.z))
    if j:
     t=B+j*nlon+k;t1=B+j*nlon+(k+1)%nlon
     faces.append((t-nlon,t1-nlon,t1,t))
 return mesh(n,[xyz(v) for v in verts],faces,mat,root)
arr=[]
for j in range(1020):
 a=U(-2.2,2.2);h=U(25,169)
 if abs(a)<.77 and 41<h<158 and R.random()<.29:continue
 w=.116+R.random()**5*.95
 arr.append((V((0,-59.39-float(shape(a,h)),h)),w,w*U(1,1.56),w*.81,a))
beads('Cold dew',arr,dew,jar)
for i in range(3):
 arr=[]
 for k in range(61):
  h=U(26,level-26);w=U(.063,.41)
  arr.append((V((0,-U(10,47),h)),w,w,w,U(-pi,pi)))
 o=beads('Rising air',arr,bubble,jar)
 for k in range(1,91):
  t=(k-1)/30
  o.location=xyz((.64*sin(2*t+i),.5*cos(t),t*(3.5+i*1.65)))
  o.keyframe_insert(data_path='location',frame=k)
# Sun-washed timber.
wood=mat('Teak • satin',(.3,.14,.09),.46)
bs=wood.node_tree.nodes['Principled BSDF']
tex=node(wood,'TexCoord')
for l in ['diff','nor']:
 a=node(wood,'TexImage');a.image=b.data.images.load(os.path.abspath('preview-3d/assets/teak_'+l+'.webp'))
 link(wood,tex,'UV',a,'Vector')
 if l=='diff':link(wood,a,0,bs,'Base Color')
 else:
  a.image.colorspace_settings.name='Non-Color'
  nm=node(wood,'NormalMap');nm.inputs[0].default_value=.44;link(wood,a,0,nm,1);link(wood,nm,0,bs,'Normal')
b.ops.mesh.primitive_cube_add(size=1,location=(0,0,-.022))
table=b.context.object;table.dimensions=(2.4,1.3,.044);table.data.materials.append(wood)
for l in table.data.uv_layers.active.data:l.uv=(l.uv.x*11.7,l.uv.y*6.35)
def emit(name,c,e=1):
 m=mat(name,c);a=node(m,'Emission');a.inputs[0].default_value=(*c,1);a.inputs[1].default_value=e;surface(m,a);return m
def sheet(n,pos,width,height,m,normal=(0,-1,0)):
 o=mesh(n,[xyz((x*width*.5,y*height*.5,0)) for x,y in [(-1,-1),(1,-1),(1,1),(-1,1)]],[(0,1,2,3)],m)
 o.location=xyz(pos);o.rotation_euler=V(normal).to_track_quat('Z','Y').to_euler();o.visible_shadow=False
 return o
w=s.world=b.data.worlds.new('Sky');w.use_nodes=True
w.node_tree.nodes['Background'].inputs[0].default_value=(.126,.141,.155,1)
w.node_tree.nodes['Background'].inputs[1].default_value=.75
# Soft low sky. Broad banks and black cutters model the glass edges.
sky=emit('Dawn',(.66,.71,.84),1.46);tex=node(sky,'TexCoord');sep=node(sky,'SeparateXYZ')
link(sky,tex,'Generated',sep,0);cr=node(sky,'ValToRGB');l=cr.color_ramp.elements;l[0].color=(.12,.17,.155,1);l[-1].color=(.39,.58,.75,1)
for f,c in [(.29,(.27,.23,.154)),(.40,(.086,.121,.095)),(.463,(.44,.56,.54)),(.47,(2.01,1.23,.64)),(.515,(1.23,.929,.684)),(.6,(.55,.69,.78))]:
 l.new(f).color=(*c,1)
link(sky,sep,1,cr,0);link(sky,cr,0,sky.node_tree.nodes['Emission'],0)
sheet('Horizon',(0,2200,0),10500,4200,sky)
shade=mat('Dark flags',(.002,.002,.002),.91)
softbox=emit('Silk',(1,.975,.91),4.7)
for side in [-1,1]:
 for angle,width,m in [(59,133,shade),(105,147,shade),(136,129,softbox),(149,52,shade),(38,52,softbox),(18,62,shade)]:
  a=angle*pi/180;dx=side*sin(a);dy=-cos(a)
  flag=sheet('Reflector',(dx*442,dy*442,211),width,690,m,(-dx,-dy,0))
  flag.visible_camera=False;flag.visible_transmission=False
def key(name,x,y,z,W,H,power,col):
 l=b.data.lights.new(name,'AREA');l.energy=power;l.shape='RECTANGLE';l.size=W*.001;l.size_y=H*.001;l.color=col
 o=add(b.data.objects.new(name,l));o.location=xyz((x,y,z));o.rotation_euler=(xyz((0,0,120))-o.location).to_track_quat('-Z','Y').to_euler()
key('Window',-388,-234,438,183,620,8,(1,.945,.86))
key('Rim',262,227,338,130,466,10,(1,.83,.605))
key('Skylight',0,0,660,470,300,6,(.93,.962,1))
key('Sun',-320,553,357,113,154,6,(1,.71,.46))
# Reflected studio cuts, positioned below and above the camera axis.
for i,(h,size,m) in enumerate([(22,75,shade),(542,190,shade),(98,28,softbox)]):
 o=sheet('Studio cut',(0,-670,h),930,size,m,(0,1,0))
 o.visible_camera=False;o.visible_transmission=False
# Broad, soft daylight returning from the rear of the counter.
rear=emit('Porcelain bounce',(.92,.935,.90),1.)
rtc=node(rear,'TexCoord');rs=node(rear,'SeparateXYZ');link(rear,rtc,'Generated',rs,0)
def roll(channel,knots):
 r=node(rear,'ValToRGB');r.color_ramp.interpolation='EASE'
 l=r.color_ramp.elements
 l[0].color=(*knots[0][1],1);l[1].color=(*knots[-1][1],1)
 for at,c in knots[1:-1]:l.new(at).color=(*c,1)
 link(rear,rs,channel,r,0);return r
vr=roll(1,[(0,(.53,.35,.21)),(.31,(.84,.72,.52)),(.48,(.94,.855,.68)),(.61,(.647,.78,.76)),(.82,(1.31,1.28,1.19)),(1,(.78,.88,1.1))])
hr=roll(0,[(0,(.31,.42,.32)),(.22,(.04,.068,.043)),(.26,(1.9,1.91,1.8)),(.38,(.21,.275,.21)),(.535,(1.19,1.18,1.18)),(.665,(.255,.24,.20)),(.735,(1.78,1.66,1.56)),(.775,(.09,.097,.074)),(1,(.72,.84,.76))])
multi=node(rear,'MixRGB');multi.blend_type='MULTIPLY';multi.inputs[0].default_value=1
link(rear,vr,0,multi,1);link(rear,hr,0,multi,2);link(rear,multi,0,rear.node_tree.nodes['Emission'],0)
o=sheet('Transmitted sky',(0,104,81),255,450,rear)
o.visible_camera=False; o.visible_glossy=False
# Beyond the counter, a shaded palm and distant specular highlights.
leaf=mat('Palm leaf',(.034,.083,.018),.48)
for i in range(5):
 x=(-1 if i<3 else 1)*U(397,770);y=U(970,1450)
 base=V((x,y,U(-217,190)))
 d=V((-math.copysign(U(170,480),x),0,U(220,450)))
 for k in range(19):
  t=k/20;c=base+d*t+V((0,0,138*sin(t*pi)))
  for sign in [-1,1]:
   end=c+V((sign*U(108,223),sign*83,-U(156,314)*sin(t*pi)))
   v=(end-c);side=V((v.z,0,-v.x)).normalized()*U(8,19)
   mid=c+v*.4+V((0,0,30))
   mesh('Distant palm',[xyz(p) for p in (c,mid+side,end,mid-side)],[(0,1,2,3)],leaf)
glow=emit('Distant glint',(1,.76,.41),4.9)
for k in range(65):
 x=U(-810,832);h=U(-386,-145);r=U(1,7)
 sheet('Distant light',(x,1570,h),r*2,r,glow)
cam=b.data.cameras.new('Macro 82 mm');ob=add(b.data.objects.new('Camera',cam));s.camera=ob
cam.lens=82;cam.sensor_width=36;cam.sensor_fit='HORIZONTAL';cam.clip_start=.015
cam.dof.use_dof=True;cam.dof.aperture_fstop=10;cam.dof.aperture_blades=9
for f in range(1,91):
 pose(f)
 u=ease(f,-9,83)
 az=-.223+.356*u
 r=306+238*ease(f,2,53)-26*ease(f,64,97)
 target=xyz((0,0,100+18*ease(f,2,51)))
 ob.location=target+xyz((r*sin(az),-r*cos(az),35+102*ease(f,1,67)))
 ob.rotation_euler=(target-ob.location).to_track_quat('-Z','Y').to_euler()
 cam.dof.focus_distance=(ob.location-target).length-.054+.006*ease(f,10,61)
 ob.keyframe_insert('location',frame=f);ob.keyframe_insert('rotation_euler',frame=f);cam.dof.keyframe_insert('focus_distance',frame=f)
s.frame_set(1);b.ops.file.pack_all()
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('half.blend'),compress=True)
