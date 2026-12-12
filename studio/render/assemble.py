"""Run in Blender 4.3.2 from repository root with sky.hdr available."""
from pathlib import Path
import bpy, bmesh, random, json, math, sys, os
from mathutils import Vector, Matrix, Euler
root=Path.cwd()
sys.path.insert(0,str(root/'studio/blender'))
import v4_physics
# Use the player setup through the camera stage, before it clears all animation.
code=(root/'studio/player/bake_sequence.py').read_text().split('# 5. Sample tracks')[0]
code=code.replace('/home/antigravity/jdmiami/Sourcecoco',str(root))
init,animate=code.split('log("running apply_v4_physics ...")')
exec(init)
scene.frame_end=450
scene.render.fps=30
bore.location.z=hmx.z-.0012
bore.scale.z=.64
plug=add_cylinder('Hero_Coconut_Unbored_Plug',.015,.002,hmx.z-.00065,hero,bore.data.materials[0])
hole.location.z=.0013
rng=random.Random(165)
bm=bmesh.new()
for i in range(125):
    a=rng.uniform(0,6.283); r=rng.uniform(.003,.034)
    bmesh.ops.create_icosphere(bm,subdivisions=1,radius=rng.uniform(.00024,.00083),
        matrix=Matrix.Translation((r*math.cos(a),r*math.sin(a),rng.uniform(.012,.135))))
mesh=bpy.data.meshes.new('Aeration')
bm.to_mesh(mesh);bm.free()
bubbles=bpy.data.objects.new('Jar_MicroBubbles',mesh)
fx_coll.objects.link(bubbles);bubbles.parent=jar_rig
mesh.materials.append(water_material('Air in coconut water',.03))
props_info['jar_bubbles']=bubbles
# Move the entire cluster with the anchor so the fruit remains attached.
socket=palm_info['hanging_coconuts'][0]['home_loc']
palm_info['palm_root'].location.z+=.34-socket.z
socket.z=.34
props_info['snap_frame']=16
bpy.context.view_layer.update()
exec(animate)
# Cylindrical UV projection of the repository's actual jar relief, in metres.
glass=O('BallJar_jar_glass')
uv=glass.data.uv_layers.new(name='Wide Mouth')
for loop in glass.data.loops:
    x,y,z=glass.data.vertices[loop.vertex_index].co
    a=math.atan2(x,-y)
    if abs(a)<1.4:
        u=max(.002,min(.998,.5+a/1.60))
        v=max(.002,min(.998,(z-.022)/.098))
    else:u,v=.002,.002
    uv.data[loop.index].uv=(u,v)
glass.data.materials[0]=glass.data.materials[0].copy()
nt=glass.data.materials[0].node_tree
shader=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
def relief(suffix):
    tex=nt.nodes.new('ShaderNodeTexImage')
    tex.image=bpy.data.images.load(str(root/('preview-3d/assets/ball_emboss_'+suffix+'.png')))
    tex.image.colorspace_settings.name='Non-Color'
    return tex
bump=nt.nodes.new('ShaderNodeBump')
bump.inputs['Strength'].default_value=.83
bump.inputs['Distance'].default_value=.002
nt.links.new(relief('bump').outputs['Color'],bump.inputs['Height'])
nt.links.new(bump.outputs['Normal'],shader.inputs['Normal'])
relief('nor')

assert rep['passed']
Path('checks.json').write_text(json.dumps(dict(physics=phys_meta,verification=rep),default=str,indent=2))
# Free surfaces shear at the top only. Cancel the pitcher bank in vessel space.
for obj,tracks,start in [(pitcher_liquid,v4_physics.surface[0],162),(cup_liquid,v4_physics.surface[1],260),(jar_liquid,v4_physics.surface[2],354)]:
    lo=min(v.co.z for v in obj.data.vertices);hi=max(v.co.z for v in obj.data.vertices)
    print('LIQUID',obj.name,lo,hi)
    obj.shape_key_add(name='Basis')
    keys=[]
    for axis in (0,1):
        k=obj.shape_key_add(name=('Surface X','Surface Y')[axis])
        k.slider_min=-10;k.slider_max=10
        for p in k.data:p.co.z+=10*p.co[axis]*((p.co.z-lo)/(hi-lo))**4
        keys.append(k)
    clips=[]
    if obj==pitcher_liquid:
        for idx,pt in enumerate(obj.data.vertices):
            if pt.co.z<0: continue
            k=obj.shape_key_add(name='Floor %d'%idx)
            k.data[idx].co.z+=.106
            k.slider_max=10
            clips.append((k,pt.co.copy()))
    for f in range(start,451):
        scene.frame_set(f)
        u,v=tracks[f-1]
        n=obj.parent.matrix_world.to_3x3().normalized().transposed()@Vector((0,0,1))
        slope=Vector((-n.x/n.z-math.tan(v),-n.y/n.z+math.tan(u)))
        z=obj.location.z+hi*obj.scale.z
        if obj==jar_liquid:
            z=.0125+.126*((obj.scale.z-.04)/.94)
            obj.scale.z=(z-lo)/(hi-lo)
            obj.location.z=lo*(1-obj.scale.z)
            obj.keyframe_insert('location',frame=f);obj.keyframe_insert('scale',frame=f)
        if obj==pitcher_liquid:
            z=min(z,.139-.0392*slope.length)
            z=max(.006,z)
            obj.scale.z=(z-.0055)/(hi-lo);obj.location.z=.0055-lo*obj.scale.z
            obj.keyframe_insert('location',frame=f);obj.keyframe_insert('scale',frame=f)
        for j,k in enumerate(keys):
            k.value=slope[j]*obj.scale.x/(10*obj.scale.z)
            k.keyframe_insert('value',frame=f)
        for k,pt in clips:
            h=z+pt.x*slope.x+pt.y*slope.y
            k.value=max(0,(.0056-h)/(.106*obj.scale.z))
            k.keyframe_insert('value',frame=f)
        if obj==cup_liquid:
            O('Cup_Capillary_Meniscus').rotation_euler=(u,v,0)
            O('Cup_Capillary_Meniscus').keyframe_insert('rotation_euler',frame=f)
    v4_physics._set_fcurves_linear(obj.data.shape_keys)
# Repair the web asset's albedo used as a normal, and bring back brushed highlights.
for m in bpy.data.materials:
    if not m.use_nodes:continue
    b=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not b:continue
    if 'Calyx' in m.name:b.inputs['Base Color'].default_value=(.18,.106,.028,1)
    if 'Pith' in m.name:b.inputs['Base Color'].default_value=(.92,.83,.68,1)
    if 'miami_coconut' in m.name:
        for tex in m.node_tree.nodes:
            if tex.type=='TEX_IMAGE' and 'roughness' not in tex.image.name:tex.image.colorspace_settings.name='sRGB'
        for link in list(b.inputs['Normal'].links):m.node_tree.links.remove(link)
        if 'Prunable' in m.name or 'Cluster' in m.name:
            color=b.inputs['Base Color']
            if color.links:
                gain=m.node_tree.nodes.new('ShaderNodeVectorMath');gain.operation='MULTIPLY'
                gain.inputs[1].default_value=(.81,1.08,.62)
                m.node_tree.links.new(color.links[0].from_socket,gain.inputs[0])
                m.node_tree.links.new(gain.outputs[0],color)
    if any(w in m.name for w in ('Steel','Tinplate')):
        b.inputs['Roughness'].default_value=.235
        b.inputs['Anisotropic'].default_value=.55
    if 'SodaLime' in m.name or 'Dew_Droplet' in m.name or m==WATER:
        b.inputs['Alpha'].default_value=1
v4_scene.manifest_hdri_path=lambda *a:str(root/'sky.hdr')
v4_scene.setup_golden_hour_lighting(scene,cam_coll,{})
flame=O('Lantern_Flame_Mesh')
light=bpy.data.lights.new('Wick 2200K','POINT')
light.color=(1,.29,.045);light.shadow_soft_size=.038
lamp=bpy.data.objects.new('Wick',light);cam_coll.objects.link(lamp)
lamp.location=flame.matrix_world@Vector(tuple(sum(p[j] for p in flame.bound_box)/8 for j in range(3)))
scene.frame_set(1)
for i,o in enumerate(bpy.data.objects):
    if (o.name.startswith('BG_Palm') and '_Frond_' in o.name and o.type=='EMPTY') or 'Fern_' in o.name or 'Pachira' in o.name:
        base=o.rotation_euler.copy()
        for f in range(1,451,5):
            o.rotation_euler.x=base.x+.008*math.sin(.061*f+i)+.003*math.sin(.147*f+i*.21)
            o.keyframe_insert('rotation_euler',index=0,frame=f)
sea=O('Atlantic_Ocean_3D');base_z=sea.location.z
cams=list(cam_objs.values())
for f in range(1,451):
    light.energy=1.4+.16*math.sin(.81*f)+.09*math.sin(1.92*f)
    light.keyframe_insert('energy',frame=f)
    sea.location.z=base_z+.014*math.sin(.056*f)+.005*math.sin(.093*f)
    sea.keyframe_insert('location',index=2,frame=f)
    cams[0].location=(.004*math.sin(.033*f),-1.26,.335+.003*math.sin(.047*f))
    cams[0].keyframe_insert('location',frame=f)
for f in (1,12,18):
    scene.frame_set(f)
    cams[1].rotation_euler.x+=.054 if f!=18 else .044
    cams[1].keyframe_insert('rotation_euler',index=0,frame=f)
for f in range(24,33):
    scene.frame_set(f)
    cams[1].rotation_euler.x+=.007*math.cos(2*(f-24))*math.exp(-.53*(f-24))
    cams[1].keyframe_insert('rotation_euler',index=0,frame=f)
for i,f in enumerate((1,11,45,72,142,236,302,438)):
    scene.timeline_markers.new(cams[i].name,frame=f).camera=cams[i]
scene.frame_set(1);scene.camera=cams[0]
scene.render.engine='CYCLES'
scene.cycles.samples=32
scene.cycles.use_denoising=True
scene.cycles.max_bounces=9
scene.cycles.diffuse_bounces=2
scene.cycles.glossy_bounces=4
scene.cycles.transmission_bounces=8
scene.cycles.caustics_reflective=False
scene.cycles.caustics_refractive=False
scene.cycles.sample_clamp_direct=8
scene.cycles.sample_clamp_indirect=2.5
scene.render.use_persistent_data=True
scene.render.resolution_x=1080;scene.render.resolution_y=1920
scene.render.resolution_percentage=100
scene.view_settings.look='AgX - Medium High Contrast'
scene.view_settings.exposure=-.33
exec((root/"studio/render/crown.py").read_text(), {"__name__":"__main__"})
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Ritual.blend'),compress=True)
