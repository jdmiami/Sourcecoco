import * as T from 'three'
import {bandDepth} from './glass.js'
import {V,group,batch,ramp,sin,cos,mix,PI,random} from './scenery.js'
import {palmRow} from './grove.js'

// The jar stays in the same coordinate system through the seal and delivery.
// Each destination has its actual support surface at local y = 0.
export function buildEnding(rig,root,{box,mat,rod,tor,shadow,wood,steel},jar,lid,J,Z){
 const travel=1.82
 const landing=group(root,J+travel,0,Z-.32)
 const rooms=[0,1,2].map(()=>group(landing))
 const [home,gym,studio]=rooms
 const bronze=mat(0xb18c5e,.67,.38),porcelain=mat(0xe7dcc4,0,.48)
 const dark=mat(0x212b29,.28,.61),rubber=mat(0x242425,0,.9)
 const jade=mat(0x80ac96,0,.77),cork=mat(0xbf8958,0,.83)
 const glow=new T.MeshBasicMaterial({color:0xffefcc})
 const cold=new T.MeshBasicMaterial({color:0xeaffff})
 const shade=shadow(landing,.142,.0005)
 const shelf=mat(0xbacbc5,.32,.19)
 box(home,1.46,.014,.74,.005,shelf,0,-.007,-.16)
 box(home,1.46,.023,.015,.004,steel,0,-.014,.208)
 box(home,1.48,1,.025,.01,steel,0,.14,-.53)
 box(home,1.46,.013,.73,.005,shelf,0,.361,-.17)
 for(let j=-16;j<=16;j++)box(home,.003,.64,.007,.001,shelf,j*.039,.08,-.515)
 for(let j=0;j<5;j++)box(home,.245,.007,.012,.003,dark,0,.239+.013*j,-.495)
 for(const s of [-1,1]){
   box(home,.029,.96,.74,.01,steel,s*.426,.12,-.175)
   box(home,.017,.349,.026,.005,cold,s*.403,.172,-.185)
   rod(home,[s*.211,0,-.314],[s*.211,.204,-.314],.053,porcelain,.051)
   rod(home,[s*.211,.204,-.314],[s*.211,.242,-.314],.051,porcelain,.024)
   rod(home,[s*.211,.242,-.314],[s*.211,.269,-.314],.024,bronze)
   for(let j=0;j<3;j++)rod(home,[s*.23,j*.097,-.08],[s*.23,j*.097+.096,-.08],.055,steel)
 }
 box(home,.72,.009,.014,.003,cold,0,.34,-.425)
 const lamp=new T.PointLight(0xcafaff,.32,.87);lamp.position.set(.1,.325,-.17);home.add(lamp)
 const rng=random(372)
 for(const room of [gym,studio]){
   const wall=batch(room)
   wall.block(0xf4e3bf,0,1.1,-6,13,5,.08)
   for(let i=-22;i<23;i++){
     const h=.51+rng()**3*2.1
     wall.block([0x8da49b,0xd8ceb6,0xbdb6a3][(i+24)%3],.285*i,h/2,-5.6,.28,h,.21)
   }
   for(let j=-12;j<=12;j++){
     wall.block(0xac8958,j*.26,1,-1.45,.019,2.06,.031)
     wall.block(0xeedcc0,j*.26+.009,1,-1.428,.004,2,.01)
     if(j%3===0)wall.block(0xd0b080,j*.26,1,-1.36,.057,2,.069)
   }
   for(let j=0;j<6;j++)wall.block(0x6a583f,0,.04+.44*j,-1.45,6,.013,.02)
   wall.finish()
   palmRow(room,[[-.76,-.7,-2.42,2.28,.91,1],[.71,-.58,-2.5,2.11,1,3],[.11,-.7,-3.1,2.6,1.1,1]])
 }
 for(let j=-6;j<=6;j++)box(studio,.125,.024,2.42,.001,wood,j*.126,-.012,-.503)
 box(studio,.58,.006,1.68,.003,jade,.393,.003,-.52)
 rod(studio,[.103,.062,-.238],[.683,.062,-.238],.056,jade)
 for(const r of [.015,.023,.031,.039,.047,.054])tor(studio,r,.0013,mat(0x507565),.102,.062,-.238).rotation.y=PI/2
 for(let i=0;i<2;i++)box(studio,.185,.071,.109,.008,cork,-.202,.0355+.071*i,-.065).rotation.y=.08-.17*i
 for(let i=0;i<11;i++)box(studio,.016,1.85,.06,.002,wood,-.39-i*.024,.925,-.77)
 for(let j=-2;j<=2;j++)for(let k=-3;k<=1;k++)box(gym,.378,.033,.378,.002,rubber,.38*j,-.0165,k*.38)
 const bench=group(gym,.338,0,-.515)
 bench.rotation.y=.34
 box(bench,.32,.084,1.24,.029,dark,0,.377,0)
 box(bench,.175,.075,1.13,.008,steel,0,.299,0)
 for(const sign of [-1,1]){
   box(bench,.081,.238,.079,.009,dark,0,.152,.419*sign)
   box(bench,.371,.046,.094,.01,steel,0,.023,.419*sign)
 }
 for(let i=0;i<3;i++){
   const dumbbell=group(gym,-.225-i*.094,.069,-.073-i*.275)
   dumbbell.rotation.y=.95
   rod(dumbbell,[-.127,0,0],[.127,0,0],.015,steel)
   for(const sign of [-1,1]){
     const plate=new T.Mesh(new T.CylinderGeometry(.079,.079,.081,6),rubber)
     plate.rotation.z=PI/2;plate.position.x=sign*.114;dumbbell.add(plate)
     rod(dumbbell,[sign*.153,0,0],[sign*.156,0,0],.032,dark)
   }
 }
 for(const room of rooms)room.traverse(o=>{if(o.isMesh)o.receiveShadow=true})
 landing.visible=false
 const move=(t,clock,jarShadow,lip)=>{
   const progress=ramp(t,.55,2.81),up=ramp(t,0,.68)-ramp(t,2.52,3.49)
   const y=.133*up,side=travel*progress
   const z=Z-.32*progress
   jar.position.set(J+side,y,z)
   lid.position.set(J+side,y+lip-bandDepth,z)
   // Align the open front before bringing the shelf under the jar.
   // A lateral sweep through a refrigerator wall would cross the bottle.
   landing.position.z=Z-.32-.96*(1-ramp(t,2.38,3.26))
   landing.visible=t>.55
   rooms.forEach((room,i)=>room.visible=i===rig.destination)
   if(!t)return
   rig.roots.arrival.root.visible=progress<.76
   jarShadow.material.opacity=1-ramp(y,0,.045)
   shade.material.opacity=progress*(1-ramp(y,0,.126))
   const drift=sin(.67*clock)
   const phase=ramp(t,0,1.1)
   const aim=V(jar.position.x,y+mix(.086,.061,phase),z)
   const arm=mix(.776,.735,phase)*Math.max(1,.54/rig.cam.aspect)
   const pitch=.158-.071*phase
   const turn=.009*drift+.158*sin(PI*progress)
   rig.cam.position.copy(aim).add(V(arm*sin(turn)*cos(pitch),arm*sin(pitch),arm*cos(turn)*cos(pitch)))
   rig.cam.lookAt(aim)
   rig.distance=arm-.052
   rig.aperture=.009
 }
 move.landing=landing
 move.reset=()=>{landing.visible=false;rig.roots.arrival.root.visible=true}
 return move
}
