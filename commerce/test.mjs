import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {price,add,miami,options,consentVersion,dates,available} from './rules.mjs'
import {service} from './orders.mjs'
import worker from './worker.mjs'
import {mode,square} from './square.mjs'
function storage(){
 const sql=new DatabaseSync(':memory:')
 sql.exec(fs.readFileSync(new URL('schema.sql',import.meta.url),'utf8'))
 const bind=(s,...v)=>{
  const stmt=sql.prepare(s)
  const args=()=>/\?\d/.test(s)?[Object.fromEntries(v.map((value,i)=>['?'+(i+1),value]))]:v
  return {bind:(...w)=>bind(s,...w),first:async()=>stmt.get(...args()),run:async()=>({meta:stmt.run(...args())}),all:async()=>({results:stmt.all(...args())})}
 }
 return {prepare:bind,batch:async stmts=>{
  sql.exec('BEGIN IMMEDIATE')
  try{const ret=[];for(const x of stmts)ret.push(await x.run());sql.exec('COMMIT');return ret}
  catch(e){sql.exec('ROLLBACK');throw e}
 }}
}
const env={DB:storage(),TEST_ONLY:'true',SQUARE_ENV:'fixture',CLOCK_TEST:true}
const now=Date.parse('2027-02-18T15:00:00Z'),day=options(now)[1],app=service(env,now)
const d={zone:4,time:1,day,plan:0,cold:true,destination:1,address:'Sample Ave',zip:'33131',name:'Alex Test',email:'alex@example.com',phone:'3055550100',entrance:'',lang:'es',qty:2,extra:true}
for(let n=1;n<=12;n++)for(const plan of [0,1])for(const extra of [true,false]){
 assert.equal(price({plan,qty:n,extra}).total,n*(plan?10000:35000)+(extra?(plan?5000:20000):0))
}
assert.equal(price({...d,qty:1}).total,55000)
assert.equal(price(d).total,90000)
assert.throws(()=>price({...d,qty:13}))
assert.equal(options(Date.parse('2027-02-19T01:00:00Z'))[0],'2027-02-20')
assert.equal(miami(Date.parse('2027-03-14T07:00:00Z')),'2027-03-14T03:00:00')
const hold=()=>app.hold({day,slot:1,weekly:true})
const [a,b]=await Promise.all([hold(),hold()])
await assert.rejects(hold(),/unavailable/)
await assert.rejects(app.hold({day:add(day,7),slot:1,weekly:false}),/unavailable/)
await app.release(b.id)
const single=await app.hold({day:add(day,7),slot:1,weekly:false})
await assert.rejects(hold(),/unavailable/)
const {amount,next}=await app.quote({id:a.id,data:d})
const req={id:a.id,data:d,amount,next,source:'test-ok',consent:consentVersion}
await assert.rejects(app.pay({...req,consent:''}),/consent/)
await assert.rejects(app.pay({...req,amount:35000}),/price_changed/)
await assert.rejects(app.pay({...req,data:{...d,zip:'99999'}}),/invalid/)
const invoice=await app.pay(req)
const recover={email:d.email.toUpperCase(),code:invoice.bills[0].id.toLowerCase()}
assert.deepEqual(await app.recover(recover),{id:a.id})
await assert.rejects(app.recover({...recover,email:'wrong@example.com'}),/missing/)
await assert.rejects(app.recover({...recover,code:'bad'}),/missing/)
await assert.rejects(service({...env,SQUARE_ENV:'sandbox'}).recover(recover),/missing/)
assert.deepEqual(invoice.stops.map(x=>x.day),dates(day,true))
assert.equal(invoice.next,'2027-03-18')
assert.equal((await app.pay(req)).bills.length,1)
await service(env,now+27*86400000).tick()
assert.equal((await app.status(a.id)).bills.length,1)
const renewal=service(env,now+28*86400000)
await renewal.tick()
await renewal.tick()
let state=await app.status(a.id)
assert.equal(state.bills.length,2)
assert.equal(state.next,'2027-04-15')
assert.equal(state.stops.length,8)
assert.ok(state.stops.every((x,i)=>x.slot===1&&x.day===add(day,7*i)))
await app.stop(a.id)
await service(env,now+56*86400000).tick()
state=await app.status(a.id)
assert.equal(state.bills.length,2)
assert.equal(state.state,'stopped')
assert.equal(state.next,null)
await app.staff({action:'refund',id:state.bills[0].id})
assert.equal((await app.status(a.id)).stops.filter(s=>s.state==='Canceled').length,4)
await assert.rejects(app.quote({id:single.id,data:d}),/expired/)
const fresh=await app.hold({day,slot:2,weekly:false})
const once={...req,id:fresh.id,data:{...d,time:2,plan:1},amount:25000}
const one=await app.pay(once)
assert.equal(one.stops.length,1)
await app.staff({action:'move',id:one.stops[0].id,day:add(day,2),slot:1})
await app.staff({action:'state',id:one.stops[0].id,state:'Scheduled'})
assert.equal((await app.staff({action:'list',day:add(day,2)}))[0].state,'Scheduled')
const failed=await app.hold({day,slot:2,weekly:false})
await assert.rejects(app.pay({...once,id:failed.id,source:'test-decline'}),/declined/)
assert.equal((await app.status(failed.id)).stops.length,0)
const url='https://test.invalid/api/'
const request=(path,b={})=>new Request(url+path,{method:'POST',body:JSON.stringify(b),headers:{'content-type':'application/json'}})
assert.equal((await worker.fetch(request('staff',{action:'list',day}),env)).status,403)
assert.equal((await worker.fetch(request('square/webhook'),env)).status,403)
assert.equal((await worker.fetch(request('hold'),{...env,TEST_ONLY:'false'})).status,503)
console.log('PASS pricing, availability, 4-week billing, DST, cancellation, failed charge, duplicate submit, refunds, move, admin protection')

// Exercise the actual HTTP adapter in isolation, including a lost response
// after the charge followed by a signed Square event. No access token or live I/O.
const sandbox={DB:storage(),CLOCK_TEST:true,SQUARE_ENV:'sandbox',SQUARE_APPLICATION_ID:'stub-app',SQUARE_LOCATION_ID:'stub-loc',SQUARE_ACCESS_TOKEN:'stub-token',SQUARE_WEBHOOK_SIGNATURE_KEY:'stub-secret',SQUARE_WEBHOOK_URL:'https://test.invalid/api/square/webhook'}
const sqapp=service(sandbox,now)
const sqhold=await sqapp.hold({day,slot:1,weekly:true})
const savedFetch=globalThis.fetch
let calls=0,cardCalls=0,orderCount=0,p
const usd=amount=>({amount,currency:'USD'})
const ok=x=>Response.json(x)
globalThis.fetch=async(url,init)=>{
 assert.ok(url.startsWith('https://connect.squareupsandbox.com/v2/'))
 const payload=init.body?JSON.parse(init.body):null
 switch(url.split('/v2/')[1]){
 case 'customers':return ok({customer:{id:'user'}})
 case 'cards':
  cardCalls++
  assert.equal(payload.card.customer_id,'user')
  assert.equal(payload.source_id,'test-ok')
  return ok({card:{id:'stored-card'}})
 case 'orders/calculate':
 case 'orders':{
  const [j,m]=payload.order.line_items
  assert.equal(j.quantity,'2')
  assert.equal(m.quantity,'4')
  assert.equal(j.base_price_money.amount,35000)
  assert.equal(m.base_price_money.amount,5000)
  return ok({order:{id:'order-'+(++orderCount),total_money:usd(90000)}})
 }
 case 'payments':
  calls++
  assert.equal(payload.source_id,'stored-card')
  assert.equal(payload.customer_details.customer_initiated,calls===1)
  p={id:'p'+calls,location_id:'stub-loc',order_id:payload.order_id,status:'COMPLETED',amount_money:usd(90000)}
  if(calls===1)throw Error('simulated response timeout')
  return ok({payment:p})
 case 'payments/p1':return ok({payment:p})
 default:throw Error('unexpected call')
 }
}
try{
 const pay={...req,id:sqhold.id}
 await assert.rejects(sqapp.pay(pay),/pending/)
 await assert.rejects(sqapp.pay(pay),/pending/)
 assert.equal(calls,1)
 assert.equal((await sqapp.status(sqhold.id)).stops.length,0)
 const body=JSON.stringify({type:'payment.updated',event_id:'event',data:{id:'p1'}})
 const sign=async text=>{
  const key=await crypto.subtle.importKey('raw',Buffer.from(sandbox.SQUARE_WEBHOOK_SIGNATURE_KEY),{name:'HMAC',hash:'SHA-256'},false,['sign'])
  return Buffer.from(await crypto.subtle.sign('HMAC',key,Buffer.from(text))).toString('base64')
 }
 const hook=sig=>worker.fetch(new Request(sandbox.SQUARE_WEBHOOK_URL,{method:'POST',body,headers:{'x-square-hmacsha256-signature':sig}}),sandbox)
 assert.equal((await hook(await sign(body))).status,403)
 const sig=await sign(sandbox.SQUARE_WEBHOOK_URL+body)
 const locked={...sandbox,SQUARE_ACCESS_TOKEN:undefined}
 async function signedEvent(order,valid=true){
  const sample=JSON.stringify({event_id:'probe',type:'payment.created',data:{id:'test-payment',object:{payment:{order_id:order}}}})
  return worker.fetch(new Request(sandbox.SQUARE_WEBHOOK_URL,{method:'POST',body:sample,headers:{'x-square-hmacsha256-signature':valid?await sign(sandbox.SQUARE_WEBHOOK_URL+sample):sig}}),locked)
 }
 assert.equal((await signedEvent('unrelated',false)).status,403)
 assert.equal((await signedEvent('unrelated')).status,200)
 assert.equal((await signedEvent(p.order_id)).status,503)
 assert.equal((await sqapp.status(sqhold.id)).stops.length,0)
 assert.equal((await hook(sig)).status,200)
 assert.equal((await hook(sig)).status,200)
 assert.equal((await sqapp.status(sqhold.id)).stops.length,4)
 await service(sandbox,now+28*86400000).tick()
 assert.equal((await sqapp.status(sqhold.id)).stops.length,8)
 assert.equal(cardCalls,1)
 assert.equal(calls,2)
 console.log('PASS simulated Square API · lost response, signature, replay, saved card renewal')
}finally{globalThis.fetch=savedFetch}

const prod={...sandbox,SQUARE_ENV:'production',GATEWAY_KEY:'g'.repeat(40),ADMIN_KEY:'a'.repeat(40),SITE:'https://example.test',MAIL_FROM:'test@example.test',RESEND_API_KEY:'test',SQUARE_PRICING:'catalog',SQUARE_SINGLE:'single',SQUARE_FOUR:'four',SQUARE_MEAT:'meat',SQUARE_INCLUSIVE_TAX:'tax',LIVE_ENABLED:'yes',TAX_CONFIRMED:'yes'}
assert.equal(mode(prod),'production')
const portal={...prod,MAIL_FROM:'',RESEND_API_KEY:'',RECEIPT_MODE:'portal'}
assert.equal(mode(portal),'production')
for(const k of ['LIVE_ENABLED','TAX_CONFIRMED','SQUARE_PRICING','SQUARE_ACCESS_TOKEN','SQUARE_WEBHOOK_SIGNATURE_KEY','RECEIPT_MODE','GATEWAY_KEY','ADMIN_KEY'])assert.equal(mode({...portal,[k]:''}),'offline')
for(const k of ['LIVE_ENABLED','TAX_CONFIRMED','SQUARE_PRICING','SQUARE_ACCESS_TOKEN','SQUARE_WEBHOOK_SIGNATURE_KEY','MAIL_FROM','GATEWAY_KEY','ADMIN_KEY'])assert.equal(mode({...prod,[k]:''}),'offline')
assert.equal(mode({...prod,TEST_ONLY:'true'}),'offline')
console.log('PASS production readiness and fixture separation')

const catalog=square(prod)
const lines=[
 {catalog_object_id:'four',total_money:usd(70000),total_tax_money:usd(4579)},
 {catalog_object_id:'meat',total_money:usd(20000),total_tax_money:usd(1308)}
]
const tax={catalog_object_id:'tax',type:'INCLUSIVE',percentage:'7.0'}
globalThis.fetch=async(url,init)=>{
 const {order}=JSON.parse(init.body)
 assert.equal(order.pricing_options.auto_apply_taxes,true)
 assert.deepEqual(order.line_items.map(i=>[i.catalog_object_id,i.quantity]),[['four','2'],['meat','4']])
 return ok({order:{total_money:usd(90000),taxes:[tax],line_items:lines}})
}
try{
 assert.equal(await catalog.calculate(d),90000)
 lines[1].total_tax_money=usd(0)
 await assert.rejects(catalog.create('renewal',d,'customer',day),/price_changed/)
 lines[1].total_tax_money=usd(1308)
 tax.type='ADDITIVE'
 await assert.rejects(catalog.calculate(d),/price_changed/)
 console.log('PASS item tax and price verification for initial and recurring charges')
}finally{globalThis.fetch=savedFetch}

// Local fake provider. Never publish a real invoice during release tests.
for(const scenario of ['paid','expired','lostResponse']){
 const env={...sandbox,DB:storage(),SITE:'https://example.test'}
 const session=service(env,now)
 const data={...d,plan:1,extra:false,qty:1}
 const slot=await session.hold({day,slot:data.time,weekly:false})
 const invoice={id:'inv',order_id:'test-order',location_id:'stub-loc',version:0,status:'DRAFT'}
 const order={id:'test-order',total_money:usd(10000)}
 let published=0
 globalThis.fetch=async(url,init)=>{
  const body=init.body&&JSON.parse(init.body)
  switch(url.split('/v2/')[1]){
   case 'customers':return ok({customer:{id:'buyer'}})
   case 'orders/calculate':
   case 'orders':
   case 'orders/test-order':return ok({order})
   case 'invoices':
    assert.equal(body.invoice.primary_recipient.customer_id,'buyer')
    assert.equal(body.invoice.delivery_method,'EMAIL')
    assert.equal(body.invoice.order_id,order.id)
    assert.equal(body.invoice.payment_requests[0].automatic_payment_source,'NONE')
    return ok({invoice})
   case 'invoices/inv/publish':
    assert.equal(body.version,0)
    published++
    Object.assign(invoice,{version:1,status:'UNPAID',public_url:'https://example.test/pay'})
    if(scenario==='lostResponse')throw Error('network')
    return ok({invoice})
   case 'invoices/inv/cancel':
    assert.equal(body.version,1)
    invoice.status='CANCELED'
    return ok({invoice})
   case 'invoices/inv':return ok({invoice})
   case 'payments/receipt':return ok({payment:{id:'receipt',order_id:order.id,location_id:invoice.location_id,status:'COMPLETED',amount_money:order.total_money}})
   default:throw Error('Unexpected external payment operation')
  }
 }
 try{
  const request={id:slot.id,method:'invoice',amount:10000,data}
  const weekly=await session.hold({day,slot:data.time,weekly:true})
  await assert.rejects(session.pay({...req,id:weekly.id,method:'invoice',source:undefined}),/invalid/)
  if(scenario==='lostResponse'){
   await assert.rejects(session.pay(request),/pending/)
   await service(env,now+120000).tick()
  }else await session.pay(request)
  const pending=await session.status(slot.id)
  assert.equal(pending.invoice.state,'sent')
  assert.equal(pending.stops.length,0)
  await assert.rejects(session.pay(request),/pending/)
  assert.equal(published,1)
  if(scenario==='paid'){
   invoice.status='PAID'
   order.tenders=[{payment_id:'receipt'}]
  }
  await service(env,now+1900000).tick()
  const end=await session.status(slot.id)
  assert.equal(end.state,scenario==='paid'?'active':'failed')
  assert.equal(end.stops.length,scenario==='paid'?1:0)
  assert.equal(invoice.status,scenario==='paid'?'PAID':'CANCELED')
  console.log('PASS invoice',scenario)
 }finally{globalThis.fetch=savedFetch}
}
