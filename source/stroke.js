import * as T from 'three'
import {V,ramp,sin} from './scenery.js'
import poses from './cut-poses.json'
export const axes=Object.fromEntries(Object.entries(poses).map(([id,[d,x,y]])=>{
 const X=V(...x).normalize(),Y=V(...y).normalize(),Z=X.clone().cross(Y).normalize()
 const rotation=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z))
 return [id,{d:V(...d).normalize(),X,Y,Z,rotation}]
}))
// Sample by fruit identity, not by cooler slot or time. Seven of the 36
// harvestable fruit release at the cap, leaving 29 protruding cut ends.
const closeCuts=new Set([1,7,13,37,16,34,23,25])
export const flushCut=n=>closeCuts.has(n)
export const stubLength=n=>flushCut(n)?.019:.0185+.011*(.5+.5*Math.cos(n*19.35+1.08))
export const neck=(size,n)=>.067*size+stubLength(n)
const rate=960, start=-.6
// Short pull, reset under resistance, then finish the kerf. At t=0 the
// cutting edge reaches the far bark. The same load drives wood and steel.
export const pressure=t=>ramp(t,-.399,-.34)*(1-.72*ramp(t,-.269,-.223)+.72*ramp(t,-.215,-.166))*(1-ramp(t,-.012,.002))
const drive=t=>pressure(t)*(1-1.72*ramp(t,-.283,-.249)+1.72*ramp(t,-.197,-.161)+.08*sin(214*t))
function mode(hz,damping,force){
 const w=2*Math.PI*hz, data=[]
 let x=0,v=0
 for(let i=0;i<=1.2*rate;i++){
  const t=start+i/rate
  v+=(w*w*(force(t)-x)-2*damping*w*v)/rate
  x+=v/rate
  data.push(x)
 }
 return t=>{
   const u=(t-start)*rate,i=Math.floor(u)
   return i<0||i+1>=data.length?0:data[i]+(data[i+1]-data[i])*(u-i)
 }
}
// First lateral bending mode under a reversing side force. Quasi-static
// deflection FL³/3EI at the working teeth, 1.5 mm spring steel sheet.
const EI=200e9*.024*.0015**3/12
export const flex=mode(16,.21,t=>1.19*.219**3/(3*EI)*drive(t))
export const stemBend=mode(9.2,.34,t=>.0023*drive(t))
export const feed=t=>.003-.0022*ramp(t,-.39,-.272)-.004*ramp(t,-.2,.04)
// Last 0.24 s of the feed hits -3 mm at release, retaining some speed.
const through=feed(0)
export const depth=t=>feed(t)-through-.003
// Space away from the heel. Cubic bending inside the loaded span, linear
// continuation past the tooth. The collar stays fixed on the wood.
export function bendShape(x){
 const u=Math.max(0,(.118-x)/.219)
 return u<1?.5*u*u*(3-u):1+1.5*(u-1)
}
export const biteX=t=>.046+.031*ramp(t,-.39,-.261)-.029*ramp(t,-.263,-.188)+.055*ramp(t,-.191,.038)
export const edgeY=x=>-.011*(x/.13)**2
export function motion(t){
 const retreat=ramp(t,.025,.427),entry=1-ramp(t,-.849,-.43)
 const away=entry+retreat
 const x=biteX(t)*(1-away)+.51*away
 const y=(depth(t)-edgeY(biteX(t)))*(1-away)+.029*away+.015*(1-ramp(t,-.49,-.397))
 return {x,y,z:-flex(t)*bendShape(-biteX(t)),bend:flex(t),away}
}
// Both the tree and the tool solve against this same moving point. The
// projected force bends the neck without stretching it along its axis.
export function socket(center,n,size,t){
 const {d,X,Y}=axes[n]
 const offset=X.clone().multiplyScalar(stemBend(t)).addScaledVector(Y,-.0015*pressure(t))
 offset.addScaledVector(d,-offset.dot(d))
 return d.clone().multiplyScalar(neck(size,n)).add(offset).setLength(neck(size,n)).add(center)
}
export function releaseRotation(center,n,size,rest){
 const axis=socket(center,n,size,0).sub(center).normalize()
 return new T.Quaternion().setFromUnitVectors(axes[n].d,axis).multiply(rest)
}
