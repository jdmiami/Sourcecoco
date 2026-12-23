import {price,windows,zones,destinations,dates,miami,add,dow} from './rules.mjs'
export class Problem extends Error{
 constructor(code,status=400){super(code);this.status=status}
}
export const requireOK=(condition,code='invalid',status=400)=>{if(!condition)throw new Problem(code,status)}
export const uid=()=>crypto.randomUUID()
export function mode(env){
 if(env.SQUARE_ENV==='fixture'&&env.TEST_ONLY==='true')return 'fixture'
 if(!['sandbox','production'].includes(env.SQUARE_ENV)||!['SQUARE_APPLICATION_ID','SQUARE_LOCATION_ID','SQUARE_ACCESS_TOKEN','SQUARE_WEBHOOK_SIGNATURE_KEY','SQUARE_WEBHOOK_URL'].every(k=>env[k]))return 'offline'
 const prices=env.SQUARE_PRICING==='catalog' && env.SQUARE_SINGLE && env.SQUARE_FOUR && env.SQUARE_MEAT && env.SQUARE_INCLUSIVE_TAX
 const receipt=env.RECEIPT_MODE==='portal'||(env.RESEND_API_KEY&&env.MAIL_FROM)
 if(env.SQUARE_ENV==='production'&&(env.TEST_ONLY==='true'||env.LIVE_ENABLED!=='yes'||env.TAX_CONFIRMED!=='yes'||!(env.GATEWAY_KEY?.length>=24)||!(env.ADMIN_KEY?.length>=24)||!receipt||!env.SITE||!prices))return 'offline'
 return env.SQUARE_ENV
}
export function square(env){
 const type=mode(env),location_id=env.SQUARE_LOCATION_ID
 const root=type==='production'?'https://connect.squareup.com':'https://connect.squareupsandbox.com'
 const money=amount=>({amount,currency:'USD'})
 async function call(path,body,verb){
  requireOK(type==='production'||type==='sandbox','offline',503)
  const r=await fetch(root+'/v2/'+path,{method:verb||(body?'POST':'GET'),headers:{Authorization:'Bearer '+env.SQUARE_ACCESS_TOKEN,'Square-Version':'2026-12-16','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(12000)})
  const data=await r.json()
  if(!r.ok||data.errors?.length){
   if(r.status<500&&data.errors?.some(x=>x.category==='PAYMENT_METHOD_ERROR'||['CARD_DECLINED','CVV_FAILURE','ADDRESS_VERIFICATION_FAILURE','INVALID_CARD_DATA','INSUFFICIENT_FUNDS'].includes(x.code)))throw new Problem('declined',402)
   throw new Problem('square',502)
  }
  return data
 }
 function order(d,number){
  const {weekly,drops}=price(d)
  const catalog=env.SQUARE_PRICING==='catalog'
  const line=(variation,name,qty,unit)=>{
   const item=catalog ? {catalog_object_id:variation} : {name,base_price_money:money(unit)}
   return {...item,quantity:String(qty)}
  }
  const water=weekly
   ? line(env.SQUARE_FOUR,'Elite Reserve · 4 weekly 64 oz deliveries',d.qty,35000)
   : line(env.SQUARE_SINGLE,'Single Harvest · 64 oz',d.qty,10000)
  const line_items=[water]
  if(d.extra)line_items.push(line(env.SQUARE_MEAT,'Fresh Coconut Meat · 8 oz',drops,5000))
  return {location_id,reference_id:number,line_items,pricing_options:{auto_apply_taxes:true,auto_apply_discounts:false}}
 }
 function matchesPrice(order,d){
  const expected=price(d)
  if(order.total_money?.currency!=='USD'||order.total_money.amount!==expected.total)return false
  if(env.SQUARE_PRICING!=='catalog')return true
  const amounts=new Map([[expected.weekly?env.SQUARE_FOUR:env.SQUARE_SINGLE,expected.base]])
  if(d.extra)amounts.set(env.SQUARE_MEAT,expected.meat)
  if(order.line_items?.length!==amounts.size)return false
  const taxes=order.taxes||[]
  if(!taxes.length||!taxes.every(t=>t.catalog_object_id===env.SQUARE_INCLUSIVE_TAX &&
     t.type==='INCLUSIVE' && Number(t.percentage)===7))return false
  // Check the returned line totals on quotes and renewals, even if the
  // merchant changes an item or its assigned tax between deliveries.
  for(const item of order.line_items){
   const gross=amounts.get(item.catalog_object_id)
   const tax=item.total_tax_money?.amount
   if(!gross||item.total_money?.amount!==gross||!Number.isInteger(tax))return false
   if(Math.abs(tax-gross*7/107)>1)return false
   amounts.delete(item.catalog_object_id)
  }
  return amounts.size===0
 }
 const description=(id,d)=>[d.company?(d.lang==='es'?'Facturar a: ':'Bill to: ')+d.company:'',id,d.lang==='es'?'Paga en 30 minutos para confirmar la entrega.':'Pay within 30 minutes to confirm delivery.',env.SITE+'/manage.html'].filter(Boolean).join(' · ')
 return {
  async calculate(d){
   if(type==='fixture')return price(d).total
   const r=(await call('orders/calculate',{order:order(d)})).order
   // No unapproved rebilling or catalog substitutions.
   requireOK(matchesPrice(r,d),'price_changed',409)
   return r.total_money.amount
  },
  async customer(id,d){
   if(type==='fixture')return 'test-'+id
   return (await call('customers',{idempotency_key:'c'+id,reference_id:id,given_name:d.name.slice(0,100),email_address:d.email,address:{address_line_1:d.address,locality:'Miami',administrative_district_level_1:'FL',postal_code:d.zip,country:'US'},note:[zones[d.zone],destinations[d.destination],d.entrance].filter(Boolean).join(' · '),phone_number:'+1'+d.phone.replace(/\D/g,'').slice(-10)})).customer.id
  },
  async card(id,customer_id,source_id){
   if(type==='fixture'){requireOK(source_id==='test-ok','declined',402);return 'test-card-'+id}
   return (await call('cards',{idempotency_key:'s'+id,source_id,card:{customer_id,reference_id:id}})).card.id
  },
  async create(id,d,customer_id,day){
   if(type==='fixture')return {id:'test-'+id,total_money:money(price(d).total)}
   const data=order(d,id)
   data.customer_id=customer_id
   data.line_items[0].note=[id,dates(day,d.plan===0).join(', '),windows[d.time],zones[d.zone],destinations[d.destination],d.cold?'Cold Reserve':'Natural'].join(' / ')
   const created=(await call('orders',{idempotency_key:'o'+id,order:data})).order
   requireOK(matchesPrice(created,d),'price_changed',409)
   return created
  },
  async registerApple(){
   requireOK(type==='production'&&env.SITE==='https://www.sourcecoco.com','invalid')
   const response=await call('apple-pay/domains',{domain_name:'www.sourcecoco.com'})
   requireOK(['VERIFIED','PENDING'].includes(response.status),'square',502)
   return {status:response.status}
  },
  async draft(b,customer_id,d){
   const es=d.lang==='es'
   const today=miami(b.created).slice(0,10)
   // Don't offer delayed bank settlement on an imminent harvest.
   let businessDays=0
   for(let i=1;i<=12&&add(today,i)<d.day;i++){
    if(![0,6].includes(dow(add(today,i))))businessDays++
   }
   const invoice={location_id,order_id:b.sq_order,primary_recipient:{customer_id},
    delivery_method:'EMAIL',title:'Source Coco · Single Harvest',
    description:description(b.id,d),
    payment_requests:[{request_type:'BALANCE',due_date:today,automatic_payment_source:'NONE'}],
    accepted_payment_methods:{card:true,cash_app_pay:true,square_gift_card:true,buy_now_pay_later:b.amount<=400000,bank_account:businessDays>=6}}
   const draft=(await call('invoices',{idempotency_key:'i'+b.id,invoice})).invoice
   requireOK(draft.id&&draft.order_id===b.sq_order&&draft.status==='DRAFT'&&Number.isInteger(draft.version),'setup')
   return draft
  },
  async editCompany(bill,d,company){
   const path='invoices/'+encodeURIComponent(bill.invoice)
   const previous=(await call(path)).invoice
   requireOK(previous.status==='UNPAID'&&previous.order_id===bill.sq_order&&previous.location_id===location_id&&Number.isInteger(previous.version),'closed',409)
   const newText=description(bill.id,{...d,company})
   if(previous.description===newText)return previous
   // Leave the primary recipient, payment request, tax and total intact.
   requireOK(previous.description===description(bill.id,d),'changed',409)
   const result=(await call(path,{invoice:{version:previous.version,description:newText},idempotency_key:uid()},'PUT')).invoice
   requireOK(result?.description===newText&&result.order_id===bill.sq_order,'changed',409)
   return result
  },
  async invoice(id){return (await call('invoices/'+encodeURIComponent(id))).invoice},
  async publish(id,version){
   return (await call('invoices/'+encodeURIComponent(id)+'/publish',{version,idempotency_key:'publish-'+id})).invoice
  },
  async cancelInvoice(id,version){
   return (await call('invoices/'+encodeURIComponent(id)+'/cancel',{version})).invoice
  },
  async pay(b,customer_id,source_id,d){
   if(type==='fixture'){
    requireOK(source_id==='test-ok'||source_id.startsWith('test-card-'),'declined',402)
    return {id:'payment-'+b.id,order_id:b.sq_order,amount_money:money(b.amount),status:'COMPLETED',location_id}
   }
   return (await call('payments',{order_id:b.sq_order,location_id,source_id,customer_id,
    idempotency_key:'p'+b.id,amount_money:money(b.amount),reference_id:b.id,autocomplete:true,buyer_email_address:d.email,
    ...(d.plan===0?{customer_details:{customer_initiated:b.cycle===0,seller_keyed_in:false}}:{})})).payment
  },
  async check(id){return (await call('payments/'+encodeURIComponent(id))).payment},
  async lookup(b){
   const o=(await call('orders/'+encodeURIComponent(b.sq_order))).order
   const pid=o.tenders?.[0]?.payment_id
   return pid?this.check(pid):null
  },
  async refund(b,amount){
   if(type==='fixture')return {status:'COMPLETED',id:'refund-'+b.id,amount_money:money(amount)}
   return (await call('refunds',{idempotency_key:'r'+b.id,payment_id:b.payment,amount_money:money(amount),reason:'Source Coco refund'})).refund
  },
  async refundStatus(id){return (await call('refunds/'+encodeURIComponent(id))).refund}
 }
}
