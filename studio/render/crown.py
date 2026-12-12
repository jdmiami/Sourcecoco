"""Open the scanned fruit and build its fibrous crown in millimetres."""
import math
import random
from math import sin,cos,pi
import bpy
import bmesh
from mathutils import Vector, geometry
import numpy as np
from mathutils.bvhtree import BVHTree

rng=random.Random(20261212)
objects=bpy.data.objects
scene=bpy.context.scene
scene.frame_set(1)
fruit=objects['Hero_Coconut_Rig']
body=objects['Hero_Coconut_Body']
shell=BVHTree.FromObject(body,bpy.context.evaluated_depsgraph_get())
steps=240
# Sample the original UV texture at the join, before cutting the mesh.
original=body.data
image=next(node.image for node in original.materials[0].node_tree.nodes if node.type=='TEX_IMAGE' and node.image.colorspace_settings.name=='sRGB')
pixels=np.empty(image.size[0]*image.size[1]*4,dtype=np.float32)
image.pixels.foreach_get(pixels)
pixels=pixels.reshape(image.size[1],image.size[0],4)
def sample_rind(a,r):
    pos,normal,idx,dist=shell.ray_cast(Vector((r*.001*cos(a),r*.001*sin(a),.18)),Vector((0,0,-1)))
    if pos is None:return (.32,.38,.08)
    face=original.polygons[idx]
    coords=[original.vertices[i].co for i in face.vertices[:3]]
    uvs=[original.uv_layers.active.data[i].uv.to_3d() for i in list(face.loop_indices)[:3]]
    uv=geometry.barycentric_transform(pos,*coords,*uvs)
    x=int(uv.x*image.size[0])%image.size[0]
    y=int(uv.y*image.size[1])%image.size[1]
    rgb=((pixels[y,x,:3]+.055)/1.055)**2.4
    return tuple(rgb*(.81,1.08,.62))


def tint(rgb,amount):
    return tuple(max(.001,min(.95,v*amount)) for v in rgb)

def mix(a,b,t):
    return tuple((1-t)*v+t*w for v,w in zip(a,b))

def surface(name,roughness,grain):
    mat=bpy.data.materials.new(name)
    mat.use_nodes=True
    tree=mat.node_tree
    bsdf=tree.nodes.get('Principled BSDF')
    bsdf.inputs['Roughness'].default_value=roughness
    bsdf.inputs['Specular IOR Level'].default_value=.21
    color=tree.nodes.new('ShaderNodeVertexColor')
    color.layer_name='Coir'
    color.location=(-460,210)
    tree.links.new(color.outputs['Color'],bsdf.inputs['Base Color'])
    coord=tree.nodes.new('ShaderNodeTexCoord')
    coord.location=(-850,-130)
    noise=tree.nodes.new('ShaderNodeTexNoise')
    noise.location=(-600,-130)
    noise.inputs['Scale'].default_value=1550
    noise.inputs['Detail'].default_value=3
    tree.links.new(coord.outputs['Object'],noise.inputs['Vector'])
    bump=tree.nodes.new('ShaderNodeBump')
    bump.location=(-230,-150)
    bump.inputs['Strength'].default_value=grain
    bump.inputs['Distance'].default_value=.00019
    tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
    tree.links.new(bump.outputs['Normal'],bsdf.inputs['Normal'])
    return mat

pith=surface('Fresh cut • husk and coir',.72,.42)
corkmat=surface('Pith • moist fibres',.55,.38)

def apply_color(mesh,colors,mat):
    mesh.materials.clear()
    mesh.materials.append(mat)
    attr=mesh.color_attributes.new(name='Coir',type='FLOAT_COLOR',domain='POINT')
    for datum,rgb in zip(attr.data,colors):
        datum.color=(*rgb,1)
    mesh.color_attributes.active_color=attr

def build(name,rows,parent,mat,seal=False):
    mesh=bpy.data.meshes.new(name)
    verts=[]; colors=[]; faces=[]
    for row in rows:
        for x,y,z,rgb in row:
            verts.append((x/1000,y/1000,z/1000))
            colors.append(rgb)
    # Inside to outside. The same winding faces into the cut on the vertical wall.
    for j in range(len(rows)-1):
        for i in range(steps):
            a=j*steps+i
            b=j*steps+(i+1)%steps
            faces.append((a,a+steps,b+steps,b))
    if seal:faces.append(tuple(range(steps)))
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    for p in mesh.polygons:p.use_smooth=True
    apply_color(mesh,colors,mat)
    obj=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    obj.parent=parent
    return obj

def point(theta,r,z,color):
    return (r*cos(theta),r*sin(theta),z,color)

def schedule(obj,opened):
    for f,hide in [(1,opened),(102,not opened)]:
        for prop in ['hide_viewport','hide_render']:
            setattr(obj,prop,hide)
            obj.keyframe_insert(prop,frame=f)
    for fc in obj.animation_data.action.fcurves:
        for key in fc.keyframe_points:key.interpolation='CONSTANT'

# Cache the boundary samples before bmesh rebuilds the vertex order.
angles=[i*2*pi/steps for i in range(steps)]
def ridge(a):
    return .49*sin(5*a+1.2)+.24*cos(11*a)+.17*sin(31*a-.8)+.10*cos(47*a)
joins=[35.8+2.2*ridge(a-.54) for a in angles]
rind=[sample_rind(a,joins[i]-.4) for i,a in enumerate(angles)]
for name in ('Hero_Coconut_Bore_Cavity','Hero_Coconut_Bore','Hero_Coconut_Unbored_Plug'):
    bpy.data.objects.remove(objects[name],do_unlink=True)
# Remove the old planar top and let the replacement overlap the existing rind.
bm=bmesh.new()
bm.from_mesh(body.data)
cut=[v for v in bm.verts if v.co.z>.115 and v.co.xy.length<.017]
bmesh.ops.delete(bm,geom=cut,context='VERTS')
for v in bm.verts:
    if v.co.z>.120:
        depth=max(0,min(1,(.028-v.co.xy.length)/.009))
        v.co.z-=.008*depth*depth
bm.to_mesh(body.data)
bm.free()
body.data.update()

def wound(a):
    return 9.3+1.07*ridge(a)+.33*sin(18*a)+1.46*max(0,sin(3*a+.45))**18

def top(a):
    return 133.05+.27*sin(5*a)+.16*sin(17*a)+.085*cos(46*a)

def skin(a,r):
    p=shell.ray_cast(Vector((.001*r*cos(a),.001*r*sin(a),.17)),Vector((0,0,-1)))[0]
    return p.z*1000 if p else 132

def torn(a):
    return 16.9+2.95*ridge(a-.4)+1.9*cos(3*a-.9)+.75*sin(24*a)+2.6*max(0,sin(4*a))**12

strands=[rng.uniform(.8,1.14) for a in angles]
cream=(.462,.315,.129)
inner=(.23,.108,.036)
russet=(.104,.037,.008)
rows=[]
for j in range(28):
    row=[]
    for i,a in enumerate(angles):
        t=j/27
        r=wound(a)+(torn(a)-wound(a))*t
        z=top(a)+1.96*t+.36*sin(pi*t)+.23*ridge(a+.05*t)
        z+=rng.uniform(-.085,.085)
        f=sin(43*a+t*1.9)*.09+sin(16*a-t*.8)*.1+strands[i]
        stain=max(0,1-t*6.5+ridge(a*2)*.95)
        edge=max(0,min(1,(t-.73+.18*ridge(a+.87))*4.2))
        color=mix(cream,inner,min(.63,stain))
        color=mix(color,russet,edge*.89)
        row.append(point(a,r,z,tint(color,f*rng.uniform(.89,1.1))))
    rows.append(row)
for j in range(1,42):
    row=[]
    t=j/41
    for i,a in enumerate(angles):
        r=torn(a)+(joins[i]-torn(a))*t
        z0=top(a)+1.96+.23*ridge(a+.05)
        z=mix([z0],[skin(a,r)+.24],min(1,t*4))[0]
        z+=.32*ridge(a-.08*t)*(1-t)-max(0,t-.95)*12
        scab=max(0,1-t*5+ridge(a*2+.7)*.8)
        color=mix((.235,.15,.026),(.33,.31,.049),min(1,t*1.43))
        color=mix(color,russet,min(1,scab))
        streak=sin(39*a+3*t)*cos(19*a-t)
        if streak>.69 and t<.54:
            color=mix(color,russet,(streak-.69)*1.35)
        if rng.random()<.012:
            color=tint(color,.32)
        color=mix(color,rind[i],max(0,min(1,(t-.45)*1.96)))
        row.append(point(a,r,z,tint(color,1+(.19*ridge(a)+rng.uniform(-.18,.18))*(1-t))))
    rows.append(row)
build('Crown • torn yellow husk',rows,fruit,pith)

wall=[]
for depth,col in [(58,(.003,.001,.0005)),(32,(.011,.004,.002)),(15,(.028,.009,.003)),
                  (7,(.063,.019,.004)),(3,(.112,.042,.01)),(1,(.135,.057,.017)),(0,(.16,.074,.021))]:
    row=[]
    for i,a in enumerate(angles):
        r=wound(a)-min(1,depth/25)*1.6
        z=top(a)+.23*ridge(a)-depth
        row.append(point(a,r,z,tint(col,strands[i]*rng.uniform(.76,1.18))))
    wall.append(row)
bore=build('Hero_Coconut_Bore',wall,fruit,pith,True)
schedule(bore,True)
intact=[]
for j in range(1,23):
    t=j/22
    row=[]
    for i,a in enumerate(angles):
        z=133.35+(top(a)+.23*ridge(a)-133.35)*t+.12*sin(21*a)*t
        color=mix((.462,.315,.129),inner,max(0,t-.84)*1.05)
        row.append(point(a,t*(wound(a)+.23),z,tint(color,rng.uniform(.87,1.06))))
    intact.append(row)
plug=build('Hero_Coconut_Unbored_Plug',intact,fruit,pith,True)
schedule(plug,False)

# Narrow lifted strips along the outer split and broken coir curling into the hole.
def fibers(inside):
    verts=[];colors=[];faces=[]
    for j in range(115 if inside else 165):
        a=rng.random()*2*pi
        radius=wound(a)+.85 if inside else torn(a)+.5
        length=rng.uniform(1.1,3.8 if inside else 5.1)
        skew=rng.uniform(-.19,.19)
        width=rng.uniform(.028,.18)
        height=rng.uniform(.19,.88)
        first=len(verts)
        col=tint(rng.choice([inner,russet,cream,(.36,.18,.043)]),rng.uniform(.6,1.05))
        for k in range(6):
            u=k/5
            th=a+skew*u
            r=radius-length*u
            z=top(a)+(.35 if inside else 2.04)+height*sin(u*pi)-u*(.72 if inside else .55)
            for side in (-1,1):
                theta=th+side*width*(1-u*.93)/r
                verts.append((r*cos(theta)/1000,r*sin(theta)/1000,z/1000))
                colors.append(col)
            if k:
                v=first+2*k
                faces.append((v-2,v-1,v+1,v))
    name='Bore • split strands' if inside else 'Crown • radial fibres'
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    apply_color(mesh,colors,pith)
    obj=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    obj.parent=fruit
    if inside:schedule(obj,True)
fibers(False)
fibers(True)
for name in ['Coconut_Conical_Cork_Body','Coco_Flower_Cap_Rig_CutUnderside','Coco_Flower_Cap_Rig_BractRosette']:
    obj=objects[name]
    mesh=obj.data
    colors=[]
    for v in mesh.vertices:
        x,y,z=v.co*1000
        a=math.atan2(y,x)
        if name.endswith('BractRosette'):
            col=mix((.059,.028,.009),(.145,.132,.023),min(1,math.hypot(x,y)/29))
            if z>10:col=(.078,.033,.008)
        else:
            col=mix((.275,.164,.071),(.41,.279,.126),min(1,max(0,(z+1)/12)))
            if 'Cork' in name and z>46:col=(.234,.133,.05)
        colors.append(tint(col,(1+.18*ridge(a))*rng.uniform(.69,1.18)))
    apply_color(mesh,colors,corkmat)
scene.frame_set(1)
