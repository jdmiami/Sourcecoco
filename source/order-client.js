export async function api(action,body={},key=''){
 const r=await fetch('/api/commerce?action='+action,{method:'POST',headers:{'Content-Type':'application/json',...(key?{Authorization:'Bearer '+key}:{})},body:JSON.stringify(body),cache:'no-store'})
 const data=await r.json().catch(()=>({error:'unavailable_api'}))
 if(!r.ok||data.error)throw Error(data.error||'unavailable_api')
 return data
}
export function dayLabel(day,lang){
 return new Date(day+'T12:00:00Z').toLocaleDateString(lang==='es'?'es-US':'en-US',{weekday:'short',month:'short',day:'numeric',timeZone:'America/New_York'})
}
let sdk
// Wallet SDKs are independent. A device without one wallet can still pay.
export async function attach(config,amount,weekly,es,ui){
 const url=config.mode==='production'?'https://web.squarecdn.com/v1/square.js':'https://sandbox.web.squarecdn.com/v1/square.js'
 if(!sdk)sdk=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=url;script.onload=resolve;script.onerror=()=>{sdk=null;reject(Error('offline'))}
  document.head.appendChild(script)
 })
 await sdk
 const payments=window.Square.payments(config.applicationId,config.locationId)
 try{await payments.setLocale(es?'es-US':'en-US')}catch{}
 const methods={}
 const alive=()=>ui.root.isConnected
 if(!alive())throw Error('canceled')
 const request=()=>payments.paymentRequest({countryCode:'US',currencyCode:'USD',total:{amount:(amount/100).toFixed(2),label:'Source Coco',pending:false}})
 const dispose=m=>{try{m?.destroy?.()?.catch(()=>{})}catch{}}
 async function mount(key,create,setup){
  let m
  try{
   m=await create()
   if(!alive())return dispose(m)
   methods[key]=m
   await setup(m)
   if(!alive())return dispose(m)
   ui.ready(key)
  }catch{
   delete methods[key]
   dispose(m)
   if(alive())ui.unavailable(key)
  }
 }
 const target=id=>ui.root.querySelector('#'+id)
 if(!weekly){
  // Square tests merchant and browser support, including the registered domain.
  if(window.ApplePaySession)mount('apple',()=>payments.applePay(request()),()=>{})
  mount('google',()=>payments.googlePay(request()),async m=>{
   const el=target('google-wallet')
   await m.attach(el,{buttonSizeMode:'fill',buttonType:'long',buttonColor:'black'})
   el.onclick=()=>ui.pay('google')
  })
  mount('cash',()=>payments.cashAppPay(request(),{redirectURL:location.origin+'/?cashreturn=1',referenceId:ui.id}),async m=>{
   m.addEventListener('ontokenization',e=>{
    if(!alive())return
    const token=e.detail?.tokenResult
    if(token?.status==='OK'&&token.token)ui.pay('cash',token.token)
    else ui.error()
   })
   await m.attach(target('cash-wallet'),false,ui.remember)
  })
 }
 mount('pay',()=>payments.card(),m=>m.attach(target('square-card')))
 return {
  gift:()=>mount('gift',()=>payments.giftCard(),m=>m.attach(target('gift-card'))),
  destroy:()=>Object.values(methods).forEach(dispose),
  async token(type,d){
   const [givenName,...family]=d.name.trim().split(/\s+/)
   const billingContact={givenName,familyName:family.join(' ')||givenName,email:d.email,phone:d.phone,countryCode:'US'}
   const verification={intent:weekly?'STORE':'CHARGE',billingContact,customerInitiated:true,sellerKeyedIn:false,...(weekly?{}:{currencyCode:'USD',amount:(amount/100).toFixed(2)})}
   const result=type==='pay'?await methods.pay.tokenize(verification):await methods[type].tokenize()
   if(result.status!=='OK'||!result.token)throw Error('card')
   return result.token
  }
 }
}
