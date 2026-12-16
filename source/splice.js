import {filledAt} from './service.js'
import {shotAt,playlist} from './segments.js'

// Only pictures of the world live here. DOM controls never enter the media surface.
// The outgoing decoder holds its last frame until the incoming one can present.
export function makeSplice(canvas){
 const pool=[0,1].map(()=>{
   const v=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='auto'
   v.setAttribute('muted','');v.setAttribute('playsinline','')
   v.disablePictureInPicture=true;v.className='sceneClip';v.setAttribute('aria-hidden','true')
   canvas.after(v)
   return v
 })
 // Portrait macro inserts spill soft colour into the desktop surround.
 // Only the decoded frame can reach this buffer. The controls are its siblings.
 const surround=document.createElement('canvas')
 surround.width=80;surround.height=96;surround.className='surround'
 surround.setAttribute('aria-hidden','true')
 canvas.after(surround)
 const back=surround.getContext('2d',{alpha:false})
 let raf=0
 function wash(){
   if(!shown||!hero(shown.dataset.clip))return
   if(innerWidth/innerHeight>.65&&shown.readyState>=2)back.drawImage(shown,0,0,80,96)
   raf=requestAnimationFrame(wash)
 }
 const hero=id=>id==='seal'||/^(strain|open|taste)-/.test(id)||['gym','yoga','home'].includes(id)
 const enabled=id=>!document.body.classList.contains("limited")&&!navigator.connection?.saveData&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&
   (hero(id)||(innerWidth/innerHeight<=.65&&innerWidth/innerHeight>=.408))
 const bad=new Set()
 let active,shown,entered=0,stamp=0,lastFrameAt=0,seek=false,waiting=false,next='',attempting=false
 function reveal(v){
   if(shown&&shown!==v){shown.style.opacity='0';shown.classList.remove('holding')}
   shown=v
   if(v){
     canvas.dataset.clip=v.dataset.clip
     v.style.opacity='1'
   }else delete canvas.dataset.clip
   document.body.classList.toggle('macro',!!v&&hero(v.dataset.clip))
   cancelAnimationFrame(raf)
   if(v&&hero(v.dataset.clip))wash()
 }
 function hide(){
   if(!active&&!shown)return
   active?.pause();active=null;waiting=false;reveal(null)
 }
 function prime(id){
   if(!id||!enabled(id)||bad.has(id))return
   let v=pool.find(p=>p.dataset.clip===id)
   if(!v){
     v=pool.find(p=>p!==active&&p!==shown)
     if(!v)return
     v.dataset.clip=id
     v.onerror=()=>{if(v.error)bad.add(id)}
     v.src='clips/'+id+'.mp4';v.load()
   }
   return v
 }
 function clip(id,local,successor=''){
   if(!enabled(id)||bad.has(id)){hide();return false}
   if(active?.dataset.clip!==id){
     active?.pause();active=null
     const v=prime(id)
     if(!v){hide();return false}
     active=v;stamp=0;entered=lastFrameAt=performance.now();waiting=true
     attempting=false;next=successor;seek=false
     const align=()=>{
       if(v!==active||!waiting||seek)return
       seek=true
       if(v.ended||Math.abs(v.currentTime-local)>.095)v.currentTime=Math.min(local,Math.max(0,v.duration-.035))
     }
     if(v.readyState>=1)align()
     else v.onloadedmetadata=align
     v.onplaying=()=>{
       if(v!==active||!waiting||v.seeking)return
       waiting=false;stamp=local;lastFrameAt=performance.now()
       reveal(v);prime(next)
     }
   }
   const v=active,now=performance.now()
   if(waiting&&v.readyState>=1&&!seek){
     seek=true
     if(v.ended||Math.abs(v.currentTime-local)>.13)v.currentTime=Math.min(local,Math.max(0,v.duration-.035))
   }
   if(!v.seeking&&v.paused&&!v.ended&&!attempting&&!document.hidden){
     attempting=true
     v.play().catch(e=>{if(e.name==='NotAllowedError')bad.add(id)}).finally(()=>{if(active===v)attempting=false})
   }
   if(waiting&&v.readyState>=2&&!v.seeking&&!v.paused){
     waiting=false;stamp=Math.min(local,v.currentTime);lastFrameAt=now
     reveal(v);prime(next)
   }
   if((waiting&&now-entered>3600)||(!waiting&&!v.ended&&now-lastFrameAt>2400)){
     bad.add(id);hide();return false
   }
   return true
 }
 function present(mode,t,state,confirmed=false,ending=0){
   const c=shotAt(mode,t,state.zone,state.destination,confirmed,ending)
   if(!c){
     // When checkout waits on the filled jar, keep the last clean
     // Cycles view under the controls. On confirmation stay in the
     // chosen room, including when the receipt is open.
     if(mode==='bench'&&shown&&shown===active&&
       ((!confirmed&&shown.dataset.clip==='strain-0'&&t>=filledAt-1e-7)||
        (confirmed&&ending>=4.2&&shown.dataset.clip===['home','gym','yoga'][state.destination]))){
       shown.classList.add('holding')
       if(!confirmed)prime('seal')
       return true
     }
     hide();return false
   }
   const route=playlist(state.zone,state.destination)
   const next=c.shot.id==='grove'?'pick':route[route.indexOf(c.shot)+1]?.id
   return clip(c.shot.id,c.local,next)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.pause()})
 function delta(dt){
   if(!active||document.hidden||!dt||active.ended||active.classList.contains('holding'))return dt
   if(waiting)return 0
   const movement=active.currentTime-stamp
   if(movement>.0001){stamp=active.currentTime;lastFrameAt=performance.now();return Math.min(1,movement)}
   return 0
 }
 return {prime,present,hide,delta,clip}
}
