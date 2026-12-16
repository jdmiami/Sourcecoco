import assert from 'node:assert/strict'
import {createTurn} from './places.js'
const phase=[0,-2*Math.PI/3,2*Math.PI/3]
const change=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
const turn=createTurn()
for(let from=0;from<3;from++)for(let to=0;to<3;to++){
  turn.reset(from)
  turn.choose(to)
  assert.equal(turn.busy,from!==to)
  let path=0
  for(let i=0;i<480;i++){
    const before=turn.angle, height=turn.lift
    turn.advance(1/120)
    const step=Math.abs(change(before,turn.angle))
    if(step>1e-8)assert.equal(Math.max(height,turn.lift),1,'hold everything aloft throughout the turn')
    assert.ok(step<.02)
    assert.ok(turn.lift>=0&&turn.lift<=1)
    path+=step
  }
  assert.ok(Math.abs(path-Math.abs(change(phase[from],phase[to])))<1e-7)
  assert.ok(!turn.busy&&turn.lift===0&&turn.angle===phase[to])
}
turn.reset()
turn.choose(1)
turn.choose(0)
assert.ok(!turn.busy)
for(const delay of [.24,1.62,2.68]){
  turn.reset()
  turn.choose(2)
  turn.advance(delay)
  const before=[turn.lift,turn.angle]
  turn.choose(1)
  turn.advance(0)
  assert.deepEqual([turn.lift,turn.angle],before)
  turn.advance(5)
  assert.ok(!turn.busy&&turn.place===1&&turn.lift===0)
}
console.log('Handoff turns, height, path length and mid-flight changes passed')
