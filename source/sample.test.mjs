import assert from 'node:assert/strict'
import {tasteMotion} from './tasting.js'
import {portionAt,cycle,sipStart,strainStart} from './service.js'
for(let n=0;n<3;n++){
 const rest={x:0,y:0,z:0,roll:0,twist:0}
 assert.deepEqual(tasteMotion(0,n),rest)
 assert.deepEqual(tasteMotion(strainStart-sipStart,n),rest)
 for(let i=0;i<=460;i++){
  const t=i/100
  const {inCup}=portionAt(cycle*n+sipStart+t)
  const p=tasteMotion(t,n)
  assert.ok(p.y>=0)
  if(inCup>0&&inCup<1){
   for(const aspect of [.415,.46,.5625,1,1.78]){
    const dy=p.y-.028-.057,dist=.48*Math.max(1,.54/aspect)
    assert.ok(dy*.99-.004>(dist+.13*dy+.03)*Math.tan(Math.PI/10))
   }
  }
 }
}
console.log('PASS · three cup lifts, offscreen tasting, empty return before each strain')
