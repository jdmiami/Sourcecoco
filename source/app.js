import {makeScore} from './score.js'
import {nextExit,departureTime} from './circuit.js'
import {makeFilm,rooms} from './film.js'
import cues from './cues.json'
import {advanceService,portionAt,sampleStart,sealedAt} from './timing.js'
const score=makeScore()
const addressAt=2.45,arrivalTime=6.2,endOfTable=cues['open-0']-cues.unfold
import {floatUI,label} from './float.js'
const $=id=>document.getElementById(id)
const ask=$('ask'),overlay=$('overlay'),game=$('game'),canvas=$('models')
floatUI(overlay,game)
const film=makeFilm(canvas)
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const zones=['Morningside','Edgewater','Wynwood','Downtown','Brickell'],windows=['6–9 AM','12–3 PM','5–8 PM'],plans=['Elite Reserve','Single harvest']

import {installMixer} from './mixer.js'
const es=()=>score.settings.lang==='es'
const tr=(a,b)=>es()?b:a
const dest=i=>es()?['Casa','Gimnasio','Yoga','Oficina'][i]:destinations[i]
const packName=()=>s.plan?tr('Single harvest','Entrega única'):'Elite Reserve'
const roomNames=['home','gym','yoga','office']
let sceneCaption='',flyingNow=false
function title(){
 const names={'The harvest':'La cosecha','Through the grove':'Entre palmeras','On ice':'Sobre hielo','Natural':'Natural','From Homestead':'Desde Homestead','En route':'En camino','At the entrance':'En la entrada','Curbside':'En la acera'}
 ask.innerHTML=flyingNow?'<small>Homestead &nbsp; · &nbsp; Florida</small><h2>'+tr('Let us <i>harvest</i>','A <i>cosechar</i>')+'</h2>':'<small>'+(es()?names[sceneCaption]:sceneCaption)+'</small>'
}
const arrow='<span class="arrow">⟶</span>', icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const money=c=>'$'+(c/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
let nextStop=0,step=0,ticket=0,seq=[],lastStep=0
const destinations=['Home','Gym','Yoga studio','Office']
let setupClock=0,finishClock=0
const fresh=()=>({destination:0,cold:true,plan:0,qty:1,zone:1,time:0,name:'',phone:'',address:'',entrance:'',extra:false,method:0,batch:''})
let delivery='address', payment='review', driveTime=departureTime
const deliveryTitles=()=>({
 address:tr('Where shall <i>we meet?</i>','¿A qué <i>dirección?</i>'),
 contact:tr('Who should <i>we text?</i>','¿A quién <i>avisamos?</i>'),
 entrance:tr('Where shall we <i>deliver?</i>','¿Dónde <i>entregamos?</i>')
})
function promptKey(){
 if(step===5)return delivery
 if(step===7)return payment
 return ['zone','plan','qty','temp','time',null,'meat',null,null,'done'][step]
}
function guide(){
 score.cancel()
 score.ambience(step===0?'bay':step<5?'farm':step===5&&delivery!=='entrance'?'road':'curb')
 if(step===9||step===5&&delivery==='entrance'&&setupClock<endOfTable)return
 score.say(promptKey())
}
let s=fresh(),serviceTime=0,idleTime=0
const meatPrice=5000
const base=()=>[29999,9999][s.plan]*s.qty,amount=()=>base()+meatPrice*Number(s.extra),jars=()=>s.qty===1?tr('1 jar','1 frasco'):s.qty+tr(' jars',' frascos')
const main=(text,act='next')=>'<button class="main" data-action="'+act+'">'+text+arrow+'</button>'

const head=(eyebrow,text)=>'<small>'+eyebrow+'</small><h2>'+text+'</h2>'

// Percentage centers in the empty areas of each shot, independent of scene motion.
function floating(x,y,title,act='',i=0){
 const el=document.createElement(act?'button':'div')
 el.className='tag'
 el.style.left=x+'%'
 el.style.top=y+'%'
 if(act){
  el.type='button'
  el.dataset.action=act
  el.dataset.i=i
  el.innerHTML=label(title,act,i)
 }else el.textContent=title
 overlay.append(el)
}
function buttons(){
 for(const b of overlay.querySelectorAll('button.tag')){
  const a=b.dataset.action
  if(a==='destination')b.setAttribute('aria-pressed',String(+b.dataset.i===s.destination))
  if(a==='less'||a==='more')b.disabled=a==='less'?s.qty===1:s.qty===12

 }
}
function top(){
 $('left').innerHTML=icon(step===9?'M5 3h14v18l-3-2-4 2-4-2-3 2ZM8 8h8M8 12h7':step===0?'M12 2 4 21l8-5 8 5Z':step===8?'M4 5v14M9 12l10-7v14Z':'M19 12H4m7-7-7 7 7 7')
 $('left').setAttribute('aria-label',step===0?tr('About Source Coco','Sobre Source Coco'):step===8?tr('Previous choice','Paso anterior'):step===9?tr('Receipt','Recibo'):tr('Back','Atrás'))
 $('where').textContent=step===0?'Miami, FL':step<4?'Homestead':zones[s.zone]
 $('progress').innerHTML=Array.from({length:9},(_,j)=>'<b class="'+(j===Math.min(step,8)?'active':'')+'"></b>').join('')
 $('index').textContent=step===8?tr('Skip','Saltar'):step===9?tr('Receipt','Recibo'):tr('Journal','Cuaderno')

}
// Decisions 6, 7 and 9 share one service clock. Changing a selection
// swaps UI only. An early order cannot fast-forward the cocoman.
const phaseText=()=>({open:tr('Opening','Abriendo'),collect:tr('Collecting','Recogiendo el agua'),sample:tr('Pouring the sample','Sirviendo la muestra'),taste:tr('Taste check','Degustación'),strain:tr('Straining into glass','Filtrando el agua'),full:tr('Ready to seal','Listo para sellar'),seal:tr('Sealing','Sellando'),sealed:tr('Sealed','Sellado')})
function serviceFrame(delta){
 const confirmed=step===9

 const before=serviceTime
 serviceTime=advanceService(serviceTime,delta,confirmed)
 if(before===serviceTime)idleTime+=delta
 const {n,phase,jarFill}=portionAt(serviceTime)
 score.follow((phase==='full'&&!confirmed)||finishClock>=4.19?null:'open-0',serviceTime+finishClock)
 const field=$('ritual')
 const key=n+'-'+phase
 if(field.dataset.key!==key){
  field.dataset.key=key
  field.textContent=(['full','seal','sealed'].includes(phase)?'64 fl oz':tr('Curbside','En la acera'))+' · '+phaseText()[phase]
 }
 if(confirmed){
  if(phase==='sealed'){
    if(before>=sealedAt)finishClock=Math.min(4.2,finishClock+delta)
    field.textContent='64 fl oz · '+dest(s.destination)
   }
   const finished=finishClock>=4.18
  game.classList.toggle('preparing',!finished)
  if(finished&&$('confirmation')){
     $('confirmation').hidden=false
     if(!announced){announced=true;score.say('done')}
   }
   if(phase==='sealed')score.ambience(roomNames[s.destination])
 }
 const canvas=$('models')
 canvas.dataset.phase=phase
 canvas.dataset.coconut=String(n+1)
 canvas.dataset.fill=jarFill.toFixed(5)
 canvas.dataset.time=(serviceTime+idleTime).toFixed(3)
 if(phase==='sealed')film.finish(finishClock)
 else {
   if(phase==='full'&&!confirmed)film.service(cues.seal,true)
   else film.service(cues['open-0']+serviceTime)
 }
}
function animate(update){
 const token=++ticket
 let last,age=0
 function tick(time){
  if(token!==ticket)return
  if(!document.hidden){
   if(!last||time-last>=15){
    const dt=last===undefined?0:film.delta(Math.min((time-last)*.001,.22))
    last=time
    age+=dt
    update(age,dt)
   }
  }else last=undefined
  if(token===ticket)requestAnimationFrame(tick)
 }
 tick(performance.now())
}
function handoffStatus(){
 // Leave the lower half clear until the opener has cleared the case.
 const unpacking=setupClock<endOfTable-.38
 game.classList.toggle('unpacking',unpacking)
 game.classList.toggle('overCase',setupClock>5.92&&setupClock<10.63)
 ask.inert=unpacking
 const confirm=ask.querySelector('form .main')
 const status=setupClock<endOfTable?tr('Setting the table…','Preparando la mesa…'):film.busy?
    [tr('Returning home…','Volviendo a casa…'),tr('Moving to the gym…','Al gimnasio…'),tr('Moving to the studio…','Al estudio…'),tr('Moving to the office…','A la oficina…')][s.destination]:''
 if(confirm.dataset.status===status)return
 confirm.dataset.status=status
 confirm.disabled=!!status
 if(status)confirm.textContent=status
 else confirm.innerHTML=tr('Confirm handoff ','Confirmar entrega ')+arrow
}
function beginDecision(){
 const service=[6,7,9].includes(step)
 game.dataset.decision=String(step)
 $('ritual').hidden=!service
 if(!service)delete $('ritual').dataset.key
 if(service){
   // The delivery answer fixes the destination before the first coconut opens.
   if(!game.dataset.reserved){
     film.reserve(s.destination)
     game.dataset.reserved=dest(s.destination)
   }
   return animate((age,dt)=>serviceFrame(dt))
 }
 delete game.dataset.reserved
 if(step===5&&delivery==='entrance'){
   film.reset()
   return animate((age,dt)=>{
     const setting=setupClock<endOfTable
     setupClock=Math.min(endOfTable,setupClock+dt)
     if(setting&&setupClock>=endOfTable)score.say('entrance')
     score.follow(setupClock<endOfTable?'unfold':null,setupClock)
     if(!reduced()&&setupClock>endOfTable-1.6&&setupClock<endOfTable)film.warm('home')
     if(setupClock<endOfTable)film.setup(setupClock)
     else {
       film.choose(s.destination)
       film.preview(dt,reduced())
     }
     handoffStatus()
     canvas.dataset.time=setupClock.toFixed(2)
   })
 }
 animate((age,dt)=>{
   canvas.dataset.time=age.toFixed(2)
   if(step===5){
     driveTime+=dt
     if(reduced()&&driveTime>=departureTime){
       driveTime=departureTime
       film.story(cues.arrival,true);score.follow(null,0)
     }else{
       score.follow('drive',driveTime)
       film.ride(driveTime)
     }
   }else{
     score.follow(null,0)
     if(!reduced())film.idle(['city','palm','palm','barrow','loaded'][step])
     else if(step===4)film.pack(cues.drive-cues.pack,true)
     else film.story(step===0?0:step===3?cues.pack:cues.pick,true)
   }
 })
}
function draw(translating=false){
 ask.inert=false
 overlay.innerHTML=''
 ask.className=''
 top()
 game.className=step===0?'city':step===1?'plan':step===9?'finish':'steps'
 if(step===0){

  const locations=[[64,18],[69,32],[22,29],[61,46],[45,59]]
  locations.forEach(([x,y],i)=>floating(x,y,zones[i],'zone',i))
  ask.innerHTML=tr('<small>Private harvest &nbsp; · &nbsp; South Florida</small><h1>Where in <i>Miami?</i></h1><p>Choose your neighborhood to begin.</p>','<small>Cosecha privada &nbsp; · &nbsp; Sur de Florida</small><h1>¿Dónde en <i>Miami?</i></h1><p>Elige tu zona para comenzar.</p>')+'<p class="voice-note">'+tr('AI guidance · Tap the sound icon to adjust','Guía de IA · Ajusta el sonido arriba')+'</p>'
 }else if(step===1){

  game.className='spatial choose'
  floating(27.5,60.5,'Elite Reserve · $299.99','plan',0)
  floating(76,61,tr('Single · $99.99','Única · $99.99'),'plan',1)
  ask.innerHTML=head(tr('Your private harvest','Tu cosecha privada'),tr('Once or <i>weekly?</i>','¿Una vez o <i>semanal?</i>'))+''+tr('<p>Each jar holds 64 fl oz. Elite Reserve sets aside four weekly harvests for athletes and their families.</p><p class="fine">Morning priority · 6–9 AM</p>','<p>Cada frasco contiene 64 oz líquidas. Elite Reserve incluye cuatro entregas semanales para atletas y sus familias.</p><p class="fine">Prioridad matinal · 6–9 AM</p>')
 }else if(step===2){
  floating(20,17,tr('Fewer','Menos'),'less');floating(80,18,tr('More','Más'),'more');floating(50,17.5,s.qty+' × 64 fl oz')
  ask.innerHTML=head(packName(),tr('How many <i>jars?</i>','¿Cuántos <i>frascos?</i>'))+main(tr('Reserve ','Reservar ')+jars()+' · '+money(base()))+'<p>'+tr('64 fl oz per jar ','64 oz líquidas por frasco ')+''+(s.plan?'':tr('each week for 4 weeks','cada semana por 4 semanas'))+'</p>'
 }else if(step===3){
  floating(26,16,tr('Cold Reserve','Reserva fría'),'temperature',0)
  floating(78,17,'Natural','temperature',1)
  ask.innerHTML=head(tr('Before we pack','Antes de empacar'),tr('How do you <i>like it?</i>','¿Cómo la <i>prefieres?</i>'))+'<p>'+tr('Cold Reserve travels on pebble ice.<br>Natural stays at ambient temperature.','La reserva fría viaja sobre hielo.<br>La natural va a temperatura ambiente.')+'</p>'
 }else if(step===4){

  floating(23,17,'6–9 AM','time',0)
  floating(77,19,'12–3 PM','time',1)
  floating(21.7,68.5,'5–8 PM','time',2)
  ask.innerHTML=head(zones[s.zone]+(s.cold?tr(' · On ice',' · Con hielo'):' · Natural'),tr('What <i>time?</i>','¿A qué <i>hora?</i>'))+'<p>'+(s.plan?tr('Choose a delivery window.','Elige un horario de entrega.'):tr('Your morning window has priority.','Tienes prioridad por la mañana.'))+'</p>'
 }else if(step===5){

  ask.className='delivery'
  if(delivery==='entrance'){
    destinations.forEach((name,i)=>floating(i%2?77:23,i<2?14:23,dest(i),'destination',i))
    buttons()
  }
  const fields={
   address:[['address',tr('Street address · Building or unit','Dirección · Edificio o apartamento'),'1200 Sample Ave']],
   contact:[['name',tr('Full name','Nombre completo'),'Alex Rivera'],['phone',tr('Mobile for arrival texts','Celular para avisos de llegada'),'305 555 0100']],
   entrance:[['entrance',tr('Handoff instructions · Optional','Instrucciones de entrega · Opcional'),tr('Main entrance','Entrada principal')]]
  }
  const inputs=fields[delivery].map(([key,label,example])=>
    `<label>${label}<input ${key==='entrance'?'':'required'} type="${key==='phone'?'tel':'text'}" data-key="${key}" maxlength="120" value="${safe(s[key])}" placeholder="${example}"></label>`
  ).join('')
  ask.innerHTML=head(zones[s.zone]+' · '+windows[s.time],deliveryTitles()[delivery])+
   `<form novalidate autocomplete="off" class="actions"><div class="fields">${inputs}</div>
    <div class="warning" role="alert">${tr("Preview only · Use sample details","Solo prueba · Usa datos ficticios")}</div>
    <button class="main">${delivery==='entrance'?tr('Confirm handoff','Confirmar entrega'):tr('Continue','Continuar')} ${arrow}</button></form>`
 }else if(step===6){

  floating(26,84,tr('Keep coconut meat · +','Añadir pulpa · +')+money(meatPrice),'yes')
  floating(74,84,tr('Just the water','Solo el agua'),'no')
  ask.innerHTML=head(tr('One addition · 8 oz','Un extra · 8 oz'),tr('Fresh <i>coconut meat?</i>','¿Pulpa de <i>coco fresca?</i>'))
 }else if(step===7){

  ask.className='payment'
  overlay.insertAdjacentHTML('beforeend','<div class="invoice">'+summary()+'</div>')
  if(payment==='review'){
   ask.innerHTML=head(tr('Your selection','Tu selección'),tr('Review <i>your harvest.</i>','Revisa <i>tu cosecha.</i>'))+main(tr('Continue · ','Continuar · ')+money(amount()),'review')+'<button class="alt" data-action="edit">'+tr('Edit coconut meat','Cambiar la pulpa')+'</button>'
  }else if(payment==='method'){
   floating(27,81,'Apple Pay','method',0)
   floating(75,81,tr('Card','Tarjeta'),'method',1)
   ask.innerHTML='<p class="fine">'+tr('Choose a payment method for this preview.','Elige una forma de pago para esta prueba.')+'</p>'
  }else{
   ask.innerHTML=head(s.method?tr('Card','Tarjeta'):'Apple Pay',tr('Confirm <i>your order?</i>','¿Confirmas <i>tu pedido?</i>'))+main(tr('Place demo order · ','Pedido de prueba · ')+money(amount()),'order')+'<p class="fine">'+tr('No payment, SMS or reservation will be sent.','Sin cobros, mensajes ni reservas.')+'</p>'
  }
 }else if(step===9){

  ask.className='done'
  ask.innerHTML='<div id="confirmation" hidden>'+head(tr('Preview &nbsp; ','Prueba &nbsp; ')+s.batch,tr('Sealed for <i>','Sellado para <i>')+safe((s.name.split(' ')[0]||tr('you','ti')).slice(0,15))+'.</i>')+'<p>'+zones[s.zone]+' &nbsp; · &nbsp; '+windows[s.time]+' &nbsp; · &nbsp; '+money(amount())+'</p></div><div class="pending">'+tr('Demo order confirmed · ','Pedido de prueba confirmado · ')+money(amount())+'</div>'+main(tr('View confirmation','Ver confirmación'),'receipt')+'<button class="alt" data-action="again">'+tr('Order another','Volver a pedir')+'</button>'
 }
 buttons()
 if(!translating&&step!==8)beginDecision()
}
function summary(){
 return `<div class="summary"><div><span>${s.qty} × ${packName()} · ${s.cold?tr('Cold Reserve','Reserva fría'):'Natural'}</span><span>${money(base())}</span></div><div><span>${zones[s.zone]} · ${dest(s.destination)} · ${windows[s.time]}</span><span>${tr("Courier free","Envío gratuito")}</span></div>${s.extra?'<div><span>'+tr('Coconut meat · 8 oz','Pulpa de coco · 8 oz')+'</span><span>' + money(meatPrice) + '</span></div>':''}<div><span>Total</span><span>${money(amount())}</span></div></div>`
}
const spanishNotes=`<button id="dismiss">Cerrar ×</button><small>Source Coco · Cuaderno</small><h2>En el <i>origen.</i></h2>
<details open><summary>01 · La cosecha</summary><p>Los cocos verdes viajan enteros desde Homestead en acero inoxidable. La opción fría lleva hielo y la natural viaja sin hielo. En la película se recogen tres cocos y se abre uno. El rendimiento varía.</p></details>
<details><summary>02 · El frasco</summary><p>Un frasco de vidrio Ball® de 64 onzas líquidas. Agua de coco fresca con potasio y magnesio, sin calentar ni procesar a alta presión.</p></details>
<details><summary>03 · La entrega</summary><p>El especialista prueba una muestra, filtra el agua con una malla de acero inoxidable y sella el frasco. Deja el frasco enjuagado para la próxima entrega.</p></details>
<details><summary>04 · Elite Reserve</summary><p>Cuatro entregas semanales de medio galón por $299.99 con prioridad de 6 a 9 de la mañana. Responde al mensaje para pausar, cambiar u omitir una entrega. Una entrega cuesta $99.99.</p></details>
<details><summary>05 · Atención</summary><p>Casa, gimnasio, estudio de yoga u oficina. Incluye la entrada o el muelle. Entregamos en Morningside, Edgewater, Wynwood, Downtown y Brickell.</p><p>concierge@sourcecoco.com</p></details>
<p>Fotografía aérea © Miami-Dade County | GIS Groups. <a href="https://gisweb.miamidade.gov/arcgis/rest/services/MapCache/MDCImagery_WebMercator/MapServer">Fuente</a></p><p>Simulación de compra. Usa solo datos de prueba.</p>`
const book=$('book'),notes=book.innerHTML
function journal(receipt=false){
 book.innerHTML=receipt?`<button id="dismiss">${tr('Close ×','Cerrar ×')}</button><small>${tr('Preview','Prueba')} · ${s.batch}</small><h2>${tr('Delivery <i>details.</i>','Detalles de <i>entrega.</i>')}</h2>${summary()}<p>${safe(s.name)} · ${safe(s.address)} · ${safe(s.entrance||tr('Main entrance','Entrada principal'))}<br>${s.method?tr('Card','Tarjeta'):'Apple Pay'} · ${jars()} ${tr('per delivery','por entrega')}</p><p>${es()?`El repartidor avisaría al ${safe(s.phone)} al llegar. Deja el frasco enjuagado para la próxima entrega.`:`In service, the courier would text ${safe(s.phone)} on arrival. Leave your rinsed jar for the next collection.`}</p>${s.plan?'':'<p>'+tr('Reply by text to pause, skip a week or change your delivery time or address.','Responde por mensaje para pausar, saltar una semana o cambiar la hora o dirección.')+'</p>'}<p>${tr('Demo only. No order, charge or message was sent.','Solo una prueba. No hubo pedidos, cobros ni mensajes.')}</p><button class="main" data-action="again">${tr('Order another','Volver a pedir')} →</button>`:(es()?spanishNotes:notes)
 $('dismiss').onclick=()=>book.close();book.showModal()
}
// Keep the previous layout during its exit, without duplicate controls or IDs.
function fadeMenu(){
 if(reduced()||!ask.childNodes.length)return
 const layer=document.createElement('div')
 layer.inert=true
 layer.setAttribute('aria-hidden','true')
 layer.className=game.className+' dismissing'
 layer.dataset.decision=game.dataset.decision||''
 for(const src of [ask,overlay]){
   const clone=src.cloneNode(true)
   clone.classList.add('old-'+src.id)
   // Freeze the outgoing positions before the next step changes selectors.
   const from=src.querySelectorAll('*'),to=clone.querySelectorAll('*')
   for(const [j,node] of [src,...from].entries()){
     const style=getComputedStyle(node),copy=j===0?clone:to[j-1]
     for(const prop of ['font-size','line-height','bottom','padding','gap','display','opacity','width','height'])
       copy.style.setProperty(prop,style.getPropertyValue(prop))
   }
   for(const node of [clone,...clone.querySelectorAll('*')]){
     node.removeAttribute('id')
     node.removeAttribute('data-action')
   }
   layer.append(clone)
 }
 game.append(layer)
 layer.animate([{opacity:1},{opacity:0,transform:'translateY(-7px)'}],{duration:210,easing:'ease-in-out'}).onfinish=()=>layer.remove()
}
function nav(next){
 fadeMenu()
 if(next<=4)delete document.body.dataset.light
 if(next===0){delete document.body.dataset.temperature;film.temperature(true)}
 if(next<6){serviceTime=0;idleTime=0}
 if(next!==9){finishClock=0}
 if(next<5){setupClock=0;delivery='address';driveTime=departureTime}
 if(next<7)payment='review'
 ticket++;step=next
 for(const el of [ask,overlay])el.getAnimations().forEach(a=>a.cancel())
 draw()
 if(!reduced()){
  const tags=overlay.querySelectorAll('button.tag')
  tags.forEach((b,j)=>{
   const timing={duration:430,delay:54*j,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}
   b.animate([{opacity:0,scale:'.78',translate:'0 10px'},{opacity:1,scale:'1',translate:'0 0'}],timing)
  })
 }
 if(!ask.inert&&!reduced())ask.animate([{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
 guide()
}
function travel(stop,shots){
 score.cancel()
 $('ritual').hidden=true
 nextStop=stop
 lastStep=step
 seq=shots
 step=8
 top()
 chapter(0)
}
let announced=false
function checkout(){
 announced=false
 s.batch='#SC-MIA-'+crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4,'0').toUpperCase()
 nav(9)
}
const flight=[['miami-4',cues.pick,0,'Homestead','Let us harvest']]
const harvest=()=>[
 ['pick',cues.walk-cues.pick,0,'Homestead','The harvest'],
 ['walk',cues.pack-cues.walk,0,'Homestead','Through the grove'],
 ['pack',cues.drive-cues.pack,0,'Homestead',s.cold?'On ice':'Natural']
]
function route(duration=addressAt){
 driveTime=duration
 return [['drive',duration,0,zones[s.zone],'From Homestead']]
}
function approachCurb(){
 // With autofill, both forms can finish before the truck reaches the city.
 // Continue from the last visible position before pulling into the curb.
 const from=driveTime
 // Continue through the next matched frame. There is no backwards seek
 // and the courier does not stop for validation or contact entry.
 driveTime=nextExit(from)
 const shots=arrival().slice(0,1)
 if(from<driveTime)shots.unshift(['drive',driveTime-from,from,zones[s.zone],'En route'])
 return travel(5,shots)
}
const arrival=()=>[
 ['arrival',arrivalTime,0,zones[s.zone],'At the entrance'],
 ['unfold',endOfTable,0,zones[s.zone],'Curbside']
]
function chapter(index){
 if(index>=seq.length)return nav(nextStop)
 const [model,duration,offset,location,caption]=seq[index]
 fadeMenu()
 delete game.dataset.decision
 game.className='journey'
 ask.className=''
 overlay.innerHTML=''
 score.ambience(model==='miami-4'?'bay':model==='drive'?'road':['arrival','unfold'].includes(model)?'curb':'farm')
 const flying=model==='miami-4'
 if(flying)game.classList.add('flight')
 sceneCaption=caption;flyingNow=flying;title()
 if(model==='arrival')film.preloadUnpack()
 if(!ask.inert&&!reduced())ask.animate([{opacity:0},{opacity:1}],{duration:320})
 $('where').textContent=location
 animate(age=>{
   if(!reduced()&&age>=duration-1.8){
     if(flying)film.warm('palm')
     if(model==='walk')film.warm('barrow')
     if(model==='pack')film.warm('loaded')
   }
   if(age>=duration-(flying ? .081 : 0))return chapter(index+1)
   if(flying){
     const rate=reduced()?1:1.72
     score.follow(model,age,rate)
     film.story(age,false,rate)
   }else{
     // Suppress the ice scoop and pellet sounds on dry transport.
     const clock=offset+age
     if(model==='drive'){
       score.follow(model,clock)
       film.ride(clock)
       return
     }
     score.follow(model,clock)
     if(model==='pack')film.pack(age)
     else if(model==='unfold')film.setup(age)
     else film.story(cues[model]+offset+age)
   }
 })
}
game.addEventListener('input',e=>{if(e.target.dataset.key)s[e.target.dataset.key]=e.target.value})
game.addEventListener('submit',e=>{
 e.preventDefault()
 const errors={}
 if(delivery==='address'&&s.address.trim().length<4)errors.address=tr('Add the street address or building name.','Escribe la dirección o el nombre del edificio.')
 if(delivery==='contact'){
  if(s.name.trim().length<2)errors.name=tr('Enter a name with at least two characters.','El nombre debe tener al menos dos letras.')
  if(s.phone.trim().length<7||s.phone.replace(/\D/g,'').length<3)errors.phone=tr('Use seven characters with at least three digits.','Usa siete caracteres con al menos tres dígitos.')
 }
 const key=Object.keys(errors)[0]
 if(key){
  ask.querySelector('.warning').textContent=errors[key]
  const field=ask.querySelector('[data-key='+key+']')
  field.setAttribute('aria-invalid','true');field.focus()
  return
 }
 if(delivery==='address'){delivery='contact';return nav(5)}
 if(delivery==='contact'){
  s.name=s.name.trim()
  delivery='entrance';setupClock=0
  return approachCurb()
 }
 if(setupClock>=endOfTable&&!film.busy)return nav(6)

})
game.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b)return
 const a=b.dataset.action,i=Number(b.dataset.i)
 if(a==='destination'){
   s.destination=i
   if(setupClock>=endOfTable)film.choose(i)
   handoffStatus()
   buttons()
   return
 }
 if(a==='zone'){score.start();refreshSound();s.zone=i;return travel(1,flight)}
 if(a==='plan'){s.plan=i;s.qty=1;return nav(2)}
 if(a==='less'||a==='more'){
  s.qty=Math.min(12,Math.max(1,s.qty+(a==='less'?-1:1)))
  overlay.querySelector('div.tag').textContent=s.qty+' × 64 fl oz'
  ask.querySelector('.main').firstChild.nodeValue=tr('Reserve ','Reservar ')+jars()+' · '+money(base())
  buttons()
  if(e.detail===0&&b.disabled)overlay.querySelector('button:enabled')?.focus()
  return
 }
 if(a==='next'&&step===2){
  return travel(3,harvest().slice(0,2))
 }
 if(a==='temperature'){
   s.cold=i===0
   document.body.dataset.temperature=s.cold?'cold':'natural'
   film.temperature(s.cold)
   return travel(4,harvest().slice(2))
 }
 if(a==='time'){
   s.time=i
   document.body.dataset.light=['morning','noon','evening'][i]
   return travel(5,route())
 }
 if(a==='yes'||a==='no'){s.extra=a==='yes';return nav(7)}
 if(a==='review'){payment='method';return nav(7)}
 if(a==='edit')return nav(6)
 if(a==='method'){s.method=i;payment='confirm';return nav(7)}
 if(a==='order')return checkout()
 if(a==='receipt')return journal(true)
 if(a==='again'){book.close();s=fresh();return nav(0)}
 nav(step+1)
})
$('left').onclick=()=>{
 if(step===0||step===9)return journal(step===9)
 if(step===8){
  if(lastStep===5&&nextStop===5)delivery='contact'
  return nav(lastStep)
 }
 if(step===4)return nav(3)
 if(step===6){setupClock=endOfTable;delivery='entrance';return nav(5)}
 if(step===5&&delivery!=='address'){
  delivery=delivery==='entrance'?'contact':'address'
  return nav(5)
 }
 if(step===7&&payment!=='review'){
  payment=payment==='confirm'?'method':'review'
  return nav(7)
 }
 nav(step-1)
}
$('index').onclick=()=>step===8?nav(nextStop):journal(step===9)
const refreshSound=installMixer(score,promptKey,()=>{
 if(step===8){top();title();return}
 const invalid=ask.querySelector('[aria-invalid=true]')?.dataset.key
 draw(true)
 if(step===5&&delivery==='entrance')handoffStatus()
 if(invalid&&!s[invalid]?.trim())ask.querySelector('form')?.requestSubmit()
 if(step===9){game.classList.toggle('preparing',finishClock<4.18);$('confirmation').hidden=finishClock<4.18}
 delete $('ritual').dataset.key
})
async function start(){
 try{
   game.hidden=false
   const params=new URLSearchParams(location.search)
   const preview=params.get('scene')
   const natural=params.get('temperature')==='natural'
   if(preview&&params.has('time')&&['morning','noon','evening'].includes(params.get('time')))document.body.dataset.light=params.get('time')
   if(preview)film.temperature(!natural)
   if(preview==='seal'){
     s={...fresh(),name:'Alex',zone:4,plan:1,cold:!natural};serviceTime=sealedAt-3
     return checkout()
   }
   if(preview==='flight'){
     s.zone=1
     return travel(1,flight)
   }
   if(preview==='sample')return location.replace('curbside.mp4#t=21.63')
   if(['grove','harvest','temperature','packing','drive','curbside','taste','transfer','arrival','handoff','places','home','gym','yoga','office'].includes(preview)){
     s={...fresh(),zone:4,plan:1,cold:!natural,time:Math.max(0,['morning','noon','evening'].indexOf(params.get('time'))),address:'1200 Sample Ave',name:'Alex',phone:'305 555 0100'}
     if(preview==='temperature')return nav(3)
     if(preview==='packing'){
       s.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get('qty'))||3)))
       return travel(4,harvest().slice(-1))
     }
     if(preview==='harvest'){
       s.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get('qty'))||1)))
       step=2
       return travel(3,harvest().slice(0,2))
     }
     if(rooms.includes(preview)){
       s.destination=rooms.indexOf(preview)
       serviceTime=sealedAt-3
       return checkout()
     }
     if(preview==='places'||preview==='handoff'){delivery='entrance';setupClock=endOfTable;return nav(5)}
     if(preview==='arrival'){delivery='entrance';return travel(5,arrival().slice(0,1))}
     if(preview==='transfer'){
       delivery='entrance'
       return travel(6,[...harvest().slice(-2),...route(departureTime),...arrival()])
     }
     if(preview==='taste'){delivery='entrance';serviceTime=sampleStart;return nav(6)}
     if(preview==='curbside'){delivery='entrance';return travel(6,arrival())}
     if(preview==='drive')return travel(5,route())
     return nav(1)
   }
   draw()
   if(params.has("listen"))$("sound").click()
 }catch(error){
   console.error(error)
   game.hidden=true
   const message=document.createElement('section')
   message.id='failure'
   message.innerHTML='<h2>Source <i>Coco</i></h2><p>'+tr('The film could not start.','No se pudo iniciar la película.')+'</p><button>'+tr('Try again','Reintentar')+'</button><a href="journey.mp4">'+tr('Open the full film','Abrir la película')+'</a>'
   message.querySelector('button').onclick=()=>location.reload()
   $('loading')?.remove()
   document.body.append(message)
 }
}
start()
