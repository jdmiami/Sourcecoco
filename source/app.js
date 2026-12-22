import {packingDuration} from './packing-time.js'
import {price,dates,validZip,consentVersion} from '../commerce/rules.mjs'
import {api,dayLabel,attach} from './order-client.js'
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
const appleMobile=/iPhone|iPod|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
const offerSafari=appleMobile&&/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo|GSA\//.test(navigator.userAgent)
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
const fresh=()=>({destination:0,cold:true,plan:0,qty:1,zone:1,time:0,name:'',phone:'',company:'',address:'',email:'',zip:'',day:'',entrance:'',extra:false,method:0,batch:''})
let delivery='address', payment='review', driveTime=departureTime
const deliveryTitles=()=>({
 address:tr('Where shall <i>we meet?</i>','¿A qué <i>dirección?</i>'),
 contact:tr('Your <i>details.</i>','Tus <i>datos.</i>'),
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
let profile,accountEnabled=false
api('account',{op:'profile'}).then(result=>{
 profile=result.profile
 accountEnabled=!!(result.enabled||profile)
 if(accountEnabled&&step===0)ask.querySelector('.voice-note')?.insertAdjacentHTML('beforeend',' · '+accountLink())
}).catch(()=>{})
function prefill(){
 if(!profile||s.email&&s.email!==profile.email)return
 for(const key of ['name','phone','email','company'])if(!s[key])s[key]=profile[key]||''
 if(s.zip===profile.zip&&s.address===profile.address&&!validZip(s.zone,s.zip))s.zip=s.address=''
 if(!s.address&&!s.zip&&validZip(s.zone,profile.zip)){
  s.address=profile.address
  s.zip=profile.zip
 }
}
const accountLink=()=>!accountEnabled?'':'<a class="account-link" href="/account.html?lang='+language()+'">'+tr('My account','Mi cuenta')+'</a>'

const base=()=>price(s).base,amount=()=>price(s).total,jars=()=>s.qty===1?tr('1 jar','1 frasco'):s.qty+tr(' jars',' frascos')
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
let confirmQueued=false
function handoffStatus(){
 // Leave the lower half clear until the opener has cleared the case.
 const unpacking=setupClock<endOfTable-.38
 game.classList.toggle('unpacking',unpacking)
 game.classList.toggle('overCase',setupClock>5.92&&setupClock<10.63)
 ask.inert=unpacking
 const confirm=ask.querySelector('form .main')
 const ready=setupClock>=endOfTable&&!film.turning
 if(confirmQueued&&ready){
   confirmQueued=false
   return nav(6)
 }
 const status=unpacking?'…':confirmQueued?tr('Finishing the move…','Completando el giro…'):''
 if(confirm.dataset.status===status)return
 confirm.dataset.status=status
 confirm.disabled=confirmQueued||unpacking
 confirm.innerHTML=status||tr('Confirm handoff ','Confirmar entrega ')+arrow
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
     else if(step===4)film.pack(packingDuration(s.cold),true)
     else film.story(step===0?0:step===3?cues.pack:cues.pick,true)
   }
 })
}
function draw(translating=false){
 ask.inert=false
 clearGateway()
 overlay.innerHTML=''
 ask.className=''
 top()
 game.className=step===0?'city':step===1?'plan':step===9?'finish':'steps'
 if(step===0){

  const locations=[[64,18],[69,32],[22,29],[61,46],[45,59]]
  locations.forEach(([x,y],i)=>floating(x,y,zones[i],'zone',i))
  ask.innerHTML=tr('<small>Private harvest &nbsp; · &nbsp; South Florida</small><h1>Where in <i>Miami?</i></h1><p>Choose your neighborhood to begin.</p>','<small>Cosecha privada &nbsp; · &nbsp; Sur de Florida</small><h1>¿Dónde en <i>Miami?</i></h1><p>Elige tu zona para comenzar.</p>')+'<p class="voice-note">'+tr('AI guidance · Tap the sound icon to adjust','Guía de IA · Ajusta el sonido arriba')+(accountEnabled?' · '+accountLink():'')+'</p>'
 }else if(step===1){

  game.className='spatial choose'
  floating(27.5,60.5,'Elite Reserve · $350','plan',0)
  floating(76,61,tr('Single · $100','Única · $100'),'plan',1)
  ask.innerHTML=head(tr('Your private harvest','Tu cosecha privada'),tr('Once or <i>weekly?</i>','¿Una vez o <i>semanal?</i>'))+''+tr('<p>Single accepts cards, wallets and invoices. Elite Reserve delivers 64 oz weekly and charges your card $350 per jar every four weeks until canceled.</p>','<p>Única admite tarjeta, billetera o factura. Elite Reserve entrega 64 oz por semana y cobra $350 por frasco cada cuatro semanas hasta que canceles.</p>')
 }else if(step===2){
  floating(20,17,tr('Fewer','Menos'),'less');floating(80,18,tr('More','Más'),'more');floating(50,17.5,s.qty+' × 64 fl oz')
  ask.innerHTML=head(packName(),tr('How many <i>jars?</i>','¿Cuántos <i>frascos?</i>'))+main(tr('Reserve ','Reservar ')+jars()+' · '+money(base()))+'<p>'+tr('64 fl oz per jar ','64 oz líquidas por frasco ')+''+(s.plan?'':tr('weekly · billed every four weeks','semanales · cobro cada cuatro semanas'))+'</p>'
 }else if(step===3){
  floating(26,16,tr('Cold Reserve','Reserva fría'),'temperature',0)
  floating(78,17,'Natural','temperature',1)
  ask.innerHTML=head(tr('Before we pack','Antes de empacar'),tr('How do you <i>like it?</i>','¿Cómo la <i>prefieres?</i>'))+'<p>'+tr('Cold Reserve travels on pebble ice.<br>Natural stays at ambient temperature.','La reserva fría viaja sobre hielo.<br>La natural va a temperatura ambiente.')+'</p>'
 }else if(step===4){

  calendar()
 }else if(step===5){

  ask.className='delivery'
  if(delivery==='entrance'){
    destinations.forEach((name,i)=>floating(i%2?77:23,i<2?14:23,dest(i),'destination',i))
    buttons()
  }
  const fields={
   address:[['address',tr('Street address · Building or unit','Dirección · Edificio o apartamento'),'1200 Sample Ave'],['zip',tr('ZIP code','Código postal'),'33137']],
   contact:[['name',tr('Full name','Nombre completo'),'Alex Rivera'],['phone',tr('Mobile phone','Celular'),'305 555 0100'],['email',tr('Order email','Correo del pedido'),'alex@example.com']],
   entrance:[['entrance',tr('Handoff instructions · Optional','Instrucciones de entrega · Opcional'),tr('Main entrance','Entrada principal')]]
  }
  const inputs=fields[delivery].map(([key,label,example])=>
    `<label>${label}<input ${key==='entrance'?'':'required'} type="${key==='phone'?'tel':key==='email'?'email':'text'}" data-key="${key}" ${key==='zip'?'inputmode="numeric"':''} maxlength="120" value="${safe(s[key])}" placeholder="${example}"></label>`
  ).join('')
  ask.innerHTML=head(labelDay(s.day)+' · '+windows[s.time],deliveryTitles()[delivery])+
   `<form novalidate autocomplete="off" class="actions">${delivery==='entrance'?
     '<details class="instructions" '+(s.entrance?'open':'')+'><summary>'+tr('Add a handoff note · Optional','Añadir una nota · Opcional')+'</summary><div class="fields">'+inputs+'</div></details>':
     '<div class="fields">'+inputs+'</div>'}
    <div class="warning" role="alert">${testNote()}</div>
    <button type="submit" class="main">${delivery==='entrance'?tr('Confirm handoff','Confirmar entrega'):tr('Continue','Continuar')} ${arrow}</button></form>`
 }else if(step===6){

  floating(26,84,tr('Add · +$50','Añadir · +$50'),'yes')
  floating(74,84,tr('Just the water','Solo el agua'),'no')
  ask.innerHTML=head(tr('8 oz · $50 per delivery','8 oz · $50 por entrega'),tr('Fresh <i>coconut meat?</i>','¿Pulpa de <i>coco fresca?</i>'))
 }else if(step===7){

  paymentView()
 }else if(step===9){

  ask.className='done'
  ask.innerHTML='<div id="confirmation" hidden>'+head(safe(s.batch),tr('Sealed for <i>','Sellado para <i>')+safe((s.name.split(' ')[0]||tr('you','ti')).slice(0,15))+'.</i>')+'<p>'+zones[s.zone]+' &nbsp; · &nbsp; '+windows[s.time]+' &nbsp; · &nbsp; '+money(amount())+'</p></div><div class="pending">'+(testNote()||tr('Confirmed','Confirmado'))+' · '+money(amount())+'</div>'+main(tr('View confirmation','Ver confirmación'),'receipt')+'<a class="alt" href="'+manageURL()+'">'+tr('My deliveries','Mis entregas')+'</a> · <button class="alt" data-action="again">'+tr('Order another','Volver a pedir')+'</button>'
 }
 buttons()
 if(!translating&&step!==8)beginDecision()
}
let hold,quote,config,gateway,completed,revision=0,paying=false
const language=()=>score.settings.lang
const labelDay=day=>dayLabel(day,language())
const orderData=()=>({...s,lang:language()})
const manageURL=()=>'/manage.html?lang='+language()+'#'+(completed||hold?.id||'')
const testNote=()=>config?.mode==='production'?'':tr('Test only · Use sample details · No charge','Prueba · Usa datos ficticios · Sin cobro')
function clearGateway(){
 revision++
 quote=null
 gateway?.destroy()
 gateway=null
}
function disableNav(value){
 for(const k of ['left','index','sound'])$(k).disabled=value
}
function summary(){
 const row=(a,b)=>'<div><span>'+a+'</span><span>'+b+'</span></div>'
 const p=price(s)
 return '<div class="summary">'+row(s.qty+' × '+packName()+' · '+(s.cold?tr('Cold Reserve','Reserva fría'):'Natural'),money(p.base))+
 row(zones[s.zone]+' · '+dest(s.destination),windows[s.time])+
 row(dates(s.day,p.weekly).map(labelDay).join(' · '),tr('Free delivery','Envío gratis'))+
 (s.extra?row(p.drops+' × '+tr('Coconut meat · 8 oz','Pulpa de coco · 8 oz'),money(p.meat)):'')+
 row(tr('Applicable tax','Impuestos aplicables'),tr('Included','Incluidos'))+
 row(p.weekly?tr('Every 4 weeks','Cada 4 semanas'):tr('Total today','Total de hoy'),money(p.total))+'</div>'
}
let calendarNotice=''
async function calendar(){
 const rev=revision
 ask.className='schedule'
 ask.innerHTML=head(zones[s.zone]+' · Miami',tr('When <i>shall we arrive?</i>','¿Cuándo <i>llegamos?</i>'))+'<p id="when">'+tr('Finding openings…','Buscando horarios…')+'</p>'
 try{
  const [conf,days]=await Promise.all([api('config'),api('availability',{weekly:!s.plan})])
  if(rev!==revision)return
  config=conf
  if(!days.length)throw Error('full')
  if(!days.some(x=>s.day===x.day))s.day=days[0].day
  $('when').innerHTML='<label>'+tr('Delivery date · Miami time','Fecha de entrega · Hora de Miami')+'<select id="date">'+days.map(x=>'<option value="'+x.day+'">'+labelDay(x.day)+'</option>').join('')+'</select></label>'+
   '<span id="openings"></span> '+
   (s.plan?tr('Pick an available window.','Elige un horario disponible.'):tr('Same weekday and time every week.','Cada semana, el mismo día y horario.'))+
   '<span role="alert" id="schedule-note">'+calendarNotice+'</span>'
  calendarNotice=''
  const select=$('date')
  select.value=s.day
  function showWindows(){
   s.day=select.value
   overlay.innerHTML=''
   const day=days.find(x=>x.day===s.day)
   const n=day.slots.length
   $('openings').textContent=n===1?tr('Last window this day.','Último horario de este día.'):tr('We make three deliveries a day. '+n+' open.','Hacemos tres entregas al día. '+n+' disponibles.')
   day.slots.forEach(i=>floating([23,77,23][i],[17,17,28][i],windows[i],'time',i))
  }
  select.onchange=showWindows
  showWindows()
 }catch(e){
  if(rev!==revision)return
  $('when').innerHTML=(e.message==='full'?tr('The next dates are fully reserved.','No quedan horarios disponibles.'):tr('We couldn’t load delivery times.','No pudimos cargar los horarios.'))+main(tr('Try again','Reintentar'),'reload')
 }
}
async function reserve(i){
 const rev=revision
 if($('date').disabled)return
 $('date').disabled=true
 for(const b of overlay.querySelectorAll('button'))b.disabled=true
 $('schedule-note').textContent=tr('Holding your window…','Reservando tu horario…')
 try{
  const result=await api('hold',{day:s.day,slot:i,weekly:!s.plan})
  if(rev!==revision){api('release',{id:result.id}).catch(()=>{});return}
  hold=result
  s.time=i
  document.body.dataset.light=['morning','noon','evening'][i]
  travel(5,route())
 }catch(e){
  if(rev!==revision)return
  calendarNotice=e.message==='unavailable'?tr('Just booked. Pick another window.','Horario ocupado. Elige otro.'):tr('Unable to hold that time. Try again shortly.','Inténtalo de nuevo en un momento.')
  draw(true)
 }
}
function paymentError(e){
 const expired=['expired','declined','setup','unavailable'].includes(e.message)
 const msg=e.message==='declined'?tr('Payment declined. Choose a time to retry.','Pago rechazado. Vuelve a elegir la hora.'):expired?
 tr('Your hold ended. Please choose a time again.','Tu reserva venció. Elige un horario de nuevo.'):tr('Checkout unavailable. Please retry.','Pago no disponible. Inténtalo de nuevo.')
 ask.innerHTML='<p role="alert">'+msg+'</p>'+main(expired?tr('Delivery times','Horarios'):tr('Try again','Reintentar'),expired?'dates':'reload')
}
async function paymentView(){
 const rev=revision
 ask.className='payment'
 if(payment==='review'){
  overlay.insertAdjacentHTML('beforeend','<div class="invoice">'+summary()+'</div>')
  ask.innerHTML=head(tr('Your selection','Tu selección'),tr('Review <i>your harvest.</i>','Revisa <i>tu cosecha.</i>'))+
   '<p class="fine">'+safe(s.address)+' · '+safe(s.zip)+'<br>'+safe(s.email)+'</p>'+
   main(tr('Continue · ','Continuar · ')+money(amount()),'review')+'<button class="alt" data-action="edit">'+tr('Edit coconut meat','Cambiar la pulpa')+'</button>'
  return
 }
 ask.innerHTML='<p>'+tr('Checking your reservation…','Verificando tu reserva…')+'</p>'
 try{
  if(!hold)throw Error('expired')
  const q=await api('quote',{id:hold.id,data:orderData(),safari:offerSafari&&s.plan===1})
  if(rev!==revision)return
  if(q.amount!==amount())throw Error('changed')
  quote=q
  const charge=money(q.amount)
  const terms=s.plan?'':tr('I authorize Source Coco to save my card and charge '+charge+' today and every four weeks until I cancel. Next charge on '+labelDay(q.next)+'. Cancel in My deliveries before that date, Miami time.',
   'Autorizo a Source Coco a guardar mi tarjeta y cobrar '+charge+' hoy y cada cuatro semanas hasta que cancele. Próximo cobro el '+labelDay(q.next)+'. Cancela en Mis entregas antes de esa fecha, hora de Miami.')
  const fixture=config.mode==='fixture'
  const single=s.plan===1&&!fixture
  const invoice=single&&config.mode==='production'
  const label=tr('Pay · ','Pagar · ')+charge
  ask.classList.add('paybox')
  ask.innerHTML='<small>'+packName()+' · '+charge+'</small><p class="warning">'+testNote()+'</p>'+
   '<div id="checkout-methods">'+
   (single?'<div class="express"><div id="apple-help" hidden></div><button type="button" hidden data-action="apple" aria-label="Apple Pay" class="apple"></button><div id="google-wallet"></div><button type="button" hidden id="cash-wallet">Cash App Pay</button></div>':'')+
   (fixture?'':'<div id="square-card"></div>')+
   (terms?'<p class="billing">'+tr('Weekly renewal requires a saved card. Wallets and email invoices are available for single deliveries.','La renovación requiere tarjeta guardada. Las billeteras y facturas por correo están disponibles para entregas únicas.')+'</p><label class="agree"><input type="checkbox" id="consent"><span>'+terms+'</span></label>':'')+
   '<div id="pay-actions">'+main(fixture?tr('Test order · ','Probar pedido · ')+charge:label,'pay')+'</div>'+
   (invoice?'<details id="by-email"><summary>'+tr('Email me a Square invoice','Recibir factura de Square por correo')+'</summary><p>'+safe(s.email)+'<br>'+tr('Pay within 30 minutes to confirm delivery. No charge now.','Paga en 30 minutos para confirmar la entrega. Sin cargo ahora.')+'</p><label>'+tr('Company name (optional)','Empresa (opcional)')+'<input data-key="company" autocomplete="organization" maxlength="80" value="'+safe(s.company)+'"></label>'+main(tr('Send invoice · ','Enviar factura · ')+charge,'invoice')+'</details>':'')+
   (single?'<details id="by-gift"><summary>'+tr('Source Coco gift card','Tarjeta de regalo Source Coco')+'</summary><div id="gift-card"></div>'+main(label,'gift')+'</details>':'')+
   '<p role="alert" id="pay-note"></p></div>'
  const btn=ask.querySelector('[data-action=pay]')
  let ready=fixture
  const enable=()=>btn.disabled=!ready||!!terms&&!$('consent').checked
  enable()
  if(terms)$('consent').onchange=enable
  if(fixture)return
  const root=$('checkout-methods')
  const error=()=>{if(root.isConnected)$('pay-note').textContent=tr('Payment unavailable. Try another method.','Pago no disponible. Prueba otro método.')}
  function appleHelp(error){
   const help=$('apple-help')
   if(!help||!appleMobile||!help.hidden)return
   help.hidden=false
   // A merchant registration failure follows the domain across browsers.
   if(/domain|registered|merchant/i.test(error?.message||'')){
    help.textContent=tr('Apple Pay is temporarily unavailable at Source Coco.','Apple Pay no está disponible en Source Coco por el momento.')
    return
   }
   if(!offerSafari||!q.ticket){
    help.textContent=tr('Apple Pay is unavailable here. Check your Wallet or choose another method.','Apple Pay no está disponible aquí. Revisa Wallet o elige otro método.')
    return
   }
   const link=location.origin+'/?lang='+language()+'#checkout='+q.ticket
   const open=document.createElement('a')
   open.href=link.replace(/^https:/,'x-safari-https:')
   open.textContent=tr('Apple Pay · Continue in Safari','Apple Pay · Continuar en Safari')
   const copy=document.createElement('button')
   copy.type='button'
   copy.textContent=tr('Copy private link for Safari','Copiar enlace privado para Safari')
   copy.onclick=async()=>{
    try{
     await navigator.clipboard.writeText(link)
     copy.textContent=tr('Copied · Paste in Safari','Copiado · Pégalo en Safari')
    }catch{
     const input=document.createElement('input')
     input.readOnly=true;input.value=link;input.setAttribute('aria-label',copy.textContent)
     copy.replaceWith(input);input.select()
    }
   }
   const note=document.createElement('p')
   note.textContent=tr('Your delivery is saved until the hold expires. Keep this link private.','Tu entrega se guarda hasta que venza la reserva. No compartas el enlace.')
   help.append(open,note,copy)
  }
  const methods={
   root,id:hold.id,error,
   pay:(type,token)=>{if(rev===revision)sendOrder(type,token)},
   remember:async()=>{
    if(rev!==revision||!hold||paying)return false
    if(Date.now()>=hold.expires){paymentError(Error('expired'));return false}
    try{
     const data=JSON.stringify({hold,s,amount:quote.amount})
     sessionStorage.setItem('sc-cash',data)
     setTimeout(()=>{try{if(sessionStorage.getItem('sc-cash')===data)sessionStorage.removeItem('sc-cash')}catch{}},hold.expires-Date.now())
     return true
    }catch{error();return false}
   },
   ready(key){
    if(rev!==revision)return
    if(key==='cash')$('cash-wallet').hidden=false
    if(key==='apple'){
     const button=root.querySelector('.apple')
     if(!window.CSS?.supports('-webkit-appearance','-apple-pay-button')){
      // Keep the tap on Apple's control so the native gesture is preserved.
      const custom=document.createElement('apple-pay-button')
      custom.setAttribute('buttonstyle','white')
      custom.setAttribute('type','buy')
      custom.setAttribute('locale',es()?'es-US':'en-US')
      custom.className='apple-web'
      custom.onclick=()=>{if(rev===revision)sendOrder('apple')}
      button.replaceWith(custom)
     }else button.hidden=false
    }
    if(key==='pay'){ready=true;enable()}
    if(key==='gift')root.querySelector('[data-action=gift]').disabled=false
   },
   unavailable(key,errorInfo){
    if(rev!==revision)return
    if(key==='apple')appleHelp(errorInfo)
    if(key==='gift'){$('by-gift').hidden=true;error()}
    if(key==='pay'){$('square-card').hidden=btn.hidden=true;error()}
   }
  }
  if(single){
   root.querySelector('[data-action=gift]').disabled=true
   $('by-gift').ontoggle=e=>{
    if(e.target.open&&gateway&&!e.target.dataset.loaded){e.target.dataset.loaded='1';gateway.gift()}
   }
  }
  try{
   const g=await attach(config,amount(),!s.plan,es(),methods)
   if(rev!==revision){g.destroy();return}
   gateway=g
   if($('by-gift')?.open)g.gift()
  }catch(e){
   if(rev!==revision)return
   if(!invoice)throw e
   $('by-gift').hidden=true
   methods.unavailable('apple')
   methods.unavailable('pay')
  }
 }catch(e){if(rev===revision)paymentError(e)}
}
function lock(value){
 paying=value
 disableNav(value)
 ask.inert=value
}
function finishOrder(r){
 if(!r.bills?.some(b=>b.status==='paid')||r.state!=='active')return false
 completed=hold.id
 hold=null
 s.batch=r.bills[0].id
 announced=false
 lock(false)
 nav(9)
 return true
}
function invoiceView(result){
 clearGateway()
 const job=result.invoice
 const link=job.state==='sent'&&job.url?.startsWith('https://')&&Date.now()<job.expires
 ask.inert=false
 ask.innerHTML=head(safe(result.bills[0].id),job.state==='processing'?tr('Payment processing','Pago en proceso'):job.state==='sent'?tr('Check your <i>inbox.</i>','Revisa tu <i>correo.</i>'):tr('Preparing your invoice…','Preparando tu factura…'))+
 '<p>'+safe(s.email)+'<br>'+(job.state==='processing'?tr('Delivery is confirmed when payment clears.','La entrega se confirma cuando se complete el pago.'):tr('Payment confirms your delivery. Pay within 30 minutes.','El pago confirma tu entrega. Paga en 30 minutos.'))+'</p>'+
 (link?'<a class="main" target="_blank" rel="noopener noreferrer" href="'+safe(job.url)+'">'+tr('Pay on Square · ','Pagar en Square · ')+money(amount())+arrow+'</a>':'')+
 '<button class="alt" data-action="check">'+tr('Check payment status','Consultar pago')+'</button> · <a class="alt" href="'+manageURL()+'">'+tr('My deliveries','Mis entregas')+'</a>'+(accountEnabled?' · '+accountLink():'')
}
async function reconcile(){
 if(!hold)return
 lock(true)
 try{
  const status=await api('status',{id:hold.id})
  if(finishOrder(status))return
  if(status.invoice&&status.state==='paying')return invoiceView(status)
  if(status.state==='failed'){lock(false);return paymentError(Error(quote?'declined':'expired'))}
 }catch{}
 ask.inert=false
 ask.innerHTML='<p>'+tr('Checking payment. Please don’t pay again.','Verificando el pago. No vuelvas a pagar.')+'</p>'+main(tr('Check status','Ver estado'),'check')+'<a class="alt" href="'+manageURL()+'">'+tr('My deliveries','Mis entregas')+'</a>'
}
async function sendOrder(type,token){
 if(!quote||paying||(!s.plan&&!$('consent')?.checked))return

 lock(true)
 let submitted=false
 try{
  s.method=type==='apple'?0:1
  if(type==='invoice'&&(/[\p{C}<>@\u2028\u2029]/u.test(s.company)||/https?:|www\./i.test(s.company))){
   lock(false)
   $('pay-note').textContent=tr('Enter a company name without links or email addresses.','Escribe una empresa sin enlaces ni correo.')
   return
  }
  if(type==='invoice'&&(!s.plan||config.mode!=='production'))throw Error('invalid')
  const source=type==='invoice'?undefined:config.mode==='fixture'?'test-ok':token||await gateway.token(type,s)
  try{sessionStorage.removeItem('sc-cash')}catch{}
  $('pay-note').textContent=tr('Confirming…','Confirmando…')
  const id=hold.id
  try{sessionStorage.setItem('source-last',id)}catch{}
  submitted=true
  const result=await api('pay',{id,method:type,data:{...orderData(),company:type==='invoice'?s.company:''},amount:quote.amount,next:quote.next,consent:s.plan?null:consentVersion,source})
  if(result.invoice&&result.state==='paying')return invoiceView(result)
  if(!finishOrder(result))await reconcile()
 }catch(e){
  if(!submitted){lock(false);$('pay-note').textContent=tr('Check your payment details.','Revisa los datos de pago.');return}
  if(!['expired','declined','setup','unavailable','consent','price_changed','slow','invalid','changed'].includes(e.message))return reconcile()
  lock(false);paymentError(e)
 }
}
const spanishNotes=`<button id="dismiss">Cerrar ×</button><small>Source Coco · Cuaderno</small><h2>En el <i>origen.</i></h2>
<details open><summary>01 · La cosecha</summary><p>Los cocos verdes viajan enteros desde Homestead en acero inoxidable. La opción fría lleva hielo y la natural viaja sin hielo. En la película se recogen tres cocos y se abre uno. El rendimiento varía.</p></details>
<details><summary>02 · El frasco</summary><p>Un frasco de vidrio Ball® de 64 onzas líquidas. Agua de coco fresca con potasio y magnesio, sin calentar ni procesar a alta presión.</p></details>
<details><summary>03 · La entrega</summary><p>El especialista prueba una muestra, filtra el agua con una malla de acero inoxidable y sella el frasco. Deja el frasco enjuagado para la próxima entrega.</p></details>
<details><summary>04 · Elite Reserve</summary><p>Una entrega semanal de 64 oz por $350 por frasco cada cuatro semanas hasta que canceles. Entrega única por $100 por frasco. Pulpa a $50 por entrega. Cancela en Mis entregas antes del próximo cobro. Las entregas pagadas se mantienen.</p></details>
<details><summary>05 · Atención</summary><p>Casa, gimnasio, estudio de yoga u oficina. Incluye la entrada o el muelle. Entregamos en Morningside, Edgewater, Wynwood, Downtown y Brickell.</p><p>concierge@sourcecoco.com</p></details>
<p>Fotografía aérea © Miami-Dade County | GIS Groups. <a href="https://gisweb.miamidade.gov/arcgis/rest/services/MapCache/MDCImagery_WebMercator/MapServer">Fuente</a></p>`
const book=$('book'),notes=book.innerHTML
function journal(receipt=false){
 book.innerHTML=receipt?'<button id="dismiss">'+tr('Close','Cerrar')+' ×</button><small>'+safe(s.batch)+'</small><h2>'+tr('Your <i>delivery.</i>','Tu <i>entrega.</i>')+'</h2>'+summary()+'<p>'+safe(s.name)+' · '+safe(s.address)+' '+safe(s.zip)+'<br>'+safe(s.entrance)+'</p><p>'+testNote()+tr('Keep your order code. Download your receipt or cancel renewal in My deliveries.','Guarda el código. Descarga tu recibo o cancela la renovación en Mis entregas.')+'</p><a class="main" href="'+manageURL()+'">'+tr('My deliveries & receipt','Mis entregas y recibo')+arrow+'</a>':(es()?spanishNotes:notes)
 if(accountEnabled)book.insertAdjacentHTML('beforeend','<p>'+accountLink()+'</p>')
 if(!receipt){
  book.insertAdjacentHTML('beforeend','<p><a href="/manage.html?lang='+language()+'">'+tr('My deliveries · Get a receipt or cancel renewal','Mis entregas · Recibo o cancelación')+'</a></p>')
  try{
   const last=sessionStorage.getItem('source-last')
   if(last&&/^[a-f0-9-]{36}$/.test(last))book.insertAdjacentHTML('beforeend','<p><a href="/manage.html?lang='+language()+'#'+last+'">'+tr('Check my latest order','Ver mi último pedido')+'</a></p>')
  }catch{}
 }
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
 confirmQueued=false
 if(next<=4&&hold){api('release',{id:hold.id}).catch(()=>{});hold=null}
 if(next===0)completed=null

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
 if(!(step===5&&delivery==='entrance')&&!ask.inert&&!reduced())ask.animate([{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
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
const flight=[['miami-4',cues.pick,0,'Homestead','Let us harvest']]
const harvest=()=>[
 ['pick',cues.walk-cues.pick,0,'Homestead','The harvest'],
 ['walk',cues.pack-cues.walk,0,'Homestead','Through the grove'],
 ['pack',packingDuration(s.cold),0,'Homestead',s.cold?'On ice':'Natural']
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
   if(age>=duration-(flying ? .081:model==='walk' ? .048:0))return chapter(index+1)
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
     if(model==='walk'){
       // Ramp in after the cushion catches the last fruit, then brake into the matched frame.
       const edge=Math.min(age,duration-age)
       const k=Math.max(0,Math.min(1,edge/.86))
       const speed=1+1.20*k*k*(3-2*k)
       score.follow(model,clock,speed)
       film.story(cues.walk+age,false,speed)
       return
     }
     score.follow(model,clock)
     if(model==='pack')film.pack(age)
     else if(model==='unfold')film.setup(age)
     else film.story(cues[model]+offset+age)
   }
 })
}
game.addEventListener('input',e=>{if(e.target.dataset.key==='email'&&profile&&e.target.value!==profile.email)s.company='';if(e.target.dataset.key)s[e.target.dataset.key]=e.target.value})
game.addEventListener('submit',e=>{
 e.preventDefault()
 const errors={}
 if(delivery==='address'&&s.address.trim().length<4)errors.address=tr('Add the street address or building name.','Escribe la dirección o el nombre del edificio.')
 if(delivery==='address'&&!validZip(s.zone,s.zip))errors.zip=tr('Check the ZIP code for ','Comprueba el código postal de ')+zones[s.zone]
 if(delivery==='contact'){
  if(s.name.trim().length<2)errors.name=tr('Enter a name with at least two characters.','El nombre debe tener al menos dos letras.')
  if(!/^1?\d{10}$/.test(s.phone.replace(/[\s()+.-]/g,'')))errors.phone=tr('Enter a US mobile number.','Escribe un celular de EE. UU.')
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email))errors.email=tr('Enter a valid email.','Escribe un correo válido.')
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
 if(delivery==='entrance'){confirmQueued=true;handoffStatus()}

})
game.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b)return
 const a=b.dataset.action,i=Number(b.dataset.i)
 if(a==='destination'){
   confirmQueued=false
   s.destination=i
   if(setupClock>=endOfTable)film.choose(i)
   handoffStatus()
   buttons()
   return
 }
 if(a==='zone'){score.start();refreshSound();s.zone=i;prefill();return travel(1,flight)}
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
 if(a==='time')return reserve(i)
 if(a==='dates')return nav(4)
 if(a==='reload')return draw(true)
 if(['pay','apple','gift','invoice'].includes(a))return sendOrder(a)
 if(a==='check')return reconcile()
 if(a==='yes'||a==='no'){s.extra=a==='yes';return nav(7)}
 if(a==='review'){payment='confirm';return nav(7)}
 if(a==='edit')return nav(6)
 if(a==='receipt')return journal(true)
 if(a==='again'){book.close();s=fresh();return nav(0)}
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
  payment='review'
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
   let resume
   try{
    resume=JSON.parse(sessionStorage.getItem('sc-cash'))
    sessionStorage.removeItem('sc-cash')
   }catch{}
   const safari=location.hash.startsWith('#checkout=')
   if(safari){
    const ticket=location.hash.slice(10)
    history.replaceState(null,'',location.pathname+location.search)
    try{resume=await api('resume',{ticket})}
    catch{
     draw()
     const status=document.createElement('p')
     status.setAttribute('role','alert')
     status.textContent=tr('This checkout link is unavailable. Return to the original tab or choose a new delivery.','Este enlace no está disponible. Vuelve a la pestaña original o elige una entrega nueva.')
     ask.prepend(status)
     return
    }
   }
   if((safari||params.has('cashreturn'))&&resume?.hold?.expires>Date.now()&&resume.s.plan===1){
    config=await api('config')
    s={...fresh(),...resume.s}
    hold=resume.hold
    if(amount()!==resume.amount)throw Error('changed')
    payment=safari?'review':'confirm'
    $('loading')?.remove()
    film.temperature(s.cold)
    document.body.dataset.temperature=s.cold?'cold':'natural'
    document.body.dataset.light=['morning','noon','evening'][s.time]
    nav(7)
    return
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
