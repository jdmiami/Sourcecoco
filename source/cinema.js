import {Rig} from './motion.js'
import {segments,fps} from './segments.js'
import {lotsFor,rollAt,travelDelay,walkDuration} from './physics.js'
import {sealedAt} from './service.js'
import {random} from './scenery.js'
Math.random=random(67918)
window.spec=segments
window.ready=(async()=>{
 const canvas=document.querySelector('canvas'),r=await Rig.load(canvas,document.body)
 r.lot=lotsFor(1)[0]
 const gl=r.r.getContext()
 r.sun.shadow.mapSize.set(2048,2048)
 r.r.shadowMap.enabled=true
 r.r.setPixelRatio(1);r.r.setSize(1080,1920,false);r.cam.aspect=9/16
 window.frame=(id,i)=>{
  const c=segments[id],q=i/fps
  const view=c?(c.mode==='finish'?'bench':c.mode):['pick','walk','pack'].includes(id)?'orchard':id
  const t=c?(c.start+i)/fps:id==='walk'?rollAt+q*(6.5-2.61)/walkDuration:id==='pack'?6.5+travelDelay+q:q
  r.zone=view==='bay'?c.choice:4
  r.focus=1;r.cutting=id==='pick';r.approachAt=12
  r.destination=0
  if(r.mode!==view)r.prepare(view)
  r.destination=c?.mode==='finish'?c.choice:0
  r.ending=Math.max(0,t-sealedAt)
  r.frameClock=t+5
  r.show(view,Math.min(t,sealedAt),r.ending)
  return canvas.toDataURL('image/jpeg',.977).split(',')[1]
 }
 return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
})()
