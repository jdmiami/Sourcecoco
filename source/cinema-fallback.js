// A decoder-only path for devices that cannot allocate a WebGL 2 context.
// Film and checkout are separate siblings in both modes. Playback never captures a form.
import {rollAt,travelDelay,endOfTable} from './physics.js'
import {sealedAt,filledAt} from './service.js'
import {shotAt} from './segments.js'
export function fallback(canvas){
 const v=document.createElement('video')
 v.playsInline=true;v.muted=true;v.disablePictureInPicture=true
 v.setAttribute('aria-hidden','true')
 v.className='cinemaBackup'
 canvas.after(v)
 document.body.classList.add('limited')
 let last='',pending=null,stamp=0,moving=false,changed=0
 // A new decoder needs time to seek before the service clock can run.
 // Once the last frame lands, let the scene clock finish any small tail.
 const delta=dt=>{
   if(!dt||!moving||v.ended||v.error)return dt
   const now=performance.now()
   if(v.readyState>=2&&!v.seeking&&pending===null){
     const elapsed=v.currentTime-stamp
     if(elapsed>0){
       stamp=v.currentTime;changed=now
       return Math.min(elapsed,.35)
     }
   }
   return now-changed<4200?0:dt
 }
 const show=(name,t,hold=false)=>{
   t=Math.max(0,t)
   canvas.dataset.clip=name
   if(name!==last||moving===hold){stamp=t;changed=performance.now()}
   moving=!hold
   if(name!==last){
     last=name;v.hidden=false;v.src='clips/'+name+'.mp4'
     pending=t;v.load()
   }
   if(v.readyState>=1&&pending!==null){
     v.currentTime=Math.min(v.duration-.05,pending);pending=null
   }
   if(hold){
     if(!v.paused)v.pause()
     if(v.readyState>=2&&!v.seeking&&Math.abs(t-v.currentTime)>.12)v.currentTime=Math.min(v.duration-.05,t)
   }else if(v.paused&&!v.ended&&v.readyState>=2)v.play().catch(()=>{})
   v.classList.toggle('holding',hold||v.ended)
 }
 v.addEventListener('loadedmetadata',()=>{if(pending!==null){v.currentTime=Math.min(v.duration-.05,pending);pending=null}})
 v.addEventListener('error',()=>{v.hidden=true;document.body.classList.add('offline')})
 const turn={busy:false,reset(){},choose(){},advance(){}}
 return {focus:0,limited:true,turn,delta,resize(){},prepare(view){this.mode=view},
  show(mode,t){
   if(mode==='bay')return show('miami-'+this.zone,t,t===0)
   if(mode==='orchard'){
    if(t<0&&!this.cutting)return show('grove',2.72+t)
    if(!t&&!this.cutting)return show('grove',2.68,true)
    if(this.cutting)return show('pick',Math.max(0,t))
    if(t<6.5+travelDelay)return show('walk',Math.max(0,t-rollAt)*6.58/3.89)
    return show('pack',t-6.5-travelDelay,t>=6.5+travelDelay+8.32)
   }
   if(mode==='drive')return show('drive',Math.min(t,11.94),t>11.95)
   if(mode==='unfold')return show('unfold',Math.min(t,11.25),t>=endOfTable)
   if(mode==='arrival')return show('arrival',t)
   if(mode==='bench'){
    if(t===filledAt)return show('strain-0',5.97,true)
    if(t===sealedAt&&this.ending>=4.17)return show(['home','gym','yoga'][this.destination],4.14,true)
    const shot=shotAt('bench',t,this.zone,this.destination,true,this.ending)
    if(shot)show(shot.shot.id,shot.local)
   }
  }}
}
