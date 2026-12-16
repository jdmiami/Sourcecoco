import * as T from 'three'
import {brushed,satin} from './finishes.js'
import {V,ramp} from './scenery.js'

const {cos,sin,PI}=Math
const axleY=-.270,axleZ=.242,radius=.137
// A single pressed basin with an outward flare and a rolled hem. Each
// contour has a different corner radius, the front extends over the tyre.
function contour(x,y,z,offset,power,N=112){
 const pow=x=>Math.sign(x)*Math.abs(x)**power
 return Array.from({length:N},(_,i)=>{
  const a=2*PI*i/N
  return V(x*pow(cos(a))*(1-.054*sin(a)),y,z*pow(sin(a))+offset)
 })
}
export function panGeometry(){
 const profile=[
  [.156,-.069,.185,0,.36],[.171,-.069,.197,0,.36],
  [.18,-.065,.205,.002,.36],[.184,-.056,.210,.004,.36],
  [.204,.013,.253,.022,.4],[.222,.069,.289,.041,.45],
  [.228,.076,.295,.042,.45],[.231,.077,.299,.042,.45],
  [.231,.081,.299,.042,.45],[.223,.081,.29,.042,.45],
  [.218,.076,.285,.040,.45],[.2,.016,.249,.022,.4],
  [.179,-.052,.205,.003,.36],[.175,-.060,.201,.001,.36],
  [.168,-.064,.193,0,.36],[.154,-.064,.185,0,.36]]
 const p=[],tri=[],rgb=[],N=112
 profile.forEach(([x,y,z,o,k],j)=>{
   const curve=contour(x,y,z,o,k,N)
   curve.forEach((v,i)=>{
    p.push(v.x,v.y,v.z)
    const d=.97+.029*sin(i*3.25+j*.04)
    const b=j>10?.31+.65*ramp(y,-.055,.063):.9
    rgb.push(d*b,d*b,d*b)
    const a=j*N+i,c=j*N+(i+1)%N
    if(j)tri.push(a-N,a,c,c,c-N,a-N)
    if(i>0&&i<N-1){
      if(!j)tri.push(0,a,c)
      if(j===profile.length-1)tri.push(j*N,c,a)
    }
   })
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(tri);g.computeVertexNormals()
 return g
}
export function barrow(tray,{add,box,tor,rod,mat,wood,steel,group}){
 const pan=group(tray)
 const pewter=mat(0x939d97,.78,.4);pewter.vertexColors=true;satin(pewter)
 const chassis=mat(0x243a32,.61,.39)
 const alloy=mat(0xbbc3bc,.86,.31);brushed(alloy)
 const rubber=mat(0x211f19,.01,.86)
 const pipe=(points,r,m,closed=false,root=tray)=>add(root,new T.TubeGeometry(new T.CatmullRomCurve3(points,closed),closed?144:36,r,10,closed),m)
 add(pan,panGeometry(),pewter).name='pressed basin'
 pipe(contour(.226,.079,.294,.042,.45),.0055,alloy,true,pan)
 pipe(contour(.205,.018,.257,.024,.40),.0026,alloy,true,pan)
 const tyre=tor(tray,.103,.034,rubber,0,axleY,axleZ)
 tyre.rotation.y=PI/2
 for(const side of [-1,1]){
  tor(tyre,.091,.008,chassis,0,0,.018*side)
  tor(tyre,.071,.005,alloy,0,0,.012*side)
  tor(tyre,.105,.0012,rubber,0,0,.0335*side)
 }
 for(let i=0;i<10;i++){
   const u=i*.2*PI
   rod(tyre,[0,0,0],[.088*cos(u),.088*sin(u),0],.0042,chassis)
 }
 rod(tray,[-.085,axleY,axleZ],[.085,axleY,axleZ],.015,steel)
 for(const side of [-1,1]){
   const a=(x,y,z)=>V(side*x,y,z)
   // The handles rise behind the bin. The front fork, tread and feet
   // stay fixed to the chassis through the entire lift and walk.
   pipe([a(.053,axleY,axleZ),a(.067,-.155,.18),a(.083,-.093,.115),a(.115,-.091,-.176),a(.133,-.082,-.228),a(.181,.041,-.542),a(.203,.085,-.698)],.014,chassis)
   const start=a(.181,.041,-.542),dir=a(.022,.044,-.156)
   const grip=d=>start.clone().addScaledVector(dir,d).toArray()
   rod(tray,grip(0),grip(1.08),.017,wood,.019)
   rod(tray,grip(-.048),grip(.045),.018,alloy)
   rod(tray,grip(1.01),grip(1.065),.0197,alloy)
   pipe([a(.094,-.092,.038),a(.138,-.36,-.072),a(.146,-.395,-.096),a(.164,-.395,-.197),a(.162,-.353,-.23),a(.156,-.30,-.238),a(.133,-.082,-.228)],.0108,chassis)
   box(tray,.034,.013,.358,.004,wood,side*.099,-.074,0)
   for(const z of [-.142,.012]){
     const x=.204*(1-.054*(z-.022)/.253)*(1-Math.abs((z-.022)/.253)**5)**.2
     rod(pan,[side*(x-.005),.013,z],[side*(x+.005),.013,z],.0068,alloy)
   }
   rod(tray,a(.056,axleY,axleZ).toArray(),a(.078,axleY,axleZ).toArray(),.021,chassis)
 }
 rod(tray,[-.156,-.30,-.238],[.156,-.30,-.238],.008,chassis)
 return {trough:pan,tyre}
}
export function wheelPose(travel,elapsed,duration){
 const lift=ramp(elapsed,-.27,.42)*(1-ramp(elapsed,duration-.54,duration))
 const pitch=lift*(.092+.005*sin(16*travel)+.0024*sin(37*travel))
 const y=axleY*(1-cos(pitch))+axleZ*sin(pitch)
 const z=travel+axleZ*(1-cos(pitch))-axleY*sin(pitch)
 return {y,z,pitch,axleZ,spin:travel/radius-pitch}
}
