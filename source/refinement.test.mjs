import assert from 'node:assert/strict'
import * as T from 'three'
import {cupLiquid,insideCup,scatterMotion,sipStart,sampleStart,strainStart,portionAt,pitcherPose} from './service.js'
import {tasteMotion} from './tasting.js'
import {random} from './scenery.js'
import {bottom} from './physics.js'
const sample=cupLiquid(),positions=sample.geo.attributes.position
for(let i=0;i<=360;i++){
 const t=sampleStart+i/48, {inCup}=portionAt(t)
 const cup=tasteMotion(t-sipStart,1)
 sample.set(inCup,cup.roll)
 for(let k=0;k<positions.count;k++){
   const y=positions.getY(k)
   assert.ok(y>=.0032&&y<=.0641)
   assert.ok(Math.hypot(positions.getX(k),positions.getZ(k))<insideCup(y)-.00055)
 }
 const jug=pitcherPose(t-sampleStart,t-strainStart)
 if(t>=sipStart&&cup.y>0)assert.equal(jug.height,0)
 if(jug.yaw!==Math.PI)assert.ok(jug.height>.307)
}
console.log('PASS · sample wall and rim clearance throughout the cup arc, cup down before lift')
for(const cork of [true,false]){
 const rng=random(6741),p=new T.Group()
 const shape=new T.CylinderGeometry(cork?.0093:.033,cork?.0074:.025,cork?.046:.009,24)
 const item=new T.Mesh(shape)
 if(cork)item.position.y=.023
 p.add(item)
 const landings=new Set()
 for(let n=0;n<42;n++){
   const path=scatterMotion(n%3,cork,rng)
   for(let i=0;i<=120;i++){
     p.position.set(-.15,cork?.17:.15,.11)
     p.quaternion.identity()
     path(p,i/120)
     const floor=bottom(shape,p.quaternion,-item.position.y)
     assert.ok(p.position.y>=floor-1e-6)
     if(i===120)assert.ok(Math.abs(p.position.y-floor)<.00001)
   }
   landings.add(p.position.z.toFixed(6))
 }
 assert.ok(landings.size>39)
}
console.log('PASS · randomized cap and plug trajectories, ground support and settling')
