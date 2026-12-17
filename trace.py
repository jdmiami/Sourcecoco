"""Render the evaluated physical animation, keeping all transforms in metres."""
import base64
import bpy as B,sys,os,struct,json,math,time
from mathutils import Matrix,Vector
import numpy as np
from pathlib import Path
args=sys.argv[sys.argv.index('--')+1:]
W,S=int(args[0]),int(args[1])
B.ops.wm.read_factory_settings(use_empty=True)
s=B.context.scene
s.render.engine='CYCLES'
s.cycles.samples=S
s.cycles.use_denoising=S>=8 and W>=540
s.cycles.max_bounces=7
s.cycles.diffuse_bounces=2
s.cycles.glossy_bounces=3
s.cycles.transmission_bounces=6
s.cycles.sample_clamp_indirect=4
s.cycles.use_adaptive_sampling=True
s.cycles.adaptive_threshold=.035
s.cycles.blur_glossy=.6
s.render.resolution_x=W
s.render.resolution_y=W*16//9
s.render.resolution_percentage=100
s.render.use_persistent_data=True
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.view_settings.exposure=.1
def obj(name,data):
 o=B.data.objects.new(name,data)
 s.collection.objects.link(o)
 return o
cam=s.camera=obj('Flight',B.data.cameras.new('A'))
cam.data.sensor_fit='VERTICAL'
cam.data.sensor_height=36
cam.data.clip_start=.009
cam.data.clip_end=2500
cam.data.dof.use_dof=True
cam.data.dof.aperture_fstop=3.6
cam.data.dof.aperture_blades=9
R=Matrix.Rotation(math.pi/2,4,'X')
s.world=B.data.worlds.new('South Florida')
s.world.use_nodes=True
N=s.world.node_tree
def new(t):return N.nodes.new('ShaderNode'+t)
def put(a,v):
 if isinstance(v,B.types.NodeSocket):N.links.new(v,a)
 else:a.default_value=v
def node(t,out,*pairs):
 n=new(t)
 for a,b in pairs:put(n.inputs[a],b)
 return n.outputs[out]
env=new('TexEnvironment')
env.image=B.data.images.load(os.path.abspath('assets/miami-light.hdr'))
bg=N.nodes.get('Background')
# Fill hemisphere under the dense canopy, with an unclipped HDR key.
sky=new('MixRGB');sky.blend_type='ADD'
put(sky.inputs[0],1);put(sky.inputs[1],env.outputs[0]);put(sky.inputs[2],(.197,.231,.29,1))
put(bg.inputs[0],sky.outputs[0]);put(bg.inputs[1],1.18)
bounce=obj('Diffusion silk',B.data.lights.new('Fill','AREA'))
bounce.data.energy=245;bounce.data.size=3.4;bounce.data.color=(1,.953,.851)
bounce.visible_camera=False
bounce.data.use_shadow=False
sun=obj('Coastal sunlight',B.data.lights.new('Key','SUN'))
sun.data.angle=.074
sun.data.color=(1,.88,.68)
sun.data.energy=4.4
sun.rotation_euler=Vector((-3.25,2.3,4.88)).to_track_quat('Z','Y').to_euler()
shaders={}
def product(a,b):
 n=new('MixRGB');n.blend_type='MULTIPLY';put(n.inputs[0],1);put(n.inputs[1],a);put(n.inputs[2],b);return n.outputs[0]
def scan(file,vec,box=False):
 n=new('TexImage');n.image=B.data.images.load(os.path.abspath('assets/'+file),check_existing=True)
 if box:n.projection='BOX';n.projection_blend=.22
 put(n.inputs[0],vec)
 return n.outputs[0]
def shader(o,kind,vertex):
 global N
 name=o.get('file','')
 tag=o['tag']
 if o.get('glass',0)>.2 or o.get('alpha')==.39:tag='glass'
 if name.startswith('skin'):tag='fruit'
 if name in ['soil.webp','meadow.webp','trunk.webp','table.webp','concrete_floor_02.jpg']:tag='scan'
 
 if tag=='acreage':name='meadow.webp'
 key=tag,name,vertex,o.get('metal'),o.get('rough'),tuple(o.get('repeat',[])),tuple(o.get('glow',[]))
 if key in shaders:return shaders[key]
 m=B.data.materials.new(tag or 'Physical');shaders[key]=m;m.use_nodes=True
 N=m.node_tree
 bs=N.nodes.get('Principled BSDF')
 def prop(k,v):put(bs.inputs[k],v)
 color=node('ObjectInfo','Color')
 if vertex:color=product(color,node('VertexColor',0))
 def mul(x):
  nonlocal color
  color=product(color,(x,x,x,1) if isinstance(x,(float,int)) else x)
 def scale(v,x):return scaled(v,x)
 def scaled(v,x):
  n=new('VectorMath');n.operation='MULTIPLY';put(n.inputs[0],v);put(n.inputs[1],x);return n.outputs[0]
 tc=new('TexCoord')
 world=node('NewGeometry','Position')
 def noise(v,f,d=3):return node('TexNoise','Fac',('Vector',v),('Scale',f),('Detail',d))
 def bump(h,dist,strength):
  prop('Normal',node('Bump','Normal',('Height',h),('Strength',strength),('Distance',dist)))
 metal=o.get('metal',0);rough=o.get('rough',.58)
 if tag=='orchardFloor':
  # Mix the scans in linear light, using the same erosion masks for
  # diffuse reflectance and tangent-space microrelief.
  coord=tc.outputs['UV']
  rgba=node('VertexColor',0)
  path=node('SeparateXYZ',0,(0,rgba))
  root=node('SeparateXYZ',1,(0,rgba))
  value=node('SeparateXYZ',2,(0,rgba))
  def mix(fac,a,b):return node('MixRGB',0,(0,fac),(1,a),(2,b))
  def texture(src,uv,normal):
   ext='nor_gl' if normal else 'diff'
   n=new('TexImage')
   n.image=B.data.images.load(os.path.abspath('assets/'+src+'_'+ext+'_2k.jpg'),check_existing=True)
   if normal:n.image.colorspace_settings.name='Non-Color'
   put(n.inputs[0],uv)
   return n.outputs[0]
  def soil(normal):
   grass=texture('grass_ground',coord,normal)
   limestone=texture('grass_path_2',scale(coord,(1.51,1.51,1)),normal)
   humus=texture('grass_path_3',scale(coord,(.72,.72,1)),normal)
   if not normal:
    grass=product(grass,(.61,1.53,.61,1))
    limestone=product(limestone,(.74,.766,.79,1))
    humus=product(humus,(.525,.58,.53,1))
   return mix(path,mix(root,grass,humus),limestone)
  color=product(soil(False),value)
  prop('Normal',node('NormalMap','Normal',('Color',soil(True)),('Strength',.82)))
  rough=.92
 elif name and '/' not in name and (Path('assets')/name).exists():
  u,v=o.get('repeat',[1,1])
  if tag=='acreage':u,v=115,58
  p=scale(tc.outputs['UV'],(u,v,1))
  tex=scan(name,p)
  mul(tex)
  if tag=='tower':
   mul(1.51);rough=.164;metal=.41;prop('Coat Weight',.34)
  if name=='meadow.webp':mul(1.05)
  if name=='soil.webp':mul(1.18)
  if tag=='fruit':
   mul(1.02);rough=.345;prop('Coat Weight',.14);prop('Coat Roughness',.27)
   bump(scan(o['bump'],p) if o.get('bump') else tex,.00064,.48)
  elif not name.startswith('print-'):bump(tex,.008 if name in ['soil.webp','meadow.webp','trunk.webp'] else .0013,.48)
 elif tag=='lagoon':
  color=(.017,.175,.202,1);metal=.15;rough=.092
  prop('IOR',1.335);prop('Coat Weight',.64)
  bump(noise(scale(tc.outputs['Object'],(1,3.6,1)),2,6),.18,.65)
 elif tag=='foliage':
  rough=.51
  prop('Sheen Weight',.08)
  mul((.91,1.13,.86,1))
  vein=noise(scale(tc.outputs['UV'],(68,2,1)),1.7)
  mul(node('MapRange',0,(0,vein),('To Min',.74),('To Max',1.12)))
  bump(vein,.0004,.27)
 elif tag in ['ice','glass']:
  prop('Transmission Weight',.84 if tag=='ice' else .993)
  metal=0;rough=.105 if tag=='ice' else .027
  prop('IOR',1.31 if tag=='ice' else 1.49)
  color=(.83,.966,.994,1) if tag=='ice' else (.955,.991,.97,1)
  if tag=='ice':bump(noise(tc.outputs['Generated'],8),.00096,.46)
 elif tag=='tower':
  metal=.58;rough=.154;color=(.18,.358,.397,1)
 elif tag=='terrace':
  # Use the object coordinates of the set to keep grain registered on turns.
  stone=scan('concrete_floor_02.jpg',scale(world,(.41,)*3),True)
  asphalt=scan('asphalt_02.jpg',scale(world,(.48,)*3),True)
  dark=node('MapRange',0,(0,node('RGBToBW',0,(0,color))),('From Min',.068),('From Max',.15))
  mul(node('MixRGB',0,(0,dark),(1,asphalt),(2,stone)));mul(2.17)
  bump(noise(world,132),.0018,.39)
 elif metal>.46:
  rough=max(.19,rough)
  bump(noise(scale(tc.outputs['Generated'],(1,8,1)),88,2),.000065,.235)
 elif metal>.1:prop('Coat Weight',.47)
 if tag=="portal":
  prop("Alpha",.254);rough=.083;metal=.73
 prop('Base Color',color);prop('Metallic',metal);prop('Roughness',rough)
 if max(o.get('glow',[0]))>.03:
  prop('Emission Color',(*o['glow'],1));prop('Emission Strength',1.2)
 return m
def array(ref,dtype='f'):
 return np.frombuffer(data,dtype,ref[1],ptr+ref[0])
def geom(g):
 v=array(g['pos']).reshape(-1,3)
 ix=array(g['idx'],'I')[:g['count']] if 'idx' in g else np.arange(g['count'],dtype='i')
 ix=ix[:len(ix)//3*3]
 m=B.data.meshes.new(g['type'])
 m.vertices.add(len(v));m.vertices.foreach_set('co',v.ravel())
 m.loops.add(len(ix));m.loops.foreach_set('vertex_index',ix.astype('i'))
 m.polygons.add(len(ix)//3);m.polygons.foreach_set('loop_start',np.arange(0,len(ix),3,dtype='i'))
 m.update()
 if g['smooth']:m.polygons.foreach_set('use_smooth',np.ones(len(ix)//3,dtype=bool))
 if 'uv' in g:
  uv=array(g['uv']).reshape(-1,2)
  if len(uv)==len(v):m.uv_layers.new().data.foreach_set('uv',uv[ix].ravel())
 if 'col' in g:
  rgb=array(g['col']).reshape(-1,3)
  col=m.color_attributes.new(name='Tint',type='FLOAT_COLOR',domain='POINT')
  col.data.foreach_set('color',np.column_stack((rgb,np.ones(len(v),'f'))).ravel())
 m.materials.append(None)
 return m
meshes={};objects={}
def mat(a):return Matrix(np.asarray(a).reshape(4,4).T)
for f in args[2:]:
 start=time.time()
 data=Path(f).read_bytes()
 ptr=4+struct.unpack('I',data[:4])[0]
 doc=json.loads(data[4:ptr])
 for label,blob in doc.get('prints',{}).items():
  if Path(label).name==label and label.startswith('print-') and label.endswith('.png'):
   (Path('assets')/label).write_bytes(base64.b64decode(blob))
 cam.matrix_world=R@mat(doc['camera'])
 cam.data.lens=18/math.tan(math.radians(doc['fov']*.5))
 cam.data.dof.focus_distance=max(.1,doc['focus'])
 bounce.matrix_world=cam.matrix_world@Matrix.Translation((-.89,1.07,.92))
 bounce.data.energy=161*max(0,min(1,(9-doc['camera'][13])/5))
 cam.data.dof.use_dof=doc['camera'][13]<8
 old=[]
 for i,g in doc['shapes'].items():
  if int(i) in meshes:old.append(meshes[int(i)])
  meshes[int(i)]=geom(g)
 active=set()
 for o in doc['objects']:
  mesh=meshes[o['shape']]
  m=shader(o,mesh.name.split('.')[0],len(mesh.color_attributes)>0)
  transform=R@mat(o['matrix'])
  M=array(o['transforms']).reshape(-1,16) if 'transforms' in o else None
  C=array(o['colors']).reshape(-1,3) if 'colors' in o else None
  for i in range(o['count']):
   X=transform@mat(M[i]) if M is not None else transform
   if X.to_3x3().determinant()==0:continue
   k=(o['id'],i);active.add(k)
   if k not in objects:
    a=objects[k]=obj(o['tag'] or 'stage',mesh)
    if M is None or o['tag']!='foliage':a.material_slots[0].link="OBJECT"
   else:a=objects[k]
   if a.data!=mesh:a.data=mesh
   if a.active_material!=m:a.active_material=m
   a.matrix_world=X
   a.color=(*(C[i]*o['base'] if C is not None else o['base']),1)
 expired=[objects.pop(k) for k in objects.keys()-active]
 if expired:B.data.batch_remove(expired)
 retired=[mesh for mesh in old if not mesh.users]
 if retired:B.data.batch_remove(retired)
 name=Path(f).stem
 out=Path('frames')/(name+'.png')
 out.parent.mkdir(exist_ok=True)
 s.render.filepath=str(out.resolve())
 if 'overlay' in doc:
  Path('frames',name+'.rgba').write_bytes(data[ptr+doc['overlay']:])
 print('BUILD',name,len(objects),time.time()-start,flush=True)
 B.ops.render.render(write_still=True)
 print('FRAME',name,time.time()-start,flush=True)
