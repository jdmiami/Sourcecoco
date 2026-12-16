"""Run after loading Flow.blend in Blender. Export its profile and embossing directly."""
from pathlib import Path
import bpy,math,json
from math import pi
wall=[(5.6,26),(7,33.8),(9,36.2),(11,37.35),(15,37.85),(113,37.85),(119,37.25),(125,35.45),(129,33.15),(134,30.2),(138,27.65),(138.5,27.56875)]
volume=sum(pi*(b-a)*(r*r+r*R+R*R)/3 for (a,r),(b,R) in zip(wall,wall[1:]))
unit=(1892705.892/volume)**(1/3)
shape=bpy.data.objects['BallJar_jar_glass'].data
profile=[[round(math.hypot(*v.co[:2])*1000,4),round(v.co.z*1000,4)]for v in list(shape.vertices)[::192]]
assert len(profile)==45
Path('source/flow.json').write_text(json.dumps({'factor':unit,'profile':profile,'wall':wall},indent=1))
im=bpy.data.images['ball_emboss_bump.png']
Path('assets/relief.png').write_bytes(im.packed_file.data)
print('scale',unit,profile)
