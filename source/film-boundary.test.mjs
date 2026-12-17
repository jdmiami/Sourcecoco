import assert from 'node:assert/strict'
import {makeFilm} from './film.js'
import cues from './cues.json'
import {packingDuration} from './packing-time.js'

const old={document:globalThis.document,innerWidth:globalThis.innerWidth,innerHeight:globalThis.innerHeight}
try{
 globalThis.innerWidth=375
 globalThis.innerHeight=812
 for(const chilled of [true,false]){
  const pool=[]
  const layer={dataset:{},getContext(){},after(){},setAttribute(){}}
  const classList={remove(){},add(){},toggle(){}}
  globalThis.document={body:{classList},addEventListener(){},getElementById(){},
   createElement(tag){
    if(tag==='canvas')return layer
    const el={dataset:{},setAttribute(){},style:{},classList,
     load(){this.currentTime=0;this.paused=true;this.readyState=4;this.duration=100},
     play(){this.paused=false;return Promise.resolve()},
     pause(){this.paused=true}}
    pool.push(el)
    return el
   }
  }
  const film=makeFilm(layer)
  const visible=()=>pool.filter(v=>v.style.opacity==='1').map(v=>v.dataset.id)
  const prefix=chilled?'':'natural-'
  film.temperature(chilled)
  film.idle('barrow')
  film.pack(0)
  assert.deepEqual(visible(),[prefix+'pack'])
  assert.equal(pool[0].currentTime,cues.drive)
  film.pack(packingDuration(chilled),true)
  film.story(cues.arrival)
  film.story(cues.arrival)
  film.preloadUnpack()
  const setup=pool.find(v=>v.dataset.id===prefix+'unfold')
  setup.readyState=1
  film.setup(0)
  assert.deepEqual(visible(),['story'])
  assert.equal(pool[0].currentTime,cues.arrival)
  setup.readyState=4
  film.setup(0)
  assert.equal(pool[0].currentTime,cues['open-0'])
  assert.equal(pool[0].paused,true)
  film.warm('home')
  const idle=pool.find(v=>v.dataset.id==='idle-home')
  idle.readyState=1
  setup.ended=true;setup.paused=true;setup.currentTime=setup.duration=339/30
  for(let i=0;i<120;i++){
   film.preview(1/30,false)
   assert.deepEqual(visible(),[prefix+'unfold'])
  }
  idle.readyState=4
  film.preview(1/30,false)
  assert.deepEqual(visible(),['idle-home'])
 }
 console.log('PASS · cold and natural table holds stay isolated during a four-second decoder delay')
}finally{Object.assign(globalThis,old)}
