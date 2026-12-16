"""Export lens and object matrices for the cold-glass pass. Blender 4.3."""
import bpy,sys,runpy,json
from pathlib import Path
from mathutils import Matrix,Vector
root=Path(__file__).parent
clip,out=sys.argv[-2:]
sys.argv.extend([clip,'0','0','1080','1'])
moving=clip=='home'
stage=runpy.run_path(str(root/('delivery.py' if moving else 'take.py')))
s=bpy.context.scene
frames=[]
for i in range({'seal':90,'home':126,'strain-0':181}[clip]):
 stage['move' if moving else 'pour'](i)
 bpy.context.view_layer.update()
 C=s.camera
 obj=stage['jar'].matrix_world
 M=C.calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=1080,y=1920)@C.matrix_world.inverted()@obj
 frames.append([list(r) for r in M])
 if i in [0,90,125,180]:
  print('PROJECT',clip,i,tuple(round(v,5) for v in obj.translation),tuple(round(v,5) for v in stage['jar'].scale))
  print('SCREEN',[(int((1+p.x/p.w)*540),int((1-p.y/p.w)*960)) for p in (M@Vector((*p,1))for p in [(-.038,0,.07),(.038,0,.07),(0,0,0),(0,0,.15)])])
Path(out).write_text(json.dumps(frames))
