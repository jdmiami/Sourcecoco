import {api,dayLabel} from './order-client.js'
import {zones,windows,destinations,miami,dayCap} from '../commerce/rules.mjs'
const $=id=>document.getElementById(id)
const staff=location.pathname.includes('dispatch')
let es=(new URLSearchParams(location.search).get('lang')||navigator.language).startsWith('es')
const t=(en,sp)=>es?sp:en
const safe=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const money=n=>'$'+(n/100).toFixed(2)
const date=d=>dayLabel(d,es?'es':'en')+' '+d.slice(0,4)
let id=location.hash.slice(1)
let config
const status=x=>es?({Paid:'Pagado',Scheduled:'Programada',Harvesting:'En cosecha','En route':'En camino',Arrived:'En destino',Delivered:'Entregada',Canceled:'Cancelada',paid:'Pagado',pending:'Pendiente',refunded:'Reembolsado',failed:'Fallido',partial:'Reembolso parcial',refunding:'Reembolso pendiente'})[x]||x:x
function fail(e){
 $('error').textContent=({forbidden:'Staff access required.',stop_first:'Cancel renewal before refunding.',unavailable:'That window is taken, or the day is full or closed.',delivered:'Already delivered.'})[e.message]||t('Unable to complete this request. Check your link or try again shortly.','No se pudo completar la solicitud. Revisa tu enlace o intenta de nuevo.')
}
async function show(cancel=false){
 $('error').textContent=''
 document.documentElement.lang=es?'es':'en'
 $('language').textContent=t('Español','English')
 $('heading').innerHTML=t('My <i>deliveries.</i>','Mis <i>entregas.</i>')
 $('mode').textContent=config.mode==='production'?'':t('Test only · No charges or deliveries','Prueba · Sin cargos ni entregas')
 if(!id){
  $('list').innerHTML='<form id="lookup"><article><p>'+t('Use your confirmation code and checkout email to get a receipt, view deliveries or cancel renewal.','Usa el código de confirmación y el correo de compra para descargar el recibo, ver entregas o cancelar la renovación.')+'</p><label>'+t('Order code','Código de pedido')+'<br><input id="code" required maxlength="27" placeholder="SC-MIA-…" style="width:100%"></label><p><label>'+t('Order email','Correo del pedido')+'<br><input id="email" type="email" autocomplete="email" required style="width:100%"></label></p><button class="primary">'+t('My deliveries','Mis entregas')+'</button></article></form>'
  $('lookup').onsubmit=async e=>{
   e.preventDefault()
   try{
    const r=await api('recover',{code:$('code').value,email:$('email').value})
    id=r.id
    history.replaceState(null,'','#'+id)
    await show()
   }catch(e){fail(e)}
  }
  return
 }
 const r=await api(cancel?'cancel':'status',{id,confirm:cancel})
 const b=r.bills[0]
 let line=''
 if(r.next&&r.state==='active')line=t('Next charge of ','Próximo cobro de ')+money(b.amount)+' · '+date(r.next)+'<p>'+t('Renews every four weeks until canceled. Cancel before the charge date, Miami time. Your paid deliveries stay scheduled.','Renovación cada cuatro semanas. Cancela antes de la fecha de cobro, hora de Miami. Las entregas pagadas se mantienen.')+'</p><button id="cancel">'+t('Cancel renewal','Cancelar renovación')+'</button>'
 if(r.state==='stopped')line=t('Renewal canceled. Your paid deliveries stay scheduled.','Renovación cancelada. Se mantienen las entregas pagadas.')
 if(r.state==='failed')line=t('Payment failed. No further charges are scheduled.','El pago falló. No hay más cargos programados.')
 if(r.state==='paying')line=t('Checking your payment. Please don’t pay again.','Verificando el pago. No realices otro pago.')
 if(r.invoice){
  line=r.invoice.state==='processing'?t('Payment is processing. Do not pay again.','Pago en proceso. No vuelvas a pagar.'):t('Check your inbox for the Square invoice. Payment confirms delivery.','Busca la factura de Square en tu correo. El pago confirma la entrega.')
  if(r.invoice.url?.startsWith('https://')&&Date.now()<r.invoice.expires)line+='<p><a rel="noreferrer" href="'+safe(r.invoice.url)+'">'+t('Open invoice','Abrir factura')+'</a></p>'
 }
 $('list').innerHTML=(line?'<article>'+line+'</article>':'')+r.bills.map(b=>{
  const link=b.receipt?.startsWith('https://')?'<a rel="noreferrer" href="'+safe(b.receipt)+'">'+t('Square receipt','Recibo de Square')+'</a>':''
  const stops=r.stops.filter(x=>x.bill===b.id)
  return '<article><small>'+safe(b.id)+'</small><h2>'+money(b.amount)+' · '+safe(status(b.status))+'</h2>'+link+'<ul>'+stops.map(x=>'<li><span>'+date(x.day)+' · '+windows[x.slot]+'</span><strong>'+safe(status(x.state))+'</strong></li>').join('')+'</ul></article>'
 }).join('')+'<p>'+t('Miami time · Keep this private link for your records.','Hora de Miami · Guarda este enlace privado.')+'</p><button class="primary" id="save">'+t('Save receipt & private link','Guardar recibo y enlace privado')+'</button> <button id="refresh">'+t('Refresh','Actualizar')+'</button> · <a href="mailto:concierge@sourcecoco.com">Concierge</a>'
 $('save').hidden=!r.bills.some(x=>x.status==='paid')
 $('save').onclick=()=>{
  const text=['Source Coco · Miami', $('list').innerText.split($('save').innerText)[0], ...r.bills.map(x=>x.receipt||''), t('Private link for delivery details and cancellation','Enlace privado de entregas y cancelación'),location.href].join('\n')
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=url
  a.download=(b?.id||'Source-Coco')+'.txt'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 if($('cancel'))$('cancel').onclick=async()=>{
   if(!confirm(t('Stop automatic billing? Your paid deliveries stay scheduled.','¿Cancelar los cobros automáticos? Se mantienen las entregas pagadas.')))return
   $('cancel').disabled=true
   try{await show(true)}catch(e){fail(e);if($('cancel'))$('cancel').disabled=false}
 }
 $('refresh').onclick=()=>show().catch(fail)
}
const states=['Paid','Scheduled','Harvesting','En route','Arrived','Delivered']
function dispatch(){
 $('language').hidden=true
 $('heading').innerHTML='Miami <i>dispatch.</i>'
 const test=config.mode==='fixture'
 $('mode').textContent=test?'Preview · Sample orders only':config.mode==='sandbox'?'Square Sandbox':''
 $('access').innerHTML=(test?'':'<input type="password" id="key" placeholder="Staff key" aria-label="Staff key" autocomplete="off">')+
  '<input id="date" type="date" aria-label="Delivery date" value="'+miami(Date.now()).slice(0,10)+'"><button id="go" class="primary">Deliveries</button><button id="week">Calendar</button><button id="issues">Exceptions</button>'
 const call=(action,params)=>api('staff',{action,...params},$('key')?.value)
 async function load(issues=false){
  $('error').textContent=''
  $('list').innerHTML=''
  const rows=await call(issues?'exceptions':'list',{day:$('date').value})
  if(issues){
   $('list').innerHTML=rows.map(r=>'<article>'+safe(r.id)+' · '+safe(r.status)+' · '+money(r.amount)+' · '+safe(r.notice)+'</article>').join('')||'No exceptions'
   return
  }
  const live=rows.filter(r=>r.state!=='Canceled').length
  $('list').innerHTML='<p>'+live+' of '+dayCap+' deliveries · Miami time'+(live>dayCap?' · <strong>Over the limit. Move '+(live-dayCap)+'.</strong>':'')+'</p>'
  for(const r of rows){
   const d=JSON.parse(r.details)
   const el=document.createElement('article')
   $('list').appendChild(el)
   const next=states[states.indexOf(r.state)+1]
   el.innerHTML='<small>'+windows[r.slot]+' · '+zones[d.zone]+' · '+safe(r.state)+'</small><h2>'+safe(d.name)+'</h2>'+
    '<p>'+safe(d.address)+' '+safe(d.zip)+' · '+destinations[d.destination]+'<br>'+safe(d.entrance)+'<br>'+safe(d.phone)+' · '+safe(d.email)+'</p>'+
    '<strong>'+d.qty+' × 64 oz · '+(d.cold?'Cold Reserve':'Natural')+(d.extra?' · 8 oz meat':'')+'</strong><p>'+safe(r.bill)+' · '+money(r.amount)+' · '+safe(r.status)+'<br>'+(d.plan?'Single':'Elite Reserve · '+safe(r.subscription))+'</p>'
   if(r.status!=='paid')continue
   function action(label,fn,question){
    const btn=document.createElement('button')
    el.append(' ',btn)
    btn.textContent=label
    btn.onclick=async()=>{
     if(question&&!confirm(question))return
     btn.disabled=true
     try{await fn();await load()}catch(e){fail(e);btn.disabled=false;$('error').scrollIntoView()}
    }
   }
   if(next)action('Mark '+next,()=>call('state',{id:r.id,state:next}))
   if(['Paid','Scheduled'].includes(r.state)){
    const pick=document.createElement('button')
    pick.textContent='Move stop'
    el.append(document.createElement('hr'),pick)
    // Offer only windows that are still open, so a move can't overfill a day.
    pick.onclick=async()=>{
     pick.disabled=true
     try{
      const open=await call('openings',{id:r.id})
      const to=document.createElement('select')
      to.ariaLabel='New date and time'
      to.innerHTML=open.flatMap(x=>x.slots.filter(i=>x.day!==r.day||i!==r.slot).map(i=>'<option value="'+x.day+' '+i+'">'+dayLabel(x.day,'en')+' · '+windows[i]+'</option>')).join('')
      if(!to.options.length){pick.textContent='No open windows';return}
      pick.replaceWith(to)
      const go=document.createElement('button')
      go.textContent='Confirm move'
      to.after(' ',go)
      go.onclick=async()=>{
       go.disabled=true
       const [day,slot]=to.value.split(' ')
       try{await call('move',{id:r.id,day,slot:+slot});await load()}catch(e){fail(e);go.disabled=false;$('error').scrollIntoView()}
      }
     }catch(e){fail(e);pick.disabled=false;$('error').scrollIntoView()}
    }
   }
   const jars=document.createElement('input')
   jars.type='number';jars.min=0;jars.max=100;jars.value=r.jars_returned;jars.ariaLabel='Jars returned'
   el.append(document.createElement('hr'),jars)
   action('Save jars returned',()=>call('jars',{id:r.id,returned:+jars.value}))
   el.append(document.createElement('hr'))
   if(!d.plan&&r.subscription==='active')action('Cancel renewal',()=>call('cancel',{id:r.reservation}),'Stop all future charges?')
   else if(r.state!=='Delivered')action('Refund batch',()=>call('refund',{id:r.bill}),'Refund the entire '+money(r.amount)+' payment and cancel all deliveries on this bill?')
  }
 }
 async function week(){
  $('error').textContent=''
  const today=miami(Date.now()).slice(0,10)
  const days=await call('calendar',{day:$('date').value})
  $('list').innerHTML=''
  for(const d of days){
   const used=d.stops.length+d.held.length
   const el=document.createElement('article')
   $('list').appendChild(el)
   el.innerHTML='<small>'+(d.closed?'Closed':used>d.limit?'Over the limit':d.day<=today?(d.day===today?'Today':'Past'):used===d.limit?'Full':(d.limit-used)+' open')+'</small><h2>'+dayLabel(d.day,'en')+' · '+used+' of '+d.limit+'</h2>'+
    (d.closed&&used?'<p><strong>Move '+(used===1?'this booking':'these bookings')+'. The day is closed.</strong></p>':'')+
    '<ul>'+windows.map((w,i)=>{
     const names=d.stops.filter(s=>s.slot===i).map(s=>safe(s.name)+' · '+zones[s.zone]+' · '+s.qty+' × 64 oz · '+safe(s.state))
     const lines=[...names,...d.held.filter(x=>x===i).map(()=>'Reserved, not paid yet')]
     return '<li><span>'+w+'</span><span>'+(lines.join('<br>')||(d.closed?'Closed':'Open'))+'</span></li>'
    }).join('')+'</ul>'
   const add=(label,fn)=>{
    const b=document.createElement('button')
    b.textContent=label
    b.onclick=async()=>{b.disabled=true;try{await fn()}catch(e){fail(e);b.disabled=false;$('error').scrollIntoView()}}
    el.append(b,' ')
   }
   if(d.stops.length)add('See deliveries',()=>{$('date').value=d.day;return load()})
   if(d.day>=today)add(d.closed?'Reopen day':'Close day',async()=>{
    if(!d.closed&&!confirm('Take no new deliveries on '+dayLabel(d.day,'en')+'?'+(used?' '+used+' already booked will stay until you move them.':'')))return week()
    await call(d.closed?'open':'close',{day:d.day})
    await week()
   })
  }
 }
 if(config.mode==='production'){
  $('access').insertAdjacentHTML('afterend','<details><summary>Apple Pay · www.sourcecoco.com</summary><p>Registering this domain means you agree to the <a href="https://developer.apple.com/terms/apple-pay-web" target="_blank" rel="noopener">Apple Pay Platform Web Merchant Terms</a>. Only the authorized merchant should proceed.</p><button id="appleDomain">Agree and register www.sourcecoco.com</button><p id="appleStatus" role="status"></p></details>')
  $('appleDomain').onclick=async()=>{
   if(!$('key').value){$('key').focus();return}
   if(!confirm('Accept the Apple Pay Platform Web Merchant Terms for Source Coco and register www.sourcecoco.com?'))return
   $('appleDomain').disabled=true
   try{
    const r=await call('registerApple',{appleTerms:'www.sourcecoco.com'})
    $('appleStatus').textContent='Apple Pay · '+r.status
   }catch(e){fail(e);$('appleDomain').disabled=false}
  }
 }
 $('go').onclick=$('date').onchange=()=>load().catch(fail)
 $('week').onclick=()=>week().catch(fail)
 $('issues').onclick=()=>load(true).catch(fail)
 if(test)load().catch(fail)
}
$('language').onclick=()=>{es=!es;show().catch(fail)}
api('config').then(c=>{config=c;return staff?dispatch():show()}).catch(fail)
