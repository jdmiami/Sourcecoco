import assert from 'node:assert/strict'
import {wheelPose,panGeometry} from './barrow.js'
import {walkDuration,walkingDistance,traySlots} from './physics.js'
import {farmStart} from './drive-path.js'
const pan=panGeometry()
assert.ok(pan.index.count>6000)
const edges=new Map(),p=pan.attributes.position
for(let i=0;i<pan.index.count;i+=3){
  for(let j=0;j<3;j++){
    const a=pan.index.getX(i+j),b=pan.index.getX(i+(j+1)%3)
    const edge=Math.min(a,b)+'_'+Math.max(a,b)
    edges.set(edge,(edges.get(edge)??0)+1)
  }
}
assert.ok([...edges.values()].every(k=>k===2))
for(let i=0;i<p.count;i++)assert.ok(Number.isFinite(p.getY(i)))
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7)
for(let i=-120;i<=2200;i++){
 const age=i/300,d=walkingDistance(age)
 const {pitch,y,z,axleZ,spin}=wheelPose(d,age,walkDuration)
 const height=(h,r)=>y+h*Math.cos(pitch)-r*Math.sin(pitch)
 near(height(-.270,axleZ)-.137,farmStart.ground)
 near(z-.270*Math.sin(pitch)+axleZ*Math.cos(pitch),d+axleZ)
 near((spin+pitch)*.137,d)
 for(const r of [-.096,-.197]){
   const foot=height(-.395,r)-.0108
   assert.ok(foot>=farmStart.ground)
   if(age>.5&&age<walkDuration-.6)assert.ok(foot>farmStart.ground+.025)
 }
 if(age>walkDuration||age<-.28)near(pitch,0)
}
for(const [i,[x,z]] of traySlots.entries()){
 const large=i>2
 assert.ok(Math.abs(x)<.17*(large?1.28:1))
 assert.ok(Math.abs(z)<.187*(large?1.55:1))
}
console.log('PASS · closed steel shell, all nine cushion marks and 2,321 axle, foot and rolling contact samples')
