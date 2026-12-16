import {shotAt,playlist} from './segments.js'

// Two muted decoders, never a second order clock. Present only decoded
// frames close to the live camera. 3D takes over on stall, seek or back.
export function makeSplice(canvas){
 const pool=[0,1].map(()=>{
   const v=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='auto';v.disablePictureInPicture=true
   v.className='sceneClip';v.setAttribute('aria-hidden','true')
   canvas.after(v)
   return v
 })
 const enabled=()=>innerWidth/innerHeight<=.63&&innerWidth/innerHeight>=.415&&
   !navigator.connection?.saveData&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const bad=new Set()
 let active,route=[],key='',lastSeek=-1,entered=0,shownAt=-1,stamp=0,lastFrameAt=0
 for(const v of pool)v.onerror=()=>{if(v.error&&v.dataset.clip)bad.add(v.dataset.clip)}
 function prime(id){
   // Tasting is always drawn live, including on portrait phones.
   if(!enabled()||!id||id.startsWith('taste-')||bad.has(id))return
   let v=pool.find(p=>p.dataset.clip===id)
   if(!v){
     v=pool.find(p=>p!==active)
     v.dataset.clip=id;v.src='clips/'+id+'.mp4';v.load()
   }
   return v
 }
 function hide(){
   if(!active)return
   active.pause();active.style.opacity='0';active=null
   delete canvas.dataset.clip
 }
 function present(mode,t,state,confirmed=false,ending=0){
   const choice=enabled()&&shotAt(mode,t,state.zone,state.destination,confirmed,ending)
   if(!choice){hide();return false}
   const {shot,local}=choice
   const v=prime(shot.id)
   if(!v){hide();return false}
   if(active!==v){
     hide();active=v;lastSeek=-1;entered=performance.now();shownAt=-1;stamp=0;lastFrameAt=entered
     const k=state.zone+'-'+state.destination
     if(k!==key){route=playlist(state.zone,state.destination);key=k}
     const next=route.slice(route.indexOf(shot)+1).find(c=>!c.id.startsWith('taste-'))
     if(next&&shot.id!=='grove')prime(next.id)
   }
   const now=performance.now(),gap=local-v.currentTime
   // A mid-shot resume may need a seek. Never chase network latency
   // with repeated seeks (a progressive server can rewind to frame zero).
   if(lastSeek<0&&v.readyState>=1&&!v.seeking&&Math.abs(gap)>.28&&
      v.seekable.length&&v.seekable.end(0)>=local){
     lastSeek=now;v.currentTime=local
   }
   if(v.paused&&!v.ended&&!document.hidden)v.play().catch(e=>{if(e.name==='NotAllowedError')bad.add(shot.id)})
   if(v.readyState>=2&&!v.seeking&&!v.paused&&Math.abs(gap)<.28){
     if(shownAt<0){
       shownAt=now;stamp=v.currentTime;lastFrameAt=now
       v.style.opacity='1';canvas.dataset.clip=shot.id
     }
     return true
   }
   if(now-entered<380||lastSeek>=0&&now-lastSeek<170)return true
   shownAt=-1
   v.style.opacity='0';delete canvas.dataset.clip
   return false
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.pause()})
 // Advance order time with the decoder while it presents frames. At
 // the last frame (or on a long stall) the live clock takes over again.
 function delta(dt){
   if(!active||document.hidden||!dt||active.ended)return dt
   const now=performance.now()
   if(shownAt<0)return now-entered<350?0:dt
   const movement=active.currentTime-stamp
   if(movement>.0001){stamp=active.currentTime;lastFrameAt=now;return Math.min(1,movement)}
   return now-lastFrameAt<210?0:dt
 }
 return {prime,present,hide,delta}
}
