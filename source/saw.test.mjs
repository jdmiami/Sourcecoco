import assert from 'node:assert/strict'
import * as T from 'three'
import {V,ramp} from './scenery.js'
import {inventory,picking,schedule,pose,runs} from './crown.js'
import {lotsFor,cutTimes,traySlots,gravity} from './physics.js'
import {neck,flushCut,stubLength,socket,releaseRotation,axes,flex,depth,bendShape,biteX,edgeY} from './stroke.js'
import {sawStroke} from './pruner.js'
// Sample the actual tool transform at 240 Hz, including its transit between
// strokes. Conservative envelopes enclose the husks, leaf caps and hardware.
assert.deepEqual(runs.flat(2).sort((a,b)=>a-b),inventory.map((_,i)=>i))
assert.ok(runs.flat().every(lateral=>lateral.length>=2))
const tool=new T.Group(), v=V(), q=new T.Quaternion()
let bend=0
tool.userData.flex=value=>bend=value
const members=inventory.map(([x,y,z,s],n)=>({center:V(x,y,z),size:s,n,rest:new T.Quaternion().setFromEuler(new T.Euler(...pose(n).slice(3),'ZXY'))}))
// Regressions for the exposed stem and the calyx envelope. A new cut
// direction must keep the same compact attachment on all five bunches.
assert.equal(picking.filter(n=>!flushCut(n)).length,29)
for(const {center,size,n} of members){
 const height=neck(size,n)
 assert.ok(Math.abs(height-.067*size-stubLength(n))<1e-7)
 assert.ok(stubLength(n)>=.012&&stubLength(n)<.032)
 const unloaded=socket(center,n,size,-1)
 for(const t of [-.32,-.19,-.06,0]){
   const loaded=socket(center,n,size,t)
   assert.ok(Math.abs(loaded.distanceTo(center)-height)<1e-8)
   assert.ok(loaded.distanceTo(unloaded)<.005)
 }
}
let worst=1,detail={},peak=0,samples=0
const issues={}
const gap=(x,a,b)=>Math.max(a-x,x-b,0)
function check(point,r,n,t,id,part){
 const {x,y,z}=v.copy(point).sub(tool.position).applyQuaternion(q)
 if(Math.abs(z)>r+.046)return
 const h=Math.max(0,.8*(x-.138)-.6*(y-.002))
 let d=Math.sqrt((x-.138-.8*h)**2+(y-.002+.6*h)**2+z*z)-.021
 d=Math.min(d,Math.sqrt(gap(x,.115,.154)**2+gap(y,-.031,.028)**2+gap(z,-.018,.018)**2))
 if(x>-.26&&x<.24&&Math.abs(y)<.15){
   for(let k=0;k<=150;k++){
     const u=-.145+.002*k
     if(Math.abs(u-x)>r+.020)continue
     const lo=u<-.126?-.022:u>.118?-.032:edgeY(u)
     const hi=.032
     const dz=z-bend*bendShape(u)
     d=Math.min(d,Math.sqrt((x-u)**2+gap(y,lo,hi)**2+dz*dz)-.0016)
   }
 }
 if(d-r<0){const key=[id,n,part].join("-");if(!issues[key]||d-r<issues[key].error)issues[key]={error:d-r,t}}
 if(d-r<worst){worst=d-r;detail={n,t,id,part}}
}
for(let qty=1;qty<=12;qty++){
 const lot=lotsFor(qty).at(-1),events=schedule(lot,cutTimes(lot.extra))
 for(let k=-Math.round(lot.offset*240);k<(events.at(-1).time+.77)*240;k++){
   const t=k/240
   let i=events.findIndex(e=>t-e.time<.427)
   if(i<0)i=events.length-1
   for(let a=Math.max(i-1,0);a<=i;a++){
     const e=events[a],m=members[e.fruit]
     m.socket=socket(m.center,m.n,m.size,Math.min(0,t-e.time))
   }
   sawStroke(tool,members,events,t)
   samples++
   peak=Math.max(peak,Math.abs(bend))
   q.copy(tool.quaternion).invert()
   for(const {center,size:s,n,rest} of members){
     const rank=picking.indexOf(n)
     if(rank>=0&&rank<lot.start)continue
     const e=events[rank-lot.start]
     const dt=e?t-e.time:-2
     if(dt>.7)continue
     const p=center.clone(),cap=V()
     if(dt>=0){
       const [a,b,...angles]=traySlots[e.id],u=Math.min(1,dt/Math.sqrt(2*(center.y-.07)/gravity))
       p.x+=(a-center.x)*u;p.z+=(b-center.z)*u;p.y=Math.max(.065,p.y-.5*gravity*dt*dt)
       const rot=new T.Quaternion().setFromEuler(new T.Euler(...angles,'ZXY'))
       cap.set(0,.054*s,0).applyQuaternion(releaseRotation(center,n,s,rest).slerp(rot,ramp(dt,0,.55))).add(p)
     }else cap.copy(axes[n].d).multiplyScalar(.054*s).add(p)
     check(p,.073*s,n,t,events[i].fruit,'husk')
     if(dt<0)cap.copy(socket(center,n,s,dt)).sub(center).setLength(.054*s).add(center)
     if(n!==events[i].fruit&&dt<0&&p.distanceToSquared(tool.position)<.15){
       const end=socket(center,n,s,dt)
       for(let k=0;k<=6;k++)check(cap.clone().lerp(end,k/6),.0067,n,t,events[i].fruit,'neighbor stem')
     }
     check(cap,.026*s,n,t,events[i].fruit,'cap')
   }
 }
}
console.log(samples,'poses. Minimum clearance (mm)',1000*worst,detail,'Peak blade bend (mm)',1000*peak)
if(worst<0)console.log(issues)
assert.ok(worst>=0)
assert.ok(peak>.002&&peak<.011)
assert.ok(depth(-1e-5)>-.003&&depth(0)<=-.003)
assert.ok(Math.abs(flex(.34))<.00005)
// At contact, the bending tooth envelope must stay on the cut plane.
// Check the analytic pose, including frames between 30 fps display samples.
for(const n of picking){
 const m=members[n]
 for(const t of [-.36,-.29,-.225,-.164,-.07,0]){
   m.socket=socket(m.center,n,m.size,t)
   sawStroke(tool,members,[{fruit:n,time:0}],t)
   const u=-biteX(t)
   const hit=V(u,edgeY(u),bendShape(u)*bend).applyQuaternion(tool.quaternion).add(tool.position)
   const target=m.socket.clone().addScaledVector(axes[n].Y,depth(t))
   assert.ok(hit.distanceTo(target)<.00001,'tooth left the stem on '+n)
 }
}
assert.equal(bendShape(.138),0)
assert.ok(flex(-.28)*flex(-.193)<0)
console.log('PASS · three symbolic cuts across 12 order quantities, lateral flex, release and recovery')
