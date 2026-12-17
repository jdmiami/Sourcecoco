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
  // Waiting plates have their own moving lens but never advance a
  // one-way action such as cutting, packing, opening or sealing.
  const ambience=id.startsWith('idle-')?id.slice(5):''
  const drift=ambience?.5-.5*Math.cos(i/48*Math.PI):0
  if(ambience){
    const stop={city:['miami-4',0],palm:['pick',0],barrow:['walk',196],loaded:['pack',249],
      home:['unfold',338],gym:['place-home-gym',89],yoga:['place-home-yoga',89],office:['place-home-office',89]}
    ;[id,i]=stop[ambience]
  }
  function take(){
    if(ambience&&ambience!=='city'){
      const focus=r.cam.getWorldDirection(r.sun.position.clone()).multiplyScalar(r.distance).add(r.cam.position)
      r.cam.translateX(drift*r.distance*.017)
      r.cam.translateY(-drift*r.distance*.0045)
      r.cam.translateZ(-drift*r.distance*.008)
      r.cam.lookAt(focus)
      r.distance=focus.distanceTo(r.cam.position)
    }
    return globalThis.trace?negative(r):canvas.toDataURL('image/jpeg',.977).split(',')[1]
  }
  r.natural=id.startsWith('natural-')
  if(r.natural){
    for(const obj of r.carrier.cold.children)if(obj.isInstancedMesh)obj.visible=false
    r.scoop=()=>{}
    r.carrier.chill=()=>{}
    id=id.slice(8)
  }
  if(id==="approach"||id==="headland"){id="miami-4";i+=118}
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
    return take()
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
  if(ambience==='city'||ambience==='palm')r.frameClock+=drift*(ambience==='city'?1.18:1.74)
  r.show(view,Math.min(t,sealedAt),r.ending)
  return take()
 }
 return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
})()
