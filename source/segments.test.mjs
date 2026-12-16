import assert from 'node:assert/strict'
import {segments,playlist,shotAt,fps} from './segments.js'
import {sealedAt,filledAt,sampleStart,strainStart,cycle} from './service.js'
import {lotsFor} from './physics.js'
const all=new Set()
for(let z=0;z<5;z++)for(let d=0;d<4;d++){
 const list=playlist(z,d)
 assert.equal(list.length,7)
 list.forEach(c=>all.add(c.id))
 assert.equal(list[0].choice,4)
 assert.equal(list.at(-1).choice,d)
 assert.equal(list.at(-1).mode,'finish')
 assert.equal(list.at(-2).id,'seal')
 for(let j=3;j<list.length;j++)assert.equal(list[j-1].stop,list[j].start)
 for(const c of list){
  for(let f=c.start;f<c.stop;f++){
   const result=c.mode==='finish'?shotAt('bench',sealedAt,z,d,true,(f-c.start)/fps):shotAt(c.mode,f/fps,z,d,true)
   assert.equal(result.shot.id,c.id)
   assert.equal(Math.round(result.local*fps),f-c.start)
  }
 }
 for(let n=0;n<1;n++){
  assert.equal(segments['taste-'+n].start,Math.round(fps*(n*cycle+sampleStart)))
  assert.equal(segments['strain-'+n].start,Math.round(fps*(n*cycle+strainStart)))
 }
 assert.equal(shotAt('bench',filledAt,z,d,false),null)
 assert.equal(shotAt('bench',filledAt+.05,z,d,true).shot.id,'seal')
 assert.equal(shotAt('bench',sealedAt,z,d,false),null)
 assert.equal(shotAt('bench',sealedAt,z,d,true,4.25),null)
 for(let q=1;q<=12;q++){
  const lots=lotsFor(q)
  assert.deepEqual(lots,[{start:0,extra:0,total:3,final:true,offset:0}])
  assert.equal(lots.reduce((a,b)=>a+b.extra+3,0),3)
 }
}
assert.equal(Object.keys(segments).length,all.size)
console.log('PASS · one flight, 20 routes, 12 quantities, no skipped or repeated frame indices, confirmation gate')

for(let i=1;i<40;i++){
  const offset=i*.001
  assert.equal(shotAt('bench',filledAt-offset,0,0,false).shot.id,'strain-0')
  assert.equal(shotAt('bench',sealedAt-offset,0,0,true).shot.id,'seal')
}

import {rooms,turnName} from './film.js'
const directions=new Set()
for (const [i,from] of rooms.entries())for (const [j,to] of rooms.entries()){
 if(i===j)continue
 assert.equal(turnName(i,j),'place-'+from+'-'+to)
 directions.add(turnName(i,j))
}
assert.equal(directions.size,12)
