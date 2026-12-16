import {fallback} from './cinema-fallback.js'
import {makeScore} from './score.js'
const score=makeScore()
import {makeSplice} from './splice.js'
import {addressAt,departureTime,arrivalTime} from './drive-path.js'
import {walkDuration,packedAt,endOfTable,lotsFor,rollAt,travelDelay,harvestAt,strokeGap} from './physics.js'
import {advanceService,portionAt,sampleStart,sealedAt} from './service.js'
import {floatUI,label} from './float.js'
import {Rig} from './motion.js'
const $=id=>document.getElementById(id)
const ask=$('ask'),overlay=$('overlay'),game=$('game'),canvas=$('models')
floatUI(overlay,game)
const media=makeSplice(canvas)
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const zones=['Morningside','Edgewater','Wynwood','Downtown','Brickell'],windows=['6–9 AM','12–3 PM','5–8 PM'],plans=['Elite Reserve','Single harvest']

const voiceLines=['Where in Miami shall we bring your harvest?','Shall we reserve four weekly harvests, or arrange a single delivery?','How many half gallons would you like at each delivery?','Where in Miami shall we meet you?','Which time of day suits you?','Whose name should we put on the delivery?','Would you like the fresh coconut meat as well?','Shall we reserve your harvest?','Your harvest begins.','Your selection is confirmed. No payment was taken.']
const arrow='<span class="arrow">⟶</span>', icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const money=c=>'$'+(c/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
let nextStop=0,step=0,ticket=0,sound=false,rig,seq=[],lastStep=0
const destinations=['Home','Gym','Yoga studio']
let setupClock=0,finishClock=0
const fresh=()=>({destination:0,plan:0,qty:1,zone:1,time:0,name:'',phone:'',address:'',entrance:'',extra:false,method:0,batch:''})
let delivery='address', payment='review', driveTime=departureTime
const deliveryTitles={
 address:'Where shall <i>we meet?</i>',
 contact:'Who should <i>we text?</i>',
 entrance:'Where will you <i>enjoy it?</i>'
}
function spokenPrompt(){
 if(step===5)return {address:'What is the street address?',contact:'May we have your name and mobile for the arrival text?',entrance:'Is this for home, the gym, or your yoga studio?'}[delivery]
 if(step===8)return 'From the palms of Homestead, to the heart of Miami.'
 if(step===7)return {review:'May we review your selection?',method:'Would you prefer Apple Pay or a card?',confirm:'Shall we complete your reservation?'}[payment]
 return voiceLines[step]
}
let s=fresh(),serviceTime=0,idleTime=0
const meatPrice=5000
const base=()=>[29999,9999][s.plan]*s.qty,amount=()=>base()+meatPrice*Number(s.extra),jars=()=>s.qty===1?'1 jar':s.qty+' jars'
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
function voice(text){
 if(!sound||!window.speechSynthesis)return
 speechSynthesis.cancel()
 const line=new SpeechSynthesisUtterance(text);line.lang='en-US';line.rate=.88;line.pitch=.95
 line.voice=speechSynthesis.getVoices().find(v=>/Samantha|Ava|Serena|Aria/.test(v.name))||null
 speechSynthesis.speak(line)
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
 $('left').setAttribute('aria-label',step===0?'About Source Coco':step===8?'Previous choice':step===9?'Receipt':'Back')
 $('where').textContent=step===0?'Miami, FL':step<4?'Homestead':zones[s.zone]
 $('progress').innerHTML=Array.from({length:9},(_,j)=>'<b class="'+(j===Math.min(step,8)?'active':'')+'"></b>').join('')
 $('index').textContent=step===8?'Skip':step===9?'Receipt':'Journal'

}
// Decisions 6, 7 and 9 share one service clock. Changing a selection
// swaps UI only. An early order cannot fast-forward the cocoman.
const phaseText={open:'Opening',collect:'Collecting',sample:'Pouring the sample',taste:'Taste check',strain:'Straining into glass',full:'Ready to seal',seal:'Sealing',sealed:'Sealed'}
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
  field.textContent=(['full','seal','sealed'].includes(phase)?'64 fl oz':'Coconut '+(n+1)+' of 3')+' · '+phaseText[phase]
 }
 if(confirmed){
  if(phase==='sealed'){
    finishClock+=delta
    rig.destination=s.destination
    rig.ending=finishClock
    field.textContent='64 fl oz · '+destinations[s.destination]
   }
   const finished=finishClock>=4.18
  game.classList.toggle('preparing',!finished)
  if(finished&&$('confirmation'))$('confirmation').hidden=false
 }
 const canvas=$('models')
 canvas.dataset.phase=phase
 canvas.dataset.coconut=String(n+1)
 canvas.dataset.fill=jarFill.toFixed(5)
 canvas.dataset.time=(serviceTime+idleTime).toFixed(3)
 if(rig.mode!=='bench'){
   // Macro coverage faces one consistent bank of curbside timber slats.
   rig.zone=4;rig.destination=0;rig.prepare('bench')
 }
 rig.destination=s.destination
 if(!media.present('bench',serviceTime,s,confirmed,finishClock))
   rig.show('bench',serviceTime,idleTime+finishClock)
}
function animate(update){
 const token=++ticket
 let last,age=0
 function tick(time){
  if(token!==ticket)return
  if(!document.hidden){
   if(!last||time-last>=(rig.soft?65:16)){
    const dt=last===undefined?0:media.delta(Math.min((time-last)*.001,.22))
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
 const confirm=ask.querySelector('form .main')
 const status=setupClock<endOfTable?'Setting the table…':rig.turn.busy?
    ['Returning home…','Moving to the gym…','Moving to the studio…'][s.destination]:''
 if(confirm.dataset.status===status)return
 confirm.dataset.status=status
 confirm.disabled=!!status
 if(status)confirm.textContent=status
 else confirm.innerHTML='Confirm handoff '+arrow
}
function beginDecision(){
 rig.cutting=false
 const service=[6,7,9].includes(step)
 game.dataset.decision=String(step)
 $('ritual').hidden=!service
 if(!service)delete $('ritual').dataset.key
 rig.zone=s.zone
 if(service){
   rig.destination=s.destination
   return animate((age,dt)=>serviceFrame(dt))
 }
 if(!(step===5&&delivery!=='entrance'&&driveTime<12&&s.qty===1))media.hide()
 if(step===5&&delivery==='entrance'){
   media.prime("open-0")
   rig.turn.reset(setupClock>=endOfTable?s.destination:0)
   rig.turn.choose(s.destination)
   handoffStatus()
   rig.prepare('unfold')
   return animate((age,dt)=>{
     setupClock+=dt
     score.follow(setupClock<endOfTable?'unfold':null,setupClock)
     if(setupClock>=endOfTable){
       if(reduced())rig.turn.reset(s.destination)
       else rig.turn.advance(Math.min(dt,setupClock-endOfTable))
     }
     if(!(s.qty===1&&s.zone===4&&setupClock<endOfTable&&media.clip('unfold',setupClock,'open-0'))){
       media.hide();rig.show('unfold',setupClock)
     }
     handoffStatus()
     canvas.dataset.time=setupClock.toFixed(2)
   })
 }
 if(step===2&&s.qty===1)media.prime('pick')
 if(step===4&&s.qty===1)media.prime('drive')
 const view=step===0?'bay':step<=4?'orchard':'drive'
 rig.prepare(view)
 animate((age,dt)=>{
  canvas.dataset.time=age.toFixed(2)
  if(view==='drive'&&driveTime<12)score.follow('drive',driveTime)
  else score.follow('miami-4',.28+age%1.56)
  if(view==='drive')driveTime+=dt
  const focus=step===2?1:0
  rig.focus+=(focus-rig.focus)*(1-Math.exp(-dt*4))
  if(view==='drive'){
    if(s.qty===1&&driveTime<12&&media.clip('drive',driveTime))return
    media.hide()
    rig.show(view,driveTime)
  }
  else {
    rig.lot=step===4?lotsFor(s.qty).at(-1):lotsFor(1)[0]
    rig.show(view,step===4?packedAt(rig.lot)+travelDelay+age:0)
  }
 })
}
function draw(){
 overlay.innerHTML=''
 ask.className=''
 top()
 game.className=step===0?'city':step===1?'plan':step===9?'finish':'steps'
 if(step===0){

  const locations=[[64,18],[69,32],[22,29],[61,46],[45,59]]
  locations.forEach(([x,y],i)=>floating(x,y,zones[i],'zone',i))
  ask.innerHTML='<small>Private harvest &nbsp; · &nbsp; South Florida</small><h1>Where in <i>Miami?</i></h1><p>Choose your neighborhood to begin.</p>'
 }else if(step===1){

  game.className='spatial choose'
  floating(27.5,60.5,'Elite Reserve · $299.99','plan',0)
  floating(76,61,'Single · $99.99','plan',1)
  ask.innerHTML=head('Your private harvest','Once or <i>weekly?</i>')+'<p>One 64 oz jar per delivery. Elite Reserve sets aside four weekly harvests for athletes and their families.</p><p class="fine">Morning priority · 6–9 AM</p>'
 }else if(step===2){
  floating(20,17,'Fewer','less');floating(80,18,'More','more');floating(50,17.5,s.qty+' × 64 fl oz')
  ask.innerHTML=head(plans[s.plan],'How many <i>jars?</i>')+main('Reserve '+jars()+' · '+money(base()))+'<p>64 fl oz per jar '+(s.plan?'':'each week for 4 weeks')+'</p>'
 }else if(step===4){

  floating(23,17,'6–9 AM','time',0)
  floating(77,19,'12–3 PM','time',1)
  floating(21.7,68.5,'5–8 PM','time',2)
  ask.innerHTML=head(zones[s.zone]+' · On ice','What <i>time?</i>')+'<p>'+(s.plan?'Choose a delivery window.':'Your morning window has priority.')+'</p>'
 }else if(step===5){

  ask.className='delivery'
  if(delivery==='entrance'){
    destinations.forEach((name,i)=>floating([18,48,79][i],i===1?20:17,name,'destination',i))
    buttons()
  }
  const fields={
   address:[['address','Street address · Building or unit','1200 Sample Ave']],
   contact:[['name','Full name','Alex Rivera'],['phone','Mobile for arrival texts','305 555 0100']],
   entrance:[['entrance','Handoff instructions · Optional','Main entrance']]
  }
  const inputs=fields[delivery].map(([key,label,example])=>
    `<label>${label}<input ${key==='entrance'?'':'required'} type="${key==='phone'?'tel':'text'}" data-key="${key}" maxlength="120" value="${safe(s[key])}" placeholder="${example}"></label>`
  ).join('')
  ask.innerHTML=head(zones[s.zone]+' · '+windows[s.time],deliveryTitles[delivery])+
   `<form novalidate autocomplete="off" class="actions"><div class="fields">${inputs}</div>
    <div class="warning" role="alert">Preview only · Use sample details</div>
    <button class="main">${delivery==='entrance'?'Confirm handoff':'Continue'} ${arrow}</button></form>`
 }else if(step===6){

  floating(26,84,'Keep coconut meat · +'+money(meatPrice),'yes')
  floating(74,84,'Just the water','no')
  ask.innerHTML=head('One addition · 8 oz','Fresh <i>coconut meat?</i>')
 }else if(step===7){

  ask.className='payment'
  overlay.insertAdjacentHTML('beforeend','<div class="invoice">'+summary()+'</div>')
  if(payment==='review'){
   ask.innerHTML=head('Your selection','Review <i>your harvest.</i>')+main('Continue · '+money(amount()),'review')+'<button class="alt" data-action="edit">Edit coconut meat</button>'
  }else if(payment==='method'){
   floating(27,81,'Apple Pay','method',0)
   floating(75,81,'Card','method',1)
   ask.innerHTML='<p class="fine">Choose a payment method for this preview.</p>'
  }else{
   ask.innerHTML=head(s.method?'Card':'Apple Pay','Confirm <i>your order?</i>')+main('Place demo order · '+money(amount()),'order')+'<p class="fine">No payment, SMS or reservation will be sent.</p>'
  }
 }else if(step===9){

  ask.className='done'
  ask.innerHTML='<div id="confirmation" hidden>'+head('Preview &nbsp; '+s.batch,'Sealed for <i>'+safe((s.name.split(' ')[0]||'you').slice(0,15))+'.</i>')+'<p>'+zones[s.zone]+' &nbsp; · &nbsp; '+windows[s.time]+' &nbsp; · &nbsp; '+money(amount())+'</p></div><div class="pending">Demo order confirmed · '+money(amount())+'</div>'+main('View confirmation','receipt')+'<button class="alt" data-action="again">Order another</button>'
 }
 buttons()
 if(step!==8)beginDecision()
}
function summary(){
 return `<div class="summary"><div><span>${s.qty} × ${plans[s.plan]}</span><span>${money(base())}</span></div><div><span>${zones[s.zone]} · ${destinations[s.destination]} · ${windows[s.time]}</span><span>Courier free</span></div>${s.extra?'<div><span>Coconut meat · 8 oz</span><span>' + money(meatPrice) + '</span></div>':''}<div><span>Total</span><span>${money(amount())}</span></div></div>`
}
const book=$('book'),notes=book.innerHTML
function journal(receipt=false){
 book.innerHTML=receipt?`<button id="dismiss">Close ×</button><small>Preview · ${s.batch}</small><h2>Delivery <i>details.</i></h2>${summary()}<p>${safe(s.name)} · ${safe(s.address)} · ${safe(s.entrance||'Main entrance')}<br>${s.method?'Card':'Apple Pay'} · ${jars()} per delivery</p><p>In service, the courier would text ${safe(s.phone)} on arrival. Leave your rinsed jar for the next collection.</p>${s.plan?'':'<p>Reply by text to pause, skip a week or change your delivery time or address.</p>'}<p>Demo only. No order, charge or message was sent.</p><button class="main" data-action="again">Order another →</button>`:notes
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
 if(![6,7,9].includes(next)&&!(next===5&&delivery!=='entrance'&&driveTime<12&&s.qty===1))media.hide()
 if(next===0)rig.focus=0
 if(next<6){serviceTime=0;idleTime=0}
 if(next!==9){finishClock=0;rig.ending=0}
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
 if(!reduced())ask.animate([{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
 voice(spokenPrompt())
}
function travel(stop,shots){
 $('ritual').hidden=true
 nextStop=stop
 lastStep=step
 seq=shots
 step=8
 top()
 chapter(0)
}
function checkout(){
 s.batch='#SC-MIA-'+crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4,'0').toUpperCase()
 nav(9)
}
const flight=[
 ['bay',4.65,0,'Miami','Southbound'],
 ['orchard',2.72,-2.72,'Homestead','The grove'],
 ['crown',3,0,'Homestead','The bunch']
]
const harvest=()=>lotsFor(rig.limited?1:s.qty).flatMap(lot=>[
 ['orchard',lot.offset+rollAt,-lot.offset,'Homestead','The harvest',lot],
 ['orchard',walkDuration,rollAt,'Homestead','Through the grove'],
 ['orchard',packedAt(lot)-6.5,6.5+travelDelay,'Homestead','On ice']
])
function route(duration=addressAt){
 driveTime=duration
 return [['drive',duration,0,zones[s.zone],'From Homestead']]
}
function approachCurb(){
 // With autofill, both forms can finish before the truck reaches the city.
 // Continue from the last visible position before pulling into the curb.
 const from=driveTime
 driveTime=Math.max(departureTime,from)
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
 const [model,duration,offset,location,caption,pick]=seq[index]
 if(pick)rig.lot=pick
 if(nextStop===1)rig.lot=lotsFor(1)[0]
 rig.cutting=!!pick
 fadeMenu()
 delete game.dataset.decision
 game.className='journey'
 ask.className=''
 overlay.innerHTML=''
 ask.innerHTML='<small>'+caption+'</small>'
 if(!reduced())ask.animate([{opacity:0},{opacity:1}],{duration:320})
 $('where').textContent=location
 rig.zone=s.zone
 if(model==='orchard'&&nextStop===1)rig.focus=0
 if(model==='arrival')rig.approachAt=driveTime
 if(model!=='crown'&&rig.mode!==model)rig.prepare(model)
 animate((age)=>{
   const soundKey=nextStop===1?(model==='bay'?'miami-4':model==='orchard'?'grove':'crown'):pick?'pick':model==='orchard'?(caption==='On ice'?'pack':'walk'):model
   const where=model==='drive'?offset+age:age
   score.follow(model==='drive'&&where>12?null:soundKey,pick&&age<duration-1.06?age%(3*strokeGap):pick?age-pick.offset:where)
   if(age>=duration){
     if(model==='orchard'&&caption==='On ice'&&nextStop===6)rig.show(model,offset+duration)
     return chapter(index+1)
   }
   if(model==='orchard'&&caption==='On ice'){
     const elapsed=age-2.84, total=rig.lot.extra+3
     const label=elapsed<0?'Into the cooler':elapsed>=.8*total?'Securing the lid':
       elapsed%2.4<.49?'Into the cooler':'Pebble ice'
     if(ask.firstChild?.textContent!==label)ask.firstChild.textContent=label
   }
   if(pick){
     const cut=1+pick.start+Math.max(0,Math.min(2+pick.extra,Math.floor((age-harvestAt+strokeGap-.427)/strokeGap)))
     const label=rig.limited?'The harvest':'Coconut '+cut+' of '+pick.total
     if(ask.firstChild?.textContent!==label)ask.firstChild.textContent=label
   }
   const delta=model==='orchard'&&duration===walkDuration?age*(6.5-2.61)/walkDuration:age
   if(model==='crown'){
     if(rig.limited){rig.show('crown',age);return}
     if(!media.clip('crown',age)){
       rig.focus=Math.sin(Math.PI*age/3)**2;rig.show('orchard',0)
     }
     return
   }
   if(nextStop===1&&media.present(model,offset+delta,s))return
   if(s.qty===1){
     const cut=pick?'pick':model==='orchard'?(caption==='On ice'?'pack':'walk'):model
     const after={pick:'walk',walk:'pack',pack:'drive',arrival:'unfold'}
     const match=model==='orchard'||(model==='drive'&&offset+age<12)||
        (s.zone===4&&(model==='unfold'||(model==='arrival'&&Math.abs(driveTime-12)<.15)))
     if(nextStop!==1&&match&&media.clip(cut,model==='drive'?offset+age:age,after[cut]))return
   }
   media.hide()
   rig.show(model,offset+delta)
 })
}
game.addEventListener('input',e=>{if(e.target.dataset.key)s[e.target.dataset.key]=e.target.value})
game.addEventListener('submit',e=>{
 e.preventDefault()
 const errors={}
 if(delivery==='address'&&s.address.trim().length<4)errors.address='Add the street address or building name.'
 if(delivery==='contact'){
  if(s.name.trim().length<2)errors.name='Enter a name with at least two characters.'
  if(s.phone.trim().length<7||s.phone.replace(/\D/g,'').length<3)errors.phone='Use seven characters with at least three digits.'
 }
 const key=Object.keys(errors)[0]
 if(key){
  ask.querySelector('.warning').textContent=errors[key]
  ask.querySelector('[data-key='+key+']').focus()
  return
 }
 if(delivery==='address'){delivery='contact';return nav(5)}
 if(delivery==='contact'){
  s.name=s.name.trim()
  delivery='entrance';setupClock=0
  return approachCurb()
 }
 if(setupClock>=endOfTable&&!rig.turn.busy)return nav(6)

})
game.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b)return
 const a=b.dataset.action,i=Number(b.dataset.i)
 if(a==='destination'){
   s.destination=i
   rig.turn.choose(i)
   handoffStatus()
   buttons()
   return
 }
 if(a==='zone'){s.zone=i;media.prime("miami-"+i);return travel(1,flight)}
 if(a==='plan'){s.plan=i;s.qty=1;return nav(2)}
 if(a==='less'||a==='more'){
  s.qty=Math.min(12,Math.max(1,s.qty+(a==='less'?-1:1)))
  overlay.querySelector('div.tag').textContent=s.qty+' × 64 fl oz'
  ask.querySelector('.main').firstChild.nodeValue='Reserve '+jars()+' · '+money(base())
  buttons()
  if(e.detail===0&&b.disabled)overlay.querySelector('button:enabled')?.focus()
  return
 }
 if(a==='next'&&step===2){
  return travel(4,harvest())
 }
 if(a==='time'){s.time=i;return travel(5,route())}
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
 if(step===4)return nav(2)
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
$('sound').onclick=()=>{sound=!sound;score.enable(sound);$('sound').setAttribute('aria-pressed',sound);$('sound').setAttribute('aria-label',sound?'Mute sound and voice':'Enable sound and voice');if(sound)voice(spokenPrompt());else window.speechSynthesis?.cancel()}

async function start(){
 try{
   try{
     if(!window.WebGL2RenderingContext||!canvas.getContext('webgl2',{powerPreference:'high-performance',alpha:true,antialias:false}))throw new Error('WebGL 2 unavailable')
     rig=await Rig.load(canvas,game)
   }catch(err){
     console.warn('Using the filmed chapters',err.message)
     rig=fallback(canvas)
   }
   new ResizeObserver(()=>rig.resize()).observe(document.body)
   $('loading').remove()
   game.hidden=false
   rig.resize()
   const preview=new URLSearchParams(location.search).get('scene')
   if(preview==='seal'){
     s={...fresh(),name:'Alex',zone:4,plan:1};serviceTime=sealedAt-3
     return checkout()
   }
   if(preview==='flight'){
     s.zone=1
     media.prime('miami-1')
     return travel(1,flight)
   }
   if(preview==='sample'&&!rig.limited){
     // Dedicated one-pass review, independent of order state and media decoders.
     game.hidden=true
     rig.zone=4
     rig.lot=lotsFor(1)[0]
     rig.prepare('bench')
     const panel=document.createElement('div')
     panel.id='reviewBar'
     panel.innerHTML='<button id="toggle" aria-label="Pause">Ⅱ</button><input aria-label="Preparation timeline" type="range" id="scrub" min="0" step=".01"><button id="again">Replay</button>'
     document.body.appendChild(panel)
     const scrub=$('scrub'),toggle=$('toggle')
     let t=sampleStart,playing=true,paint=true
     scrub.max=sealedAt
     const play=on=>{
       playing=on
       toggle.textContent=on?'Ⅱ':'▶'
       toggle.setAttribute('aria-label',on?'Pause':'Play')
     }
     toggle.onclick=()=>{if(t>=sealedAt)t=sampleStart;play(!playing)}
     $('again').onclick=()=>{t=sampleStart;play(true)}
     scrub.oninput=()=>{play(false);t=+scrub.value;paint=true}
     window.addEventListener('resize',()=>{paint=true})
     return animate((age,dt)=>{
       if(!playing&&!paint)return
       t=Math.min(sealedAt,t+(playing?dt:0))
       rig.show('bench',t)
       const state=portionAt(t)
       canvas.dataset.phase=state.phase
       canvas.dataset.coconut=state.n+1
       scrub.value=t;paint=false
       if(t>=sealedAt)play(false)
     })
   }
   if(['grove','harvest','packing','drive','curbside','taste','transfer','handoff','places','home','gym','yoga'].includes(preview)){
     s={...fresh(),zone:4,plan:1,address:'1200 Sample Ave',name:'Alex',phone:'305 555 0100'}
     if(preview==='packing'){
       s.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get('qty'))||3)))
       rig.lot=lotsFor(s.qty).at(-1)
       return travel(4,harvest().slice(-1))
     }
     if(preview==='harvest'){
       s.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get('qty'))||1)))
       step=2;rig.focus=1
       return travel(4,harvest())
     }
     if(['home','gym','yoga'].includes(preview)){
       s.destination=['home','gym','yoga'].indexOf(preview)
       serviceTime=sealedAt-3
       return checkout()
     }
     if(preview==='places'){delivery='entrance';setupClock=endOfTable;return nav(5)}
     if(preview==='handoff'){delivery='entrance';return travel(5,arrival().slice(0,1))}
     if(preview==='transfer'){
       delivery='entrance'
       rig.lot=lotsFor(1)[0]
       return travel(6,[...harvest().slice(-2),...route(departureTime),...arrival()])
     }
     if(preview==='taste'){delivery='entrance';serviceTime=sampleStart;return nav(6)}
     if(preview==='curbside'){delivery='entrance';return travel(6,arrival())}
     if(preview==='drive')return travel(5,route())
     return nav(1)
   }
   draw()
 }catch(error){
   console.error(error)
   game.hidden=true
   const message=document.createElement('section')
   message.id='failure'
   message.innerHTML='<h2>Source <i>Coco</i></h2><p>The interactive experience needs WebGL 2.</p><button>Try again</button><a href="journey.mp4">Open the full film</a>'
   message.querySelector('button').onclick=()=>location.reload()
   $('loading')?.remove()
   document.body.append(message)
 }
}
canvas.addEventListener('webglcontextlost',e=>e.preventDefault())
canvas.addEventListener('webglcontextrestored',()=>rig?.resize())
start()
