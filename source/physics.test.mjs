import assert from 'node:assert/strict'
import {lotsFor, cutTimes, rollAt, lastCut, gravity, padLoad, traySlots, softLanding} from './physics.js'
import {inventory,picking,schedule} from './crown.js'
assert.equal(inventory.length,41)
assert.equal(new Set(picking).size,36)
// Swept sphere check along gravity for the initial release. Previously
// harvested positions are excluded from the remaining cluster.
const standing=new Set(inventory.keys())
for(const n of picking){
 assert.ok(standing.delete(n))
 const [x,y,z,r]=inventory[n]
 for(const j of standing){
   const [a,b,c,s]=inventory[j]
   assert.ok(Math.hypot(x-a,Math.min(0,y-b),z-c)>=.0625*(r+s)-.002,'release '+n+' obstructed by '+j)
 }
}
const near=(a,b,e=1e-7)=>assert.ok(Math.abs(a-b)<e, a+' vs '+b)
for(let quantity=1;quantity<=12;quantity++){
 const lots=lotsFor(quantity)
 const ids=lots.flatMap(lot=>schedule(lot,cutTimes(lot.extra)).map(e=>e.fruit))
 assert.deepEqual(ids,picking.slice(0,quantity*3))
 assert.equal(new Set(ids).size,quantity*3)
 const events=lots.flatMap(lot=>cutTimes(lot.extra).map((cut,i,all)=>({
  number:lot.start+i+1,at:cut.time+lot.offset,follow:lot.final&&i===all.length-1})))
 assert.equal(events.length,quantity*3)
 assert.deepEqual(events.map(x=>x.number),Array.from({length:quantity*3},(_,k)=>k+1))
 assert.deepEqual(events.filter(x=>x.follow),[events.at(-1)])
 for(const lot of lots){
   const cuts=cutTimes(lot.extra)
   assert.equal(new Set(cuts.map(x=>x.id)).size,cuts.length)
   assert.ok(cuts.at(-1).id<3)
   const removed=new Set(picking.slice(0,lot.start))
   for(const {id,fruit} of schedule(lot,cuts)){
     removed.add(fruit)
     const [x,y,z,r]=inventory[fruit], [u,v]=traySlots[id]
     for(const j of inventory.keys()){
       if(removed.has(j))continue
       const [a,b,c,s]=inventory[j]
       for(let n=0;n<=100;n++){
         const f=n/100
         const dist=Math.hypot(x+(u-x)*f-a,y-(y-.07)*f*f-b,z+(v-z)*f-c)
         assert.ok(dist>=.0625*(r+s)-.002,'tray path '+fruit+' obstructed by '+j)
       }
     }
   }
   near(cuts.at(-1).time,lastCut)
   assert.ok(cuts[0].time+lot.offset>1)
   assert.ok(cuts.at(-1).time+.85<rollAt)
 }
}
for(const [,h] of inventory){
 const rest=.068
 const touch=Math.sqrt(2*(h-rest-padLoad)/gravity)
 const at=t=>softLanding(t,h,rest).y
 near(at(-.01),h)
 near(at(.3),h-.5*gravity*.3**2)
 near(at(touch),rest+padLoad)
 near((at(touch)-at(touch-.000001))/.000001,(at(touch+.000001)-at(touch))/.000001,.0005)
 near(at(touch+.6),rest)
 const values=Array.from({length:900},(_,i)=>at(touch+i/2000))
 assert.ok(Math.min(...values)<rest-.014&&Math.min(...values)>rest-.015)
 assert.ok(Math.max(...values.slice(60))<rest+.006)
}
console.log('PASS · 1–12 jars, 3 cuts per jar, final follow only, gravity, cushion response')
import {walkingDistance,walkDuration} from './physics.js'
near(walkingDistance(0),0)
near(walkingDistance(walkDuration),8.1)
let peak=0
for(let k=1;k<=1000;k++){
 const dt=walkDuration/1000
 const v=(walkingDistance(k*dt)-walkingDistance((k-1)*dt))/dt
 assert.ok(v>=0)
 peak=Math.max(peak,v)
}
assert.ok(peak<1.56)
console.log('PASS · wheelbarrow reaches '+peak.toFixed(3)+' m/s')
