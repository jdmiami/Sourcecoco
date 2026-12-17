import cues from './cues.json'
export const rooms=['home','gym','yoga','office']
export const turnName=(from,to)=>'place-'+rooms[from]+'-'+rooms[to]
import {circuit,departureTime,mediaDelta} from './circuit.js'
const holdMargin=.051
const loop=id=>id==='cruise'||id.startsWith('idle-')
const windows={city:'miami-4',palm:'grove',barrow:'walk',loaded:'pack',home:'unfold'}
// The main negative ends on the sealed jar. It has no default interior.
// Two spare decoders keep the last good picture up until the next one is ready.
export function makeFilm(canvas){
 const surround=document.createElement('canvas')
 surround.width=80;surround.height=96;surround.className='surround'
 surround.setAttribute('aria-hidden','true')
 canvas.after(surround)
 const back=surround.getContext('2d',{alpha:false})
 const pool=[0,1,2].map(()=>{
   const v=document.createElement('video')
   v.muted=true;v.playsInline=true;v.preload='auto'
   v.setAttribute('muted','');v.setAttribute('playsinline','')
   v.disablePictureInPicture=true;v.className='sceneClip';v.setAttribute('aria-hidden','true')
   surround.after(v)
   return v
 })
 document.body.classList.add('macro')
 let shown,active,waiting=false,requested=0,lastWash=-1,reserved,chilled=true
 const entries=Object.entries(cues).reverse()
 function prime(id){
   let v=pool.find(p=>p.dataset.id===id)
   if(v)return v
   v=id==='story'?pool[0]:pool.slice(1).find(p=>p!==shown&&p!==active)
   if(!v)return
   v.dataset.id=id
   v.loop=loop(id)
   v.src=id==='story'?'story.mp4':'clips/'+id+'.mp4'
   v.load()
   return v
 }
 // Finish the small camera drift before cutting back to the locked lens.
 // The address circuit has its own full-speed exit. The map only moves clouds.
 let returning=null
 function returningToMark(v){
   if(!shown||shown===v||!shown.dataset.id.startsWith('idle-')||
      ['idle-city','idle-barrow'].includes(shown.dataset.id)||shown.paused||!shown.duration)return false
   const now=performance.now(),t=shown.currentTime,left=shown.duration-t
   if(t<.235||left<.235)return false
   if(!returning){
     returning={deadline:now+820}
     shown.playbackRate=Math.min(4,Math.max(1,left/.52))
   }
   return now<returning.deadline
 }
 function reveal(v){
   if(returning){
     shown.playbackRate=shown.defaultPlaybackRate
     returning=null
   }
   if(shown!==v){
     if(shown){
       shown.pause()
       shown.style.opacity='0';shown.classList.remove('holding')
     }
     shown=v;v.style.opacity='1';lastWash=-1
     document.getElementById('loading')?.remove()
   }
   if(innerWidth/innerHeight>.65&&Math.abs(lastWash-v.currentTime)>.061){
     back.drawImage(v,0,0,80,96);lastWash=v.currentTime
   }
 }
 function show(id,t,hold=false,speed=1){
   const v=prime(id)
   if(!v)return
   if(active!==v){
     // A moving background can cover the next decoder's initial seek.
     if(!active?.loop)active?.pause()
     active=v
   }
   if(v.defaultPlaybackRate!==speed){
     v.defaultPlaybackRate=speed
     v.playbackRate=speed
   }
   if(v.error){
     waiting=true
     if(!document.getElementById('filmRetry')){
       const retry=document.createElement('button')
       retry.id='filmRetry';retry.textContent='Retry film'
       retry.onclick=()=>{v.load();retry.remove()}
       document.body.append(retry)
     }
     return
   }
   waiting=true
   if(v.readyState<1||v.seeking)return
   requested=v.loop&&v===shown?v.currentTime:Math.max(0,Math.min(v.duration-.015,t))
   const gap=Math.abs(v.currentTime-requested)
   const tolerance=v.loop ? .18 : hold&&t===cues.pick-holdMargin ? .065 : (hold||v!==shown) ? .014 : .17
   if(gap>tolerance&&!(speed>1&&active===shown&&!v.paused)){
     v.pause()
     v.currentTime=requested
     return
   }
   if(v.readyState<2||returningToMark(v))return
   reveal(v)
   v.classList.toggle('holding',hold)
   const key=id==='story'?entries.find(([k,at])=>at<=requested)[0]:id
   const plate=id.startsWith('idle-')?id.slice(5):null
   canvas.dataset.clip=plate?(windows[plate]||last||'unfold'):key==='cold-service'?(requested<181/30?'strain-0':'seal'):key.replace(/^cold-/,'')
   canvas.dataset.source=id;v.dataset.clip=key
   if(hold){
     v.pause()
     waiting=false
   }else if(v.ended){
     waiting=false
   }else{
     if(v.paused&&!v.playPending){
       v.playPending=true
       v.play().catch(err=>{
         if(err.name==='NotAllowedError')document.addEventListener('click',()=>v===active&&v.play().catch(()=>{}),{once:true})
       }).finally(()=>{v.playPending=false})
     }
     waiting=v.paused||v.readyState<3
   }
 }
 function delta(dt){
   if(waiting&&!(active?.loop&&active===shown&&active.readyState>=2))return 0
   if(!active||active.paused)return dt
   return mediaDelta(active.currentTime,requested,active.loop,active.duration)
 }
 const story=(t,hold=false,speed=1)=>show('story',hold?Math.max(0,t-holdMargin):t,hold,speed)
 function idle(name){
   const id='idle-'+name
   const v=prime(id)
   if(!v)return
   show(id,v===shown?v.currentTime:0)
   // Keep the cart visible while the first packing frames buffer.
   if(name==='barrow'&&shown===v){
     prime(chilled?'pack':'natural-pack')
   }
 }
 // Enter the waterfront once. Let the decoder's presentation time, including
 // wraps, govern the departure cue so slow devices never skip the turn.
 function ride(t){
   const leg=departureTime
   if(t<leg){
     if(t>leg-4)prime('cruise')
     story(cues.drive+t)
   }else{
     show('cruise',(t-leg)%circuit)
     const main=pool[0]
     if(shown===active&&shown?.dataset.id==='cruise'&&main.readyState>=1&&!main.seeking&&Math.abs(main.currentTime-cues.arrival)>.008){
       main.currentTime=cues.arrival
     }
   }
 }
 // Use separate files with a hard end at the matched waiting frame.
 // A delayed animation tick must never expose the next shot of the master.
 function take(name,t,hold,next){
   const id=chilled?name:'natural-'+name
   show(id,hold?t-holdMargin:t,hold)
   const main=pool[0]
   // Only seek the hidden master after the replacement is actually visible.
   if(shown?.dataset.id===id&&main.paused&&main.readyState&&!main.seeking&&Math.abs(main.currentTime-next)>.02)
     main.currentTime=next
 }
 function setup(t,hold=false){
   take('unfold',t,hold,cues['open-0'])
 }
 function pack(t,hold=false){
   take('pack',t,hold,cues.drive)
 }
 function service(t,hold=false){
   if(chilled&&t>=cues['strain-0']){
     if(t>cues.seal-.9)prime(reserved)
     show('cold-service',t-cues['strain-0']-(hold?holdMargin:0),hold)
   }else {
     if(chilled&&t>=cues['taste-0'])prime('cold-service')
     story(t,hold)
   }
 }
 // Queue only the most recent tap. Each change starts at a matching endpoint.
 let current=0,goal=0,leg=null,last=null
 function reserve(index){
   reserved=(chilled?'cold-':'')+rooms[index]
   if(!chilled)prime(reserved)
 }
 function reset(){
   current=goal=0;leg=last=null
 }
 function choose(i){
   goal=i
   if(!leg&&goal!==current)leg={id:turnName(current,goal),to:goal,time:0}
 }
 function preview(dt,reduced){
   if(leg){
     leg.time=reduced?3:Math.min(3,leg.time+dt)
     show(leg.id,leg.time,leg.time>=3)
     if(!waiting&&leg.time>=3){
       last=leg.id;current=leg.to;leg=null;choose(goal)
     }
   }else if(reduced){
     if(last)show(last,3,true)
     else setup(cues['open-0']-cues.unfold,true)
   }else idle(rooms[current])
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)active?.pause()})
 prime('story')
 return {story,service,pack,setup,reserve,delta,idle,ride,warm:name=>prime('idle-'+name),
   temperature(cold){chilled=cold},
   preloadUnpack(){prime(chilled?'unfold':'natural-unfold')},
   preview,reset,choose,get turning(){return !!leg||goal!==current},get busy(){return !!leg||waiting},
   finish:t=>show(reserved,t,t>=4.18)}
}
