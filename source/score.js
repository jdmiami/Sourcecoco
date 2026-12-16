import cues from './cues.json'
// One independent sound stem. Neither prompts nor order data enter the export.
export function makeScore(){
 const sound=new Audio()
 sound.preload='none'
 sound.volume=.66
 let live=false,at=0
 function enable(on){
   live=on
   if(!on){sound.pause();return}
   if(!sound.src)sound.src='assets/harvest.m4a'
   sound.currentTime=at
   sound.play().catch(()=>{})
 }
 function follow(id,time,speed=1){
   if(sound.playbackRate!==speed)sound.playbackRate=speed
   if(id==null){sound.pause();return}
   at=cues[id]+time
   if(!live||document.hidden)return
   if(sound.readyState>=1&&Math.abs(sound.currentTime-at)>.32&&!sound.seeking)sound.currentTime=at
   if(sound.paused&&at<cues.home+4.18&&!sound.error)sound.play().catch(()=>{})
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)sound.pause()})
 return {enable,follow}
}
