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
export async function attach(config,amount,weekly,es){
 const url=config.mode==='production'?'https://web.squarecdn.com/v1/square.js':'https://sandbox.web.squarecdn.com/v1/square.js'
 if(!sdk)sdk=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=url;script.onload=resolve;script.onerror=()=>{sdk=null;reject(Error('offline'))}
  document.head.appendChild(script)
 })
 await sdk
 const payments=window.Square.payments(config.applicationId,config.locationId)
 try{await payments.setLocale(es?'es-US':'en-US')}catch{}
 const card=await payments.card()
 const target=document.querySelector('#square-card')
 if(!target)throw Error('canceled')
 await card.attach(target)
 let apple
 if(!weekly&&window.ApplePaySession?.canMakePayments()){
  try{
   const request=payments.paymentRequest({countryCode:'US',currencyCode:'USD',total:{amount:(amount/100).toFixed(2),label:'Source Coco'}})
   apple=await payments.applePay(request)
  }catch{}
 }
 return {
  apple:!!apple,
  destroy:()=>{card.destroy().catch(()=>{});apple?.destroy?.()?.catch(()=>{})},
  async token(type,d){
   const [givenName,...family]=d.name.trim().split(/\s+/)
   const billingContact={givenName,familyName:family.join(' ')||givenName,email:d.email,phone:d.phone,countryCode:'US'}
   const verification={intent:weekly?'STORE':'CHARGE',billingContact,customerInitiated:true,sellerKeyedIn:false,...(weekly?{}:{currencyCode:'USD',amount:(amount/100).toFixed(2)})}
   const result=type==='apple'?await apple.tokenize():await card.tokenize(verification)
   if(result.status!=='OK')throw Error('card')
   return result.token
  }
 }
}
