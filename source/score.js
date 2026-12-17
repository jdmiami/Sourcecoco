import {packingSound} from './packing-time.js'
import cues from './score-cues.json'
import lines from './prompts.json'

export function makeScore(){
 let ctx,output,music,room,roomId,spoken,ticket=0,lastKey='',currentRoom='bay',muted=false,enabled=false
 const cache=new Map(),ready=new Map(),fx={},bus={}
 const level={music:.64,voice:1,world:.76}
 const caption=document.getElementById('subtitle')
 let saved
 try{saved=localStorage.getItem('source-language')}catch{}
 const pref=new URLSearchParams(location.search).get('lang')||saved||navigator.language
 const settings={lang:/^es(?:-|$)/i.test(pref)?'es':'en',host:'b',cc:false}
 const ramp=(node,x,t=.035)=>node?.gain.setTargetAtTime(x,ctx.currentTime,t)
 function gain(dst,value=1){
  const g=ctx.createGain();g.gain.value=value;g.connect(dst);return g
 }
 function load(id){
  if(!ctx)return
  if(!cache.has(id))cache.set(id,fetch('audio/'+id+'.m4a').then(r=>{
   if(!r.ok)throw Error(id);return r.arrayBuffer()
  }).then(x=>ctx.decodeAudioData(x)).then(b=>{ready.set(id,b);return b}).catch(()=>{
   cache.delete(id);return null
  }))
  return cache.get(id)
 }
 function play(b,dst,loop=false,offset=0,fade=0){
  if(!b||offset>=b.duration)return
  const s=ctx.createBufferSource();s.buffer=b;s.loop=loop
  const g=gain(dst,fade?0:1);s.connect(g);s.start(0,offset)
  if(fade)ramp(g,1,fade)
  return {s,g,clock:ctx.currentTime-offset}
 }
 function end(node,tail=.012){
  if(!node)return
  ramp(node.g,0,tail)
  node.s.stop(ctx.currentTime+5*tail)
 }
 function mix(){
  if(!ctx)return
  ramp(bus.music,level.music*(spoken?.active ? .27 : 1),spoken?.active ? .04 : .28)
  ramp(bus.world,level.world*(spoken?.active ? .47 : 1),.1)
  ramp(bus.voice,level.voice)
  ramp(output,muted?0:1)
 }
 function ambience(id){
  currentRoom=id
  if(!ctx||roomId===id)return
  roomId=id
  load(id).then(b=>{
   if(roomId!==id)return
   if(!b){roomId=null;return}
   end(room,.36);room=play(b,bus.world,true,0,.3)
  })
 }
 function start(){
  if(muted)return
  if(!ctx){
   const Audio=window.AudioContext||window.webkitAudioContext
   if(!Audio)return
   ctx=new Audio()
   const limit=ctx.createDynamicsCompressor()
   limit.threshold.value=-5;limit.ratio.value=9;limit.knee.value=3;limit.attack.value=.002
   limit.connect(ctx.destination)
   output=gain(limit)
   for(const k in level)bus[k]=gain(output,level[k])
  }
  ctx.resume().catch(()=>{})
  enabled=true;mix();ambience(currentRoom)
  if(!music)load('sunrise').then(b=>{if(b&&!music)music=play(b,bus.music,true,0,.14)})
  for(const id of ['flight','action','ice'])load(id)
 }
 function cancel(){
  ticket++;if(spoken)end(spoken);spoken=null;mix()
  clearTimeout(caption.timer);caption.hidden=true
  document.getElementById('audition')?.classList.remove('speaking')
 }
 function say(key,manual=false){
  if(!manual&&document.getElementById('studio')?.open)return
  cancel();lastKey=key
  if(!key)return
  const word=lines[settings.lang][key]
  if(settings.cc&&!manual){
   caption.textContent=word;caption.hidden=false
   caption.timer=setTimeout(()=>caption.hidden=true,Math.max(4300,word.length*80))
  }
  if(!enabled||muted||document.hidden||!ctx||!level.voice)return
  const job=ticket
  const id=settings.lang+'-'+settings.host+'-'+key
  const btn=document.getElementById('audition')
  load(id).then(b=>{
   if(job!==ticket||muted||document.hidden)return
   if(!b){caption.hidden=false;caption.textContent=word;return}
   spoken=play(b,bus.voice);spoken.active=true;mix()
   btn?.classList.add('speaking')
   spoken.s.onended=()=>{if(job===ticket){
    spoken=null;mix();btn?.classList.remove('speaking')
   }}
  })
 }
 function sync(name,offset,speed=1){
  let node=fx[name]
  if(node){
   const elapsed=ctx.currentTime-node.at
   node.position+=elapsed*node.rate
   node.at=ctx.currentTime
   node.rate=speed
   node.s.playbackRate.value=speed
  }
  if(node&&(offset==null||Math.abs(node.position-offset)>.145)){
   end(node);delete fx[name];node=null
  }
  if(offset==null||node||!ready.has(name))return
  node=fx[name]=play(ready.get(name),bus.world,false,offset,.009)
  if(node){
    node.s.playbackRate.value=speed
    Object.assign(node,{position:offset,rate:speed,at:ctx.currentTime})
  }
 }
 function follow(id,t,speed=1){
  if(!ctx||document.hidden)return
  const cold=document.body.dataset.temperature==='cold'
  const a=id==null?null:cues[id]+(id==='pack'?packingSound(t,cold):t)
  const fast=id==='miami-4'&&speed>1
  // The continuous road bed takes over at the matched circuit.
  sync('flight',fast?t/1.72:null)
  sync('action',fast||id==='drive'&&t>=12?null:a,speed)
  sync('ice',id==='pack'&&cold?t:null)
 }
 function mute(on){
  muted=on;if(on)cancel();else start();mix()
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(document.hidden){cancel();ctx.suspend().catch(()=>{})}
  else if(enabled)ctx.resume().catch(()=>{})
 })
 return {follow,ambience,start,cancel,say,mute,settings,level,lines,
   get muted(){return muted},get enabled(){return enabled},get key(){return lastKey},
   setLevel(k,v){level[k]=v;mix()}}
}
