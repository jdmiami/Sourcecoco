import {api,dayLabel} from './order-client.js'
import {windows,add} from '../commerce/rules.mjs'
const $=id=>document.getElementById(id)
const lang=new URLSearchParams(location.search).get('lang')||navigator.language
const es=lang.startsWith('es'),t=(a,b)=>es?b:a,locale=t('en','es')
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const money=n=>(n/100).toLocaleString('en-US',{style:'currency',currency:'USD'})
const call=(op,data={})=>api('account',{op,lang:locale,...data})
const panel=$('panel')
let bills=[],challenge,busy=false,providers
document.documentElement.lang=locale
document.title=t('My account','Mi cuenta')+' · Source Coco'
$('film').textContent=t('Back to the film','Volver al inicio')
$('guest').textContent=t('Find a guest order','Buscar pedido sin cuenta')
$('guest').href+='?lang='+locale
$('lang').textContent=t('Español','English')
$('lang').onclick=()=>location.replace('?lang='+t('es','en'))
$('exit').textContent=t('Sign out','Salir')
const video=document.querySelector('video')
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)video.play().catch(()=>{})
function notify(text='',error=false){
 $('message').textContent=text
 $('message').className=error?'error':''
}
function show(html,account=false){
 document.body.classList.toggle('account',account)
 $('exit').hidden=!account
 panel.innerHTML=html
}
const errors={
 slow:t('Too many attempts. Try again in ten minutes.','Demasiados intentos. Inténtalo en diez minutos.'),
 mail:t('We couldn’t send the code. Try again shortly.','No pudimos enviar el código. Inténtalo más tarde.'),
 invalid_code:t('Check all six digits or request a new code.','Revisa los seis dígitos o solicita un código nuevo.'),
 invalid:t('Check the fields and try again. Use a US mobile number and ZIP code.','Revisa los datos. Usa un teléfono y código postal de EE. UU.'),
 closed:t('This invoice is no longer editable. Refresh your history.','Ya no puedes editar esta factura. Actualiza el historial.'),
 changed:t('This invoice has changed. Please refresh.','La factura ha cambiado. Actualiza el historial.'),
 identity:t('Sign in again or use your email.','Vuelve a iniciar sesión o usa tu correo.')
}
async function run(fn){
 if(busy)return
 busy=true
 notify()
 panel.inert=true
 panel.setAttribute('aria-busy','true')
 $('exit').disabled=true
 try{await fn()}catch(e){
  if(e.message==='signin'){login();notify(t('Sign in again to continue.','Vuelve a iniciar sesión para continuar.'),true)}
  else notify(errors[e.message]||t('Couldn’t connect. Please try again.','Error de conexión. Inténtalo de nuevo.'),true)
 }finally{
  busy=false
  panel.inert=false
  panel.setAttribute('aria-busy','false')
  $('exit').disabled=false
 }
}
const formData=f=>Object.fromEntries(new FormData(f))
const field=(label,name,value='',auto='off',type='text',attrs='')=>`<label>${label}<input type="${type}" name="${name}" autocomplete="${auto}" value="${escape(value)}" maxlength="${name==='company'?80:name==='zip'?5:150}" ${attrs}></label>`
const submit=text=>`<button class="primary">${text}</button>`
async function start(data){
 challenge=await call('start',data)
 show(`<h1>${t('Check your <i>inbox.</i>','Revisa tu <i>correo.</i>')}</h1>
 <p>${t('Enter the six digits we sent to','Introduce los seis dígitos que enviamos a')} ${escape(data.email||t('your verified email','tu correo verificado'))}. ${t('Your code expires in 10 minutes.','Tu código vence en 10 minutos.')}</p>
 <form id="verify"><label>${t('Verification code','Código de verificación')}<input name="code" inputmode="numeric" autocomplete="one-time-code" required pattern="[0-9]{6}" maxlength="6"></label>
 ${submit(t('Verify & sign in','Verificar y entrar'))}</form>
 <div class="row"><button id="back">${t('Start over','Volver')}</button>${data.email?'<button id="resend">'+t('Send a new code','Enviar otro código')+'</button>':''}</div>`)
 $('verify').onsubmit=e=>{
  e.preventDefault()
  const code=formData(e.target).code
  run(async()=>{
   await call('verify',{code,id:challenge.id})
   await historyPage()
  })
 }
 $('back').onclick=()=>run(login)
 if($('resend'))$('resend').onclick=()=>run(async()=>{await start(data);notify(t('New code sent.','Nuevo código enviado.'))})
}
function script(src,ready){
 const el=document.createElement('script')
 el.onload=ready
 el.src=src
 document.head.append(el)
}
function login(){
 bills=[]
 if(providers?.enabled===false){
  show('<h1>'+t('Your <i>account.</i>','Tu <i>cuenta.</i>')+'</h1><p>'+t('Sign-in is temporarily unavailable. Use your order code for a paid order. For an open invoice, use the Square link in your email.','El acceso no está disponible por el momento. Consulta los pedidos pagados con tu código. Para pagar una factura, usa el enlace de Square en tu correo.')+'</p><a class="primary" href="/manage.html?lang='+locale+'">'+t('Find my order','Buscar mi pedido')+'</a>')
  $('guest').hidden=true
  return
 }
 show(`<h1>${t('Your <i>account.</i>','Tu <i>cuenta.</i>')}</h1>
 <p>${t('Use your checkout email to see deliveries, pay invoices and find receipts.','Usa el correo de tu pedido para ver entregas, pagar facturas y consultar recibos.')}</p>
 <form id="email">${field(t('Email address','Correo electrónico'),'email','','email','email','required')}${submit(t('Send a sign-in code','Enviar código de acceso'))}</form>
 <div id="google"></div><div id="apple"></div>
 ${providers?.google||providers?.apple?'<p>'+t('We’ll also verify your email with a code.','También verificaremos tu correo con un código.')+'</p>':''}`)
 $('email').onsubmit=e=>{e.preventDefault();const data=formData(e.target);run(()=>start({...data,provider:'email'}))}
 if(providers?.google){
  const render=()=>{
   if(!$('google'))return
   google.accounts.id.initialize({client_id:providers.google,nonce:providers.nonce,auto_select:false,callback:r=>run(()=>start({provider:'google',idToken:r.credential}))})
   google.accounts.id.renderButton($('google'),{theme:'outline',size:'large',shape:'pill',text:'continue_with',locale,width:Math.min(400,panel.clientWidth)})
  }
  if(window.google?.accounts?.id)render()
  else script('https://accounts.google.com/gsi/client',render)
 }
 if(providers?.apple){
  const render=()=>{
   if(!$('apple'))return
   const state=crypto.randomUUID()
   AppleID.auth.init({clientId:providers.apple,scope:'name email',redirectURI:location.origin+'/account.html',nonce:providers.nonce,state,usePopup:true})
   const btn=document.createElement('button')
   btn.type='button'
   btn.className='primary'
   btn.style.background='#000'
   btn.textContent=t('Sign in with Apple','Iniciar sesión con Apple')
   btn.onclick=()=>run(async()=>{
    let auth
    try{auth=(await AppleID.auth.signIn()).authorization}catch{return}
    if(auth.state!==state)throw Error('identity')
    await start({provider:'apple',idToken:auth.id_token})
   })
   $('apple').replaceChildren(btn)
  }
  if(window.AppleID)render()
  else script('https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/'+t('en_US','es_ES')+'/appleid.auth.js',render)
 }
}
const companyField=v=>field(t('Company name (optional)','Empresa (opcional)'),'company',v,'organization')
function billView(b,index){
 const date=new Date(b.created).toLocaleDateString(locale+'-US',{dateStyle:'medium',timeZone:'America/New_York'})
 const labels={paid:t('Paid','Pagado'),failed:t('Failed','Fallido'),pending:t('Pending','Pendiente'),partial:t('Partially refunded','Reembolso parcial'),refunded:t('Refunded','Reembolsado'),refunding:t('Refund pending','Reembolso pendiente')}
 const status=b.payable?t('Invoice due','Por pagar'):labels[b.status]||t('Checking','En revisión')
 const pay=b.payable&&b.url?.startsWith('https://')
 const receipt=b.receipt?.startsWith('https://')
 const delivery=dayLabel(add(b.day,28*b.cycle),locale)
 return `<article>
 <div class="row"><small>${status} · ${date}</small><span class="price">${money(b.amount)}</span></div>
 <p>${escape(b.id)} · ${b.weekly?'Elite Reserve':t('Single harvest','Cosecha única')}<br>
 ${b.qty} × 64 oz · ${b.cold?t('Cold Reserve','Reserva fría'):'Natural'}${b.extra?t(' + coconut meat',' + pulpa de coco'):''}<br>
 ${b.weekly?t('4 weekly deliveries from ','4 entregas semanales desde '):''}${delivery} · ${windows[b.slot]}
 ${b.company?'<br>'+t('Bill to','Facturar a')+' · '+escape(b.company):''}
 ${b.next_bill&&b.state==='active'?'<br>'+t('Next charge','Próximo cobro')+' · '+dayLabel(b.next_bill,locale):''}</p>
 ${pay?`<a class="primary" target="_blank" rel="noreferrer" href="${escape(b.url)}">${t('Pay on Square','Pagar en Square')} · ${money(b.amount)}</a>
 <p>${t('Pay by','Paga antes de las')} ${new Date(b.expires).toLocaleTimeString(locale+'-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'})} ET</p>
 <details><summary>${t('Edit invoice company','Editar empresa en la factura')}</summary>
 <form data-index="${index}">${companyField(b.company)}<p>${t('Only the billing note changes. Square may send an update.','Solo cambia la nota de facturación. Square puede enviar una actualización.')}</p>${submit(t('Update invoice','Actualizar factura'))}</form></details>`:''}
 <div class="row">${receipt?`<a target="_blank" rel="noreferrer" href="${escape(b.receipt)}">${t('Receipt','Recibo')} ↗</a>`:''}
 <a href="/manage.html?lang=${locale}#${encodeURIComponent(b.reservation)}">${b.weekly?t('Manage plan & deliveries','Gestionar plan y entregas'):t('Order details','Ver pedido')} →</a></div></article>`
}
async function historyPage(more=false){
 const data=await call('history',{offset:more?bills.length:0})
 bills=more?bills.concat(data.bills):data.bills
 const p=data.profile
 show(`<h1>${t('My <i>account.</i>','Mi <i>cuenta.</i>')}</h1>
 <p>${escape(p.email)}</p>
 <details><summary>${t('Profile & billing details','Perfil y facturación')}</summary>
 <form id="profile"><p>${t('Saved details apply to new orders only.','Los datos guardados solo se aplican a pedidos nuevos.')}</p>
 ${field(t('Name','Nombre'),'name',p.name,'name')}
 ${field(t('Mobile','Teléfono'),'phone',p.phone,'tel','tel')}
 ${companyField(p.company)}
 ${field(t('Delivery address','Dirección de entrega'),'address',p.address,'street-address')}
 ${field(t('ZIP code','Código postal'),'zip',p.zip,'postal-code','text','inputmode="numeric" pattern="[0-9]{5}"')}
 ${submit(t('Save profile','Guardar perfil'))}</form></details>
 <div class="row"><h2>${t('Payments & invoices','Pagos y facturas')}</h2><button id="refresh">${t('Refresh','Actualizar')}</button></div>
 ${bills.map(billView).join('')||'<p>'+t('No orders yet for this email.','Aún no hay pedidos con este correo.')+'</p>'}
 ${data.more?'<button id="more">'+t('Show more','Ver más')+'</button>':''}`,true)
 $('refresh').onclick=()=>run(()=>historyPage())
 if($('more'))$('more').onclick=()=>run(()=>historyPage(true))
 panel.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{
  e.preventDefault()
  const values=formData(f)
  run(async()=>{
   if(f.id==='profile')await call('save',values)
   else await call('company',{...values,bill:bills[Number(f.dataset.index)].id})
   await historyPage()
   notify(f.id==='profile'?t('Profile saved.','Perfil guardado.'):t('Invoice updated.','Factura actualizada.'))
  })
 })
}
$('exit').onclick=()=>run(async()=>{await call('logout');login()})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
run(async()=>{
 try{
  providers=await call('providers')
  const {profile}=await call('profile')
  if(profile)return await historyPage()
  login()
 }catch(e){login();throw e}
})
