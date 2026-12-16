import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {enamel} from './finishes.js'
import {V,mesh,material,group,PI,sin,cos} from './scenery.js'
import {truckAxleHeight,boxFloor} from './physics.js'

// HA9 cab-over. Coordinates are metres relative to the original load frame.
export const wheelRadius=.266
export const dims={width:1.475,rear:.865,nose:-2.53,height:1.745,wheelbase:1.9}
function lettering(parent,text,w,x,y,z,yaw=0,ink='#163c32',bg=null){
 const c=document.createElement('canvas');c.width=768;c.height=144
 const ctx=c.getContext('2d')
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,768,144)}
 ctx.font=text==='Source Coco'?'italic 135px Georgia':'bold italic 120px Arial'
 ctx.textAlign='center';ctx.fillStyle=ink;ctx.fillText(text,384,117,735)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const plate=mesh(parent,new T.PlaneGeometry(w,w*144/768),new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.56}),x,y,z)
 plate.rotation.y=yaw
}
export function acty(truck,tools){
 const {metal,wood,steel}=tools
 const shell=group(truck),frame=group(shell,0,-truckAxleHeight,0)
 const paint=enamel(0xf1eee2,.96,.268),green=enamel(0x154238,.94,.25)
 const black=material(0x171f1f,.69),glass=new T.MeshPhysicalMaterial({color:0x365357,roughness:.095,metalness:.51,clearcoat:1,clearcoatRoughness:.053,envMapIntensity:1.4}),rim=material(0xa6b2af,.35,.82)
 const red=material(0xbf2114,.31),orange=material(0xff8832,.31),lamp=material(0xffedc2,.18,.25)
 // Bake static coachwork by finish to keep all the trim to a few draw calls.
 const batches=new Map()
 function part(mat,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){
   if(g.index)g=g.toNonIndexed()
   g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)))
   g.translate(x,y,z)
   if(mat===wood){
    const {position:p,uv}=g.attributes
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/.81+.36,p.getZ(i)/1.27+p.getY(i)*.81)
   }
   if(!batches.has(mat))batches.set(mat,[])
   batches.get(mat).push(g)
 }
 function box(mat,x,y,z,w,h,d,r=0,...rot){
   part(mat,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),x,y,z,...rot)
 }
 function bar(mat,a,b,r){
   const v=V(...b).sub(V(...a)),p=V(...a).addScaledVector(v,.5)
   const g=new T.CylinderGeometry(r,r,v.length(),10)
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()))
   part(mat,g,p.x,p.y,p.z)
 }
 const deck=truckAxleHeight+boxFloor
 // Four separate edges around the deck. The two channels are milled into
 // the planks. No metal strip shares a depth plane with wood or hardware.
 box(green,0,deck-.069,-.111,1.412,.054,1.888,.008)
 box(wood,0,deck-.021,-.111,.746,.042,1.886,.004)
 for(const s of [-1,1]){
   box(wood,s*.572,deck-.021,-.111,.216,.042,1.886,.004)
   box(metal,s*.4185,deck-.022,-.111,.086,.04,1.886,.004)
   for(let j=0;j<11;j++)box(black,s*.4185,deck-.0014,-.94+j*.166,.022,.001,.068)
   box(green,s*.425,.443,-.822,.105,.211,2.975,.012)
   box(paint,s*.708,deck+.117,-.111,.05,.306,1.887,.008)
   for(const y of [deck+.003,deck+.209,deck+.269])box(paint,s*.729,y,-.111,.017,.026,1.88,.005)
   box(green,s*.708,deck+.278,-.111,.059,.022,1.895,.005)
   for(const z of [-.965,-.46,.17,.733]){
     box(rim,s*.728,.585,z,.016,.064,.082,.003)
     bar(steel,[s*.735,.614,z-.054],[s*.735,.614,z+.054],.011)
     bar(metal,[s*.733,.862,z],[s*.743,.903,z],.006)
   }
   lettering(frame,'Source Coco',.68,s*.735,.774,-.122,s*PI/2)
   bar(black,[-.625,wheelRadius,s===1?.228:-1.672],[.625,wheelRadius,s===1?.228:-1.672],.052)
   box(black,s*.61,.264,.541,.208,.308,.016,.007)
   box(steel,s*.61,.386,.564,.194,.044,.025)
 }
 box(paint,0,.775,.849,1.455,.296,.032,.008)
 box(green,0,.93,.849,1.457,.021,.033,.005)
 box(paint,0,.475,.78,1.426,.19,.107,.014)
 box(rim,0,.634,.852,1.391,.017,.02)
 for(const s of [-1,1]){
   box(black,s*.511,.471,.838,.329,.119,.019,.009)
   for(let j=-1;j<=1;j++)box([lamp,red,orange][j+1],s*(.511+.101*j),.471,.85,.093,.091,.019,.009)
   box(steel,s*.572,.88,.872,.161,.032,.019,.004)
   for(const x of [.19,.56])bar(rim,[s*x-.045,.61,.844],[s*x+.045,.61,.844],.014)
 }
 lettering(frame,'H ACTY',.325,.416,.746,.866)
 box(material(0xffc545),0,.461,.847,.31,.143,.016,.008)
 lettering(frame,'SC • 064',.261,0,.463,.857)
 // Broad front bumper, short nose, inset windshield, rear cab guard.
 box(paint,0,.97,-1.808,1.454,.325,1.411,.049)
 box(paint,0,.611,-2.268,1.463,.434,.483,.041)
 box(paint,0,.612,-1.233,1.45,.427,.24,.026)
 box(paint,0,.369,-2.28,1.474,.117,.50,.03)
 box(black,0,.542,-2.511,.709,.241,.016,.01)
 for(let i=0;i<3;i++)box(paint,0,.459+.079*i,-2.521,.722,.015,.012)
 for(const x of [-.173,0,.173])box(rim,x,.541,-2.521,.009,.23,.014)
 box(paint,0,.765,-2.502,.835,.148,.025,.019)
 box(steel,0,.816,-2.514,.107,.096,.015,.012)
 lettering(frame,'H',.372,0,.816,-2.524,PI)
 box(green,0,1.684,-1.722,1.475,.122,1.225,.058)
 box(glass,0,1.355,-2.404,1.343,.631,.029,.014,.34)
 box(paint,0,1.356,-1.14,1.416,.597,.057,.027)
 box(black,0,1.367,-1.108,1.159,.476,.026,.013)
 box(glass,0,1.367,-1.092,1.108,.433,.014,.007)
 for(const y of [1.107,1.685])bar(paint,[-.67,y,-1.06],[.67,y,-1.06],.021)
 for(const s of [-1,1]){
   // Wheel arch panels have a true cut-out, including at steering lock.
   const profile=new T.Shape()
   profile.moveTo(-.579,.385);profile.lineTo(-.579,.847);profile.lineTo(.579,.847);profile.lineTo(.579,.385)
   for(let j=0;j<=24;j++){
     const a=.319+j*(PI-.638)/24
     profile.lineTo(.371*cos(a),.264+.371*sin(a))
   }
   profile.closePath()
   part(paint,new T.ExtrudeGeometry(profile,{depth:.021,bevelEnabled:false}),s*.71-.0105,0,-1.672,0,PI/2)
   for(let j=0;j<12;j++){
     const arc=j=>[s*.721,.264+.387*sin(.319+j*(PI-.638)/12),-1.672-.387*cos(.319+j*(PI-.638)/12)]
     bar(paint,arc(j),arc(j+1),.014)
   }
   box(black,s*.547,.846,-2.504,.33,.199,.021,.01)
   box(lamp,s*.514,.848,-2.518,.242,.165,.024,.012)
   box(orange,s*.674,.848,-2.519,.061,.165,.022,.01)
   box(black,s*.693,1.38,-1.731,.031,.562,1.095,.015)
   box(glass,s*.711,1.381,-1.736,.012,.506,1.032,.006)
   // Rain rail, weatherstrips, vent glass divider and recessed door seams.
   box(rim,s*.731,1.638,-1.739,.016,.013,1.166,.004)
   box(black,s*.725,1.122,-1.733,.014,.024,1.118,.004)
   box(black,s*.721,1.377,-2.033,.012,.524,.022,.004)
   box(rim,s*.73,1.377,-2.033,.004,.517,.007,.002)
   box(black,s*.729,.946,-2.229,.004,.332,.007)
   for(let d=0;d<8;d++)box(rim,s*(.411+d*.029),.848,-2.532,.003,.134,.005)
   box(paint,s*.691,1.371,-1.181,.072,.581,.123,.023)
   box(paint,s*.683,1.35,-2.39,.083,.63,.117,.03,.34)
   box(paint,s*.67,1.379,-1.06,.041,.611,.041,.016)
   box(paint,s*.223,1.398,-1.06,.029,.563,.029,.011)
   box(black,s*.727,1.003,-1.254,.026,.141,.056,.013)
   box(black,s*.73,.998,-1.166,.007,.364,.009)
   box(green,s*.728,.915,-1.731,.008,.022,1.118)
   bar(black,[s*.707,1.114,-2.231],[s*.817,1.227,-2.227],.016)
   box(black,s*.821,1.297,-2.225,.135,.176,.079,.032)
   box(rim,s*.821,1.297,-2.181,.115,.159,.011,.005)
   bar(black,[s*.31-.238,1.098,-2.516],[s*.31+.219,1.125,-2.505],.009)
 }
 for(const [mat,parts] of batches){
   const obj=mesh(frame,mergeGeometries(parts),mat)
   obj.castShadow=obj.receiveShadow=true
   parts.forEach(g=>g.dispose())
 }
 const shade=tools.shadow(truck,1.14,-truckAxleHeight+.006)
 shade.scale.set(1.02,2.49,1);shade.position.z=-.826
 const tyres=[]
 const rubber=material(0x191d1f,.9)
 for(const s of [-1,1])for(const z of [.228,.228-dims.wheelbase]){
   const swivel=group(frame,s*.632,wheelRadius,z),hub=group(swivel)
   const contact=tools.shadow(truck,.263,-truckAxleHeight+.009)
   contact.scale.set(.49,1.32,1)
   contact.position.set(s*.632,-truckAxleHeight+.009,z)
   const axial=(r,w,x,mat,y=0,d=0)=>{
     mesh(hub,new T.CylinderGeometry(r,r,w,32),mat,x*s,y,d).rotation.z=PI/2
   }
   axial(wheelRadius,.144,0,rubber)
   for(let i=0;i<5;i++){
     const rib=mesh(hub,new T.TorusGeometry(.258,.008,6,48),rubber,(i-2)*.027,0,0)
     rib.rotation.y=PI/2
   }
   axial(.164,.019,.075,rim)
   axial(.072,.024,.092,steel)
   for(let j=0;j<10;j++)axial(.018,.006,.085,black,.121*sin(j*PI/5),.121*cos(j*PI/5))
   for(let j=0;j<4;j++)axial(.011,.014,.108,rim,.052*sin(j*PI/2),.052*cos(j*PI/2))
   tyres.push({swivel,hub,front:z<0})
 }
 return tyres
}
