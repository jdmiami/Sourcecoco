import assert from 'node:assert/strict'
import {Object3D, Vector3} from 'three'
import {swingLid} from './packing.js'
import {latchTime,packingDuration,packingSound} from './packing-time.js'
const lid=new Object3D()
for(const closing of [true,false]){
 let last=closing?Infinity:-Infinity
 for(let f=0;f<=240;f++){
  const t=f/240
  swingLid(lid,closing?t:1-t)
  assert.ok(closing?lid.rotation.z<=last:lid.rotation.z>=last)
  last=lid.rotation.z
  for(const z of [-.135,.135]){
   const pin=lid.localToWorld(new Vector3(-.257,0,z))
   assert.ok(pin.distanceTo(new Vector3(-.257,.196,z))<1e-9)
  }
  for(const x of [-.253,.253])
   assert.ok(lid.localToWorld(new Vector3(x,0,0)).y>=.196-1e-9)
 }
}
for(const cold of [true,false]){
 const close=latchTime(cold)
 assert.ok(Math.abs(packingSound(close,cold)-7.91)<1e-9)
 assert.ok(close+.20<=packingDuration(cold))
}
console.log('PASS · 482 fixed-axis lid positions, both directions, rim clearance and synchronized latch')
