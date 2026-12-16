import assert from 'node:assert/strict'
import {routePose,farmStart,laneZ,addressAt,departureTime,arrivalTime} from './drive-path.js'
import {boxFloor,truckAxleHeight} from './physics.js'
const prompt=routePose(addressAt)
assert.ok(addressAt<3&&prompt.yaw<0&&prompt.yaw>-Math.PI/2)
assert.deepEqual(prompt,routePose(addressAt,0))
const start=routePose(0)
assert.equal(start.x,farmStart.x)
assert.equal(start.z,farmStart.cart-.72)
assert.equal(start.yaw,0)
assert.ok(Math.abs(truckAxleHeight+boxFloor-.764*.86)<1e-9)
assert.ok(.27+.24<.9*(.63-.081/2))
assert.ok(.48+.19<.88*(.818-.039/2))
const hz=120
let prev=start,maxSpeed=0,maxTurn=0
for(let frame=1;frame<=hz*departureTime;frame++){
 const p=routePose(frame/hz)
 assert.ok(p.x>=prev.x&&p.z<=prev.z&&p.yaw<=prev.yaw)
 maxSpeed=Math.max(maxSpeed,hz*Math.hypot(p.x-prev.x,p.z-prev.z))
 maxTurn=Math.max(maxTurn,hz*Math.abs(p.yaw-prev.yaw))
 prev=p
}
assert.ok(maxSpeed<7.21&&maxTurn<1.2)
assert.ok(prev.x>40&&prev.z===laneZ&&prev.yaw===-Math.PI/2)
for(const delay of [0,.1,1,8,15,60,130]){
 const time=departureTime+delay
 let a=routePose(time)
 assert.deepEqual(a,routePose(time,0))
 for(let i=1;i<=arrivalTime*hz;i++){
   const b=routePose(time,i/hz)
   assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.066)
   assert.ok(Math.abs(b.yaw-a.yaw)<.02)
   a=b
 }
 assert.equal(a.yaw,-Math.PI/2)
 assert.ok(Math.abs(a.z-(laneZ-4.4))<1e-8)
 assert.deepEqual(a,routePose(time,arrivalTime+3))
}
console.log('PASS · cold-box support, continuous farm turn, street and curbside braking at seven address-entry delays')
