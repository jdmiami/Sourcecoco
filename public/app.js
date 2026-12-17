import {wav} from './export.js'
import {zipSync} from './zip.js'
const $=id=>document.getElementById(id)
const prompts=await (await fetch('/prompts.json')).json()
const keys=['free',...Object.keys(prompts.en)]
const names={
 en:['Free recording','Neighborhood','Delivery plan','Quantity','Temperature','Delivery time','Address','Contact','Destination','Coconut meat','Order review','Payment','Confirmation','Closing'],
 es:['Grabación libre','Zona','Tipo de entrega','Cantidad','Temperatura','Horario','Dirección','Contacto','Destino','Pulpa de coco','Resumen','Pago','Confirmación','Cierre']
}
let lang=new URLSearchParams(location.search).get('lang')==='es'?'es':'en'
let pos=0,phase='idle',ctx,stream,started=0,analyser,processor,meter,db,audio,current,raf,session=0
let saved=[],temporary=false
const t=(a,b)=>lang==='es'?b:a
const message=x=>$('status').textContent=x
const time=x=>'00:'+String(Math.floor(x)).padStart(2,'0')
const title=item=>names[lang][keys.indexOf(item.key)]
const chosen=()=>saved.filter(x=>x.checked)
const latest=()=>saved.find(x=>x.lang===lang&&x.key===keys[pos])
function change(next){
 phase=next
 const active=phase==='recording',busy=!['idle','playing'].includes(phase)
 document.body.classList.toggle('recording',active)
 for(const el of document.querySelectorAll('button,select,input'))el.disabled=busy
 $('mic').disabled=busy&&!active
 $('play').disabled=busy||(!latest()&&!current)
 $('recordLabel').textContent=active?t('Stop','Parar'):t('Record','Grabar')
 $('playLabel').textContent=phase==='playing'?t('Stop','Parar'):t('Play','Escuchar')
 $('playIcon').setAttribute('d',phase==='playing'?'M6 4H10V20H6ZM14 4H18V20H14Z':'M7 4L20 12L7 20Z')
 $('importLabel').textContent=t('Import','Importar')
 for(const [btn,id] of [['play','playLabel'],['mic','recordLabel'],['import','importLabel']])$(btn).setAttribute('aria-label',$(id).textContent)
 $('mode').textContent=({idle:latest()?t('Take saved','Toma lista'):t('Ready','Listo'),recording:t('Recording','Grabando'),playing:t('Playback','Reproducción'),loading:t('Opening mic','Abriendo micrófono'),saving:t('Saving','Guardando'),uploading:t('Transferring','Enviando')})[phase]
 if(phase==='idle'){$('time').textContent=time(latest()?.seconds||0);paint(latest()?.peaks)}
 if(!busy)actions()
}
function actions(){
 let n=chosen().length
 $('upload').textContent=t('Create transfer','Crear envío')+'  ·  '+n+'  ↗'
 $('download').textContent=t('Download ','Descargar ')+(n>1?'ZIP':'WAV')
 $('upload').disabled=$('download').disabled=!n
}
function refresh(){
 document.documentElement.lang=lang
 $('studio').textContent=t('Voice studio','Estudio de voz')
 $('en').setAttribute('aria-pressed',lang==='en')
 $('es').setAttribute('aria-pressed',lang==='es')
 $('line').replaceChildren(...names[lang].map((n,i)=>new Option(n,i,false,i===pos)))
 $('line').setAttribute('aria-label',t('Choose a script','Elige una frase'))
 $('text').innerHTML=pos?prompts[lang][keys[pos]]:t('Welcome to <i>Source Coco.</i> Let us harvest for you.','Te damos la bienvenida a <i>Source Coco.</i> Cosechamos para ti.')
 $('count').textContent=pos?String(pos).padStart(2,'0')+' / 13':t('Free take','Toma libre')
 $('direction').textContent=pos?t('Read softly, as if speaking to one guest.','Lee con calma, como si hablaras con un solo invitado.'):t('Try this line or say anything in your own words.','Prueba esta frase o habla con tus propias palabras.')
 $('prev').setAttribute('aria-label',t('Previous prompt','Frase anterior'))
 $('next').setAttribute('aria-label',t('Next prompt','Frase siguiente'))
 $('title').innerHTML=t('Your <i>takes.</i>','Tus <i>tomas.</i>')
 $('instructions').textContent=t('Select your best takes. Create a transfer and paste the code into our chat for AI voice conversion. Transfers can expire early and last up to 48 hours. Keep a download.','Elige tus tomas favoritas. Crea un envío y pega el código en nuestro chat para transformar tu voz con IA. Dura hasta 48 horas y puede vencer antes. Guarda una copia.')
 $('result').textContent=t('Send this code in our chat. Anyone with access to this studio and the code can download these takes.','Envía este código en el chat. Quien tenga acceso al estudio y el código podrá descargar las tomas.')
 $('copy').textContent=t('Copy code','Copiar código')
 list()
 change('idle')
 message(temporary?t('Save a download before leaving.','Descarga una copia antes de salir.'):t('Tap the microphone · 30 seconds per take','Toca el micrófono · 30 segundos por toma'))
}
function list(){
 $('total').textContent=saved.length+' / 40'
 $('actions').hidden=!saved.length
 $('takes').replaceChildren()
 if(!saved.length){
  const p=document.createElement('p')
  p.textContent=t('Record a take to listen back, save a WAV or send it for voice conversion.','Graba una toma para escucharla, guardarla en WAV o enviarla para transformar tu voz.')
  $('takes').append(p)
 }
 for(const item of saved){
  const row=document.createElement('div')
  row.className='row'
  row.innerHTML='<label><input type="checkbox"><span><b></b><small></small></span></label><button class="listen">▷</button><button class="remove">×</button>'
  row.querySelector('b').textContent=title(item)+' · '+item.lang.toUpperCase()
  row.querySelector('small').textContent=t('Take ','Toma ')+item.no+'   ·   '+item.seconds.toFixed(1)+' s'
  const check=row.querySelector('input')
  check.checked=item.checked
  check.onchange=()=>{item.checked=check.checked;actions();$('handoff').hidden=true;persist(item)}
  const listen=row.querySelector('.listen'),remove=row.querySelector('.remove')
  listen.setAttribute('aria-label',t('Play ','Escuchar ')+title(item)+' '+item.no)
  remove.setAttribute('aria-label',t('Delete take ','Eliminar toma ')+item.no)
  listen.onclick=()=>play(item)
  remove.onclick=async()=>{
   if(!confirm(t('Delete this take from this device?','¿Eliminar esta toma de este dispositivo?')))return
   stopPlay()
   try{if(db)await write('delete',item.id)}catch{message(t('Could not delete take.','No se pudo eliminar.'));return}
   saved=saved.filter(x=>x!==item)
   $('handoff').hidden=true
   refresh()
  }
  $('takes').append(row)
 }
}
const open=()=>new Promise((resolve,reject)=>{
 const req=indexedDB.open('source-coco-voice',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('takes',{keyPath:'id'})
 req.onerror=()=>reject(req.error)
 req.onsuccess=()=>{
  db=req.result
  const read=db.transaction('takes').objectStore('takes').getAll()
  read.onerror=()=>reject(read.error)
  read.onsuccess=()=>resolve(read.result)
 }
})
function write(method,data){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('takes','readwrite')
  tx.objectStore('takes')[method](data)
  tx.oncomplete=resolve;tx.onabort=tx.onerror=reject
 })
}
async function persist(item){
 try{await write('put',item)}catch{temporary=true}
}
function paint(arr,progress=1){
 const c=$('wave'),g=c.getContext('2d'),w=c.width,h=c.height
 g.clearRect(0,0,w,h)
 g.lineWidth=5;g.lineCap='round'
 for(let j=0;j<96;j++){
  const x=(j+.5)*w/96
  const a=arr?Math.min(1,arr[j]**.64*1.32):.05+.54*(.5+.5*Math.sin(1.32*j+Math.sin(j)))*Math.sin(j*.117)**2*Math.sin(j*Math.PI/96)
  const dy=2+a*(h*.45)
  g.strokeStyle=j/96>progress?'#719083':arr?'#f4dfaa':'#b9c8a2'
  g.beginPath();g.moveTo(x,h/2-dy);g.lineTo(x,h/2+dy);g.stroke()
 }
}
function stopPlay(){
 if(!audio)return
 audio.pause();URL.revokeObjectURL(audio.src)
 audio=null;current=null;cancelAnimationFrame(raf)
 change('idle')
}
function play(item){
 if(audio){const same=current===item;stopPlay();if(same)return}
 if(!item)return
 current=item;audio=new Audio(URL.createObjectURL(item.blob))
 const player=audio
 player.onended=stopPlay
 change('playing')
 message(title(item)+' · '+item.lang.toUpperCase()+' · '+t('Take ','Toma ')+item.no)
 const update=()=>{
  if(audio!==player)return
  paint(item.peaks,player.currentTime/item.seconds)
  $('time').textContent=time(player.currentTime)
  raf=requestAnimationFrame(update)
 }
 player.play().then(update).catch(()=>{if(player===audio){stopPlay();message(t('Try playback again.','Vuelve a intentarlo.'))}})
}
function endMic(){
 cancelAnimationFrame(raf)
 stream?.getTracks().forEach(track=>track.stop());stream=null
 processor?.disconnect();processor=null
 analyser?.disconnect();analyser=null
 if(ctx)ctx.close().catch(()=>{})
 ctx=null
}
async function save(samples,rate){
 change('saving')
 try{
  if(samples.length<rate*.38)throw Error(t('Hold the recording for a little longer.','Graba un poco más.'))
  if(![44100,48000].includes(rate)){
   const out=new OfflineAudioContext(1,Math.min(1440000,Math.ceil(samples.length*48000/rate)),48000)
   const buf=out.createBuffer(1,samples.length,rate);buf.copyToChannel(samples,0)
   const source=out.createBufferSource();source.buffer=buf;source.connect(out.destination);source.start()
   samples=(await out.startRendering()).getChannelData(0);rate=48000
  }
  const peaks=new Float32Array(96)
  for(let i=0;i<samples.length;i++){const j=Math.floor(i*96/samples.length);peaks[j]=Math.max(peaks[j],Math.abs(samples[i]))}
  const peak=Math.max(...peaks)
  if(peak<.0002)throw Error(t('No sound detected. Check the microphone.','No se detectó sonido. Revisa el micrófono.'))
  const no=1+Math.max(0,...saved.map(x=>x.no)),key=keys[pos]
  const item={id:Date.now(),lang,key,no,name:lang+'-'+key+'-'+no,seconds:samples.length/rate,peaks,blob:wav(samples,rate),checked:true}
  saved.unshift(item)
  await persist(item)
  $('handoff').hidden=true
  list()
  $('takes').scrollTop=0
  message(temporary?t('Download before leaving this tab.','Descarga antes de salir.'):peak>.998?t('Very loud. Try moving the phone farther away.','Muy fuerte. Aleja un poco el teléfono.'):peak<.03?t('Quiet take. Try moving a little closer.','Volumen bajo. Acerca un poco el teléfono.'):t('Saved on this device · Tap play to listen','Guardada en este dispositivo · Toca escuchar'))
 }catch(e){message(e.message)}
 finally{change('idle')}
}
function finish(){
 if(phase!=='recording')return
 change('saving')
 processor.port.postMessage('stop')
}
function canAdd(){
 if(saved.length<40)return true
 message(t('Download and remove a take first.','Descarga y elimina una toma primero.'));return false
}
async function record(){
 if(phase==='recording')return finish()
 stopPlay()
 if(!canAdd())return
 const token=++session
 change('loading')
 message(t('Allow microphone access to begin.','Permite el uso del micrófono para empezar.'))
 try{
  ctx=new (window.AudioContext||window.webkitAudioContext)()
  const awake=ctx.resume()
  stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,autoGainControl:false,echoCancellation:false,noiseSuppression:false}})
  await awake
  if(ctx.state!=='running')await ctx.resume()
  await ctx.audioWorklet.addModule('/capture.js')
  const input=ctx.createMediaStreamSource(stream),rate=ctx.sampleRate
  processor=new AudioWorkletNode(ctx,'voice-capture',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})
  analyser=ctx.createAnalyser();analyser.fftSize=1024
  processor.port.onmessage=e=>{
   if(token!==session)return
   endMic();save(e.data,rate)
  }
  input.connect(analyser);analyser.connect(processor);processor.connect(ctx.destination)
  stream.getAudioTracks()[0].onended=finish
  started=ctx.currentTime
  change('recording')
  message(t('Tap stop when you finish.','Toca parar al terminar.'))
  const points=new Float32Array(96),buf=new Float32Array(1024)
  let last=-1
  function draw(){
   if(!ctx||phase!=='recording')return
   if(ctx.currentTime-last>=.03){
    last=ctx.currentTime
    analyser.getFloatTimeDomainData(buf)
    points.copyWithin(0,1)
    points[95]=Math.max(Math.max(...buf),-Math.min(...buf))
    paint(points)
    $('time').textContent=time(Math.min(30,last-started))
   }
   raf=requestAnimationFrame(draw)
  }
  draw()
 }catch(e){
  endMic();change('idle')
  message(e.name==='NotAllowedError'?t('Allow the mic in browser settings, or import a voice memo.','Permite el micrófono en ajustes o importa una nota de voz.'):t('Open in Safari or Chrome, or import a voice memo.','Abre en Safari o Chrome, o importa una nota de voz.'))
 }
}
$('mic').onclick=record
$('play').onclick=()=>play(current||latest())
$('import').onclick=()=>{stopPlay();if(canAdd())$('file').click()}
$('file').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 if(file.size>16000000)return message(t('Choose a clip under 16 MB.','Elige un archivo de menos de 16 MB.'))
 change('saving')
 try{
  const decode=new OfflineAudioContext(1,1,48000)
  const b=await decode.decodeAudioData(await file.arrayBuffer())
  if(b.duration>30.01)return message(t('Choose a recording up to 30 seconds long.','Elige un audio de hasta 30 segundos.'))
  const x=new Float32Array(Math.min(b.length,1440000))
  for(let i=0;i<b.numberOfChannels;i++){
   const ch=b.getChannelData(i)
   for(let j=0;j<x.length;j++)x[j]+=ch[j]/b.numberOfChannels
  }
  await save(x,48000)
 }catch{message(t('Try importing a WAV or M4A.','Intenta con un WAV o M4A.'))}
 finally{change('idle')}
}
for(const id of ['en','es'])$(id).onclick=()=>{stopPlay();lang=id;refresh()}
function go(i){stopPlay();pos=(i+keys.length)%keys.length;refresh()}
$('line').onchange=e=>go(+e.target.value)
$('prev').onclick=()=>go(pos-1)
$('next').onclick=()=>go(pos+1)
$('download').onclick=async()=>{
 const files=chosen()
 let blob=files[0].blob,name=files[0].name+'.wav'
 if(files.length>1){
  const pack={}
  for(const x of files)pack[x.name+'.wav']=new Uint8Array(await x.blob.arrayBuffer())
  blob=new Blob([zipSync(pack,{level:0})],{type:'application/zip'});name='Source-Coco-Takes.zip'
 }
 const url=URL.createObjectURL(blob),a=document.createElement('a')
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(url),60000)
}
async function post(url,body,type){
 const response=await fetch('/api/transfer'+url,{method:'POST',body,headers:{'X-Voice-Room':'1','Content-Type':type}})
 if(!response.ok)throw Error(response.status)
 return response.json()
}
$('upload').onclick=async()=>{
 stopPlay()
 const items=chosen(),clips=[];$('copy').hidden=false;$('result').textContent=t('Paste this code in our chat for voice conversion.','Pega el código en nuestro chat para transformar la voz.')
 change('uploading')
 $('handoff').hidden=true
 try{
  for(const x of items){
   $('upload').textContent=t('Sending ','Enviando ')+(clips.length+1)+' / '+items.length
   const r=await post('?name='+x.name,x.blob,'application/octet-stream')
   clips.push(r.id)
  }
  const r=await post('',JSON.stringify({clips}),'application/json')
  if(!r.code)throw Error()
  $('code').textContent='SC-'+r.code
  $('copy').textContent=t('Copy code','Copiar código')
  $('handoff').hidden=false
  $('handoff').scrollIntoView({block:'center'})
  message(t('Transfer ready.','Envío listo.'))
 }catch{
  $('handoff').hidden=false
  $('code').textContent=''
  $('copy').hidden=true
  $('result').textContent=t('Transfer failed. Download your audio and attach it in the chat.','Falló el envío. Descarga el audio y adjúntalo en el chat.')
 }finally{change('idle')}
}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('code').textContent);$('copy').textContent=t('Copied ✓','Copiado ✓')}
 catch{const range=document.createRange();range.selectNodeContents($('code'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range)}
}
try{saved=(await open()).sort((a,b)=>b.id-a.id)}catch{temporary=true}
refresh()
