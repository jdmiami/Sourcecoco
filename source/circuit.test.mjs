import assert from 'node:assert/strict'
import {circuit,departureTime,nextExit,roadSound,mediaDelta} from './circuit.js'
import {routePose} from './drive-path.js'
assert.equal(departureTime,12)
assert.equal(nextExit(2.45),12)
assert.equal(nextExit(departureTime+circuit),departureTime+circuit)
for(let i=0;i<15000;i++){
 const t=departureTime+i/60
 const gate=nextExit(t)
 assert.ok(gate>=t && gate<=t+circuit+1e-8)
 const x=(gate-departureTime)/circuit
 assert.ok(Math.abs(x-Math.round(x))<1e-7)
 const a=routePose(t),b=routePose(t+circuit)
 assert.ok(Math.abs(b.x-a.x-24)<1e-8)
 assert.equal(a.yaw,b.yaw)
 assert.equal(a.z,b.z)
 assert.ok(roadSound(t)>=departureTime-circuit && roadSound(t)<=departureTime)
 const last=(t-departureTime)%circuit
 const elapsed=mediaDelta((last+.025)%circuit,last,true,circuit)
 assert.ok(Math.abs(elapsed-.025)<1e-6)
}
assert.equal(mediaDelta(.01,3.31,false,circuit),0)
console.log('PASS · 15,000 city phases, motion, decoder wraps and curb exits')
