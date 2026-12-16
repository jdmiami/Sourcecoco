import {negative} from './negative.js'
import {Rig} from './motion.js'
import {segments,fps} from './segments.js'
import {lotsFor,rollAt,travelDelay,walkDuration} from './physics.js'
import {sealedAt} from './service.js'
import {random} from './scenery.js'
Math.random=random(67918)
window.spec=segments
window.ready=(async()=>{
 const canvas=document.querySelector('canvas'),r=await Rig.load(canvas,document.body)
 if(globalThis.trace)r.expose=()=>{}
 r.lot=lotsFor()[0]
 const gl=r.r.getContext()
 r.sun.shadow.mapSize.set(2048,2048)
 r.r.shadowMap.enabled=true
 r.r.setPixelRatio(1);r.r.setSize(1080,1920,false);r.cam.aspect=9/16
 window.frame=(id,i)=>{
  if(id.startsWith('natural-')){
    for(const obj of r.carrier.cold.children)if(obj.isInstancedMesh)obj.visible=false
    r.scoop=()=>{}
    r.carrier.chill=()=>{}
    id=id.slice(8)
  }
  if(id==="approach"){id="miami-4";i+=118}
  if(id==='cruise'){id='drive';i+=360}
  const c=segments[id],q=i/fps
  if(id.startsWith('place-')){
    r.zone=4;r.focus=1;r.approachAt=12
    if(r.mode!=='unfold')r.prepare('unfold')
    const [,from,to]=id.split('-')
    r.turn.reset(from==='home'?0:from==='gym'?1:2)
    r.turn.choose(to==='yoga'||from==='gym'?2:1)
    r.turn.advance(q)
    r.frameClock=5+338/fps+q
    r.show('unfold',338/fps+q)
    return globalThis.trace?negative(r):canvas.toDataURL('image/jpeg',.977).split(',')[1]
  }
  r.approach=id==='miami-4'&&i>=118?q:null
  const view=r.approach!==null?'orchard':c?(c.mode==='finish'?'bench':c.mode):['pick','walk','pack'].includes(id)?'orchard':id
  const t=r.approach!==null?-2.74:c?(c.start+i)/fps:id==='walk'?rollAt+q*(6.5-2.61)/walkDuration:id==='pack'?6.5+travelDelay+q:q
  r.zone=view==='bay'?c.choice:4
  r.focus=1;r.cutting=id==='pick';r.approachAt=12
  r.destination=0
  if(r.mode!==view)r.prepare(view)
  if(r.approach!==null){r.cam.far=1900;r.cam.near=4;r.cam.updateProjectionMatrix();r.weather.sky.scale.setScalar(1580)}
  r.destination=c?.mode==='finish'?c.choice:0
  r.ending=Math.max(0,t-sealedAt)
  r.frameClock=r.approach!==null?q+5:t+5
  r.show(view,Math.min(t,sealedAt),r.ending)
  return globalThis.trace?negative(r):canvas.toDataURL('image/jpeg',.977).split(',')[1]
 }
 return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
})()
