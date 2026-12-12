"""Bake in a separate Blender process after assembling Ritual.blend."""
import bpy,math,os
from mathutils import Vector
s=bpy.context.scene
s.timeline_markers.clear()
nt=bpy.data.objects['BallJar_jar_glass'].data.materials[0].node_tree
bs=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
tex=next(n for n in nt.nodes if n.type=='TEX_IMAGE' and 'emboss_nor' in n.image.name)
normal=nt.nodes.new('ShaderNodeNormalMap')
nt.links.new(tex.outputs['Color'],normal.inputs['Color'])
nt.links.new(normal.outputs['Normal'],bs.inputs['Normal'])
s.frame_end=451  # duplicate the last sample for exactly one display frame at the end
# Add UVs for the split coconut shell, omitted by the web mesh.
for obj in s.objects:
    if obj.type=="MESH" and obj.name.startswith("Split_Coconut_Half") and not obj.data.uv_layers:
        uv=obj.data.uv_layers.new(name="Shell projection")
        for loop in obj.data.loops:
            p=obj.data.vertices[loop.vertex_index].co
            uv.data[loop.index].uv=(.5+p.x*6,.5+p.y*6)
# Replace the animated NURBS with matched cross sections and one-hot morphs.
for c in list(s.objects):
    if c.type!='CURVE':continue
    samples={}
    for f in range(1,451):
        s.frame_set(f)
        if c.hide_render:continue
        pts=c.data.splines[0].points
        centers=[p.co.xyz.copy() for p in pts]
        vertices=[]
        for i,p in enumerate(pts):
            d=centers[min(i+1,10)]-centers[max(i-1,0)]
            if d.length<1e-8:d=Vector((0,0,-1))
            t=d.normalized()
            u=t.cross(Vector((0,1,0))).normalized()
            v=t.cross(u)
            for q in range(12):
                a=math.tau*q/12
                vertices.append(centers[i]+(math.cos(a)*u+math.sin(a)*v)*p.radius*c.data.bevel_depth)
        samples[f]=vertices
    faces=[]
    for i in range(10):
        for q in range(12):
            a=i*12+q;b=i*12+(q+1)%12
            faces.append((a,b,b+12,a+12))
    name=c.name
    m=bpy.data.meshes.new(name)
    start=min(samples);end=max(samples)
    m.from_pydata(samples[start],[],faces)
    m.materials.append(c.data.materials[0])
    for p in m.polygons:p.use_smooth=True
    bpy.data.objects.remove(c,do_unlink=True)
    o=bpy.data.objects.new(name,m);s.collection.objects.link(o)
    o.shape_key_add(name='Basis')
    for f,coords in samples.items():
        if f==start:continue
        k=o.shape_key_add(name=str(f),from_mix=False)
        for p,co in zip(k.data,coords):p.co=co
        for ff,val in [(f-1,0),(f,1),(f+1,0)]:
            k.value=val;k.keyframe_insert('value',frame=ff)
    for f,val in [(1,0),(start-1,0),(start,1),(end,1),(end+1,0),(450,0)]:
        o.scale=(val,)*3;o.keyframe_insert('scale',frame=f)
# glTF core has no visibility channel. Preserve evaluation and bake an epsilon scale.
hidden=[o for o in s.objects if o.animation_data and o.animation_data.action and any(fc.data_path=='hide_render' for fc in o.animation_data.action.fcurves)]
for o in hidden:
    for fc in list(o.animation_data.action.fcurves):
        if fc.data_path=='hide_viewport':o.animation_data.action.fcurves.remove(fc)
    o.hide_viewport=False
scales=[]
for f in range(1,451):
    s.frame_set(f)
    scales.append([(o,(.0000001,)*3 if o.hide_render else tuple(o.scale)) for o in hidden])
for f,values in enumerate(scales,1):
    for o,val in values:
        o.scale=val
        o.keyframe_insert('scale',frame=f)
for o in hidden:
    for fc in list(o.animation_data.action.fcurves):
        if fc.data_path=='hide_render':o.animation_data.action.fcurves.remove(fc)
    o.hide_render=False
s.frame_set(1)
bpy.ops.export_scene.gltf(filepath=os.path.abspath('Ritual.glb'),export_format='GLB',export_yup=True,
    export_tangents=True,export_cameras=True,export_lights=False,export_animations=True,export_animation_mode='SCENE',
    export_anim_scene_split_object=False,export_anim_slide_to_zero=True,export_force_sampling=True,export_frame_range=True,export_frame_step=1,export_morph=True,
    export_morph_normal=True,export_morph_animation=True,export_optimize_animation_size=True)
# The exporter uses one render aspect for all cameras. Restore the landscape FoV.
import struct,json
from pathlib import Path
path=Path('Ritual.glb')
raw=path.read_bytes();end=20+struct.unpack_from('<I',raw,12)[0]
doc=json.loads(raw[20:end])
for c in doc['cameras']:
    if c['name'].startswith('Cam_08'):
        c['perspective'].update(aspectRatio=16/9,yfov=2*math.atan((36/32)*9/32))
assert len(doc['animations'])==1
doc['animations'][0]['name']='Palm to Glass'
blob=json.dumps(doc,separators=(',',':')).encode()
blob+=b' '*(-len(blob)%4)
path.write_bytes(raw[:8]+struct.pack('<II',20+len(blob)+len(raw)-end,len(blob))+b'JSON'+blob+raw[end:])
# Repair zero tangent vectors on degenerate texture triangles.
raw=bytearray(path.read_bytes())
start=28+len(blob)
for mesh in doc['meshes']:
    for prim in mesh['primitives']:
        attrs=prim['attributes']
        if 'TANGENT' not in attrs:continue
        def offset(semantic):
            a=doc['accessors'][attrs[semantic]]
            v=doc['bufferViews'][a['bufferView']]
            return start+v.get('byteOffset',0)+a.get('byteOffset',0)
        ns=offset('NORMAL');ts=offset('TANGENT')
        for idx in range(doc['accessors'][attrs['TANGENT']]['count']):
            pos=ts+16*idx
            x,y,z=struct.unpack_from('<3f',raw,pos)
            if x*x+y*y+z*z<1e-8:
                n=Vector(struct.unpack_from('<3f',raw,ns+idx*12))
                struct.pack_into('<3f',raw,pos,*n.orthogonal().normalized())
path.write_bytes(raw)
