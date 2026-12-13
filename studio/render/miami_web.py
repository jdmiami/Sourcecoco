"""Adapt visibility for a web player and place the second scene at time zero."""
import bpy,os,math
from pathlib import Path
s=bpy.context.scene
for name in ('Diffusion card','Soft contact'):
 bpy.data.objects.remove(bpy.data.objects[name],do_unlink=True)
for o in s.objects:
 if o.type=='MESH' and (o.parent==s.camera or (o.active_material and o.active_material.name.endswith(' backdrop'))):
  t=o.active_material.node_tree
  img=next(n for n in t.nodes if n.type=='TEX_IMAGE')
  dest=next(n for n in t.nodes if n.type=='OUTPUT_MATERIAL')
  b=t.nodes.new('ShaderNodeBsdfPrincipled')
  b.inputs['Base Color'].default_value=(0,0,0,1)
  b.inputs['Roughness'].default_value=1
  b.inputs['Emission Strength'].default_value=1
  t.links.new(img.outputs[0],b.inputs['Emission Color'])
  t.links.new(b.outputs[0],dest.inputs[0])
# Same marker and scale bake used by the first film.
code=Path(__file__).with_name('web.py').read_text()
head=code.split('s.frame_end=451')[0]
head+=code[code.index("# Add UVs"):code.index("# Replace the animated")]
tail=code[code.index('# glTF core'):]
tail=tail.replace('range(1,451)','range(451,752)').replace('enumerate(scales,1)','enumerate(scales,451)').replace('s.frame_set(1)','s.frame_set(451)').replace('Ritual.glb','Miami.glb').replace('Palm to Glass','Miami')
s.frame_end=751
exec(head+tail)
