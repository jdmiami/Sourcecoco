"""Common exterior and inventory for every curbside lens. Z up, in Flow units."""
import bpy, math
from mathutils import Euler
O=bpy.data.objects.get
scene=bpy.context.scene

def hide(o):
 o.animation_data_clear()
 o.hide_render=True

def finish(name,base,glow,rough,metal=0):
 m=bpy.data.materials.new(name)
 m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF').inputs
 p['Base Color'].default_value=(*base,1)
 p['Roughness'].default_value=rough
 p['Metallic'].default_value=metal
 p['Emission Color'].default_value=(*glow,1)
 p['Emission Strength'].default_value=1
 return m

def panel(name,at,dimensions,material):
 data=bpy.data.meshes.new(name)
 x,y,z=[d*.5 for d in dimensions]
 data.from_pydata([(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)],[],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
 ob=bpy.data.objects.new(name,data)
 scene.collection.objects.link(ob)
 ob.location=at
 ob.data.materials.append(material)
 ob.visible_shadow=False
 return ob

def exterior():
 # The ad's basket, bowl, shells, lantern, thatch and seascape have no
 # place in the delivery kit. Exclude descendants from reflections too.
 for group in ('Farmstand_And_SetDressing','Hero_Palm_And_Cluster','Coastal_Grove_Environment'):
  for o in O(group).children_recursive:
   if o.name.startswith('Hardwood_Plank_') and 6<=int(o.name[-2:])<=13:
    o.scale.y=.50
    o.location.y=.13
   elif o.name!='Hardwood_Tabletop_Planks':hide(o)
 # The two companions stay behind the active mark for the entire service.
 for j,(x,y,rot) in enumerate([(-.216,.131,(-.22,-.48,.56)),(-.075,.153,(.27,.17,-.76))]):
  orient=Euler(rot).to_matrix()
  height=-min((orient@v.co).z for v in O('Hero_Coconut_Body').data.vertices)
  for name,dz in [('Hero_Coconut_Body',0),('Coco_Flower_Cap_Rig_BractRosette',.1334)]:
   ob=O(name).copy()
   ob.animation_data_clear()
   ob.parent=None
   scene.collection.objects.link(ob)
   ob.name='Companion_%d_%s'%(j,name)
   ob.rotation_euler=rot
   ob.location=(x+orient[0][2]*dz,y+orient[1][2]*dz,height+orient[2][2]*dz)
   ob.hide_render=False
 # Bronze shopfront and pale paving. Fixed in world space for all four
 # cameras, also present for refraction and glossy bounces through glass.
 bronze=finish('Bronze',(.34,.18,.072),(.16,.084,.032),.37,.77)
 edge=finish('Sunward edge',(.45,.3,.12),(.85,.56,.27),.31,.85)
 stone=finish('Pavers',(.47,.39,.315),(.085,.067,.044),.69)
 panel('Pavement',(0,2,-.632),(28,14,.034),stone)
 panel('Sill',(0,2.61,-.50),(26,.17,.23),bronze)
 for j in range(-12,13):
  x=j*1.04+.45
  fac=1+.27*math.sin(3.47*j)
  m=finish('Smoke glass',(.027,.052,.047),(.027*fac,.048*fac,.043*fac),.295,.39)
  panel('Glazing',(x,2.73,3),(1.04,.048,7),m)
  for k in (-.5,-.17,.17):
   xx=x+1.04*k
   panel('Mullion',(xx,2.65,3),(.039 if k==-.5 else .017,.087,7),bronze)
   panel('Rim',(xx-.007,2.605,3),(.004,.004,7),edge)
