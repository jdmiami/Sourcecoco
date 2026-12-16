import assert from 'node:assert/strict'
import {advanceService,portionAt,cycle,filledAt,sealedAt,sipStart,strainStart} from './service.js'

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b)
for(let n=0;n<3;n++){
 const start=cycle*n
 near(portionAt(start).jarFill,n/3)
 near(portionAt(start).inCup,0)
 near(portionAt(start).inPitcher,0)
 near(portionAt(start+sipStart+.01).inCup,1)
 near(portionAt(start+strainStart+.01).inCup,0)
 near(portionAt(start+strainStart+.01).jarFill,n/3)
 near(portionAt(start+cycle-.01).jarFill,(n+1)/3)
 near(portionAt(start+cycle-.01).inPitcher,0)
}
for(const confirmedAt of [0,12,30,80]){
 let t=0,fill=0,phases=[]
 for(let frame=0;frame<100*120;frame++){
  const accepted=frame/120>=confirmedAt
  t=advanceService(t,1/120,accepted)
  let {phase,n,jarFill,inPitcher,inCup}=portionAt(t)
  for(const x of [jarFill,inCup,inPitcher])assert(x>=-1e-8&&x<=1.00000001)
  assert(jarFill>=fill-1e-8)
  if(jarFill>fill+1e-8)assert.equal(phase,'strain')
  fill=jarFill
  if(!accepted)assert(t<=filledAt)
  if(t>filledAt)near(fill,1)
  let id=n+':'+phase
  if(phases.at(-1)!==id)phases.push(id)
 }
 assert.deepEqual(phases.filter(p=>p!=='2:full'),[
   ...[0,1,2].flatMap(n=>['open','collect','sample','taste','strain'].map(phase=>n+':'+phase)),
   '2:seal','2:sealed'
 ])
 near(t,sealedAt)
}
console.log('PASS · three samples, three tastes, three cumulative fills and one seal')
