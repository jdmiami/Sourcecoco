// What a refund pays back, and what happens to the deliveries around it.
import assert from 'node:assert/strict'
import {storage} from './storage.fixture.mjs'
import {add,options,consentVersion,miami} from './rules.mjs'
import {service} from './orders.mjs'
const start=Date.parse('2027-02-18T15:00:00Z'),day=options(start)[0]
const person={zone:4,cold:true,destination:1,address:'Sample Ave',zip:'33131',name:'Alex Test',email:'alex@example.com',phone:'3055550100',entrance:'',lang:'en',qty:1,extra:false}
const at=(env,days)=>service(env,start+days*864e5)
async function shop(weekly,total=weekly?35000:10000,more={}){
 const env={DB:storage(),TEST_ONLY:'true',SQUARE_ENV:'fixture',CLOCK_TEST:true},app=at(env,0)
 const h=await app.hold({day,slot:1,weekly}),data={...person,...more,day,time:1,plan:weekly?0:1}
 const order=await app.pay({id:h.id,data,amount:total,source:'test-ok',consent:consentVersion,next:add(miami(start).slice(0,10),28)})
 const deliver=async(n,from=0)=>{for(const s of order.stops.slice(from,n))for(const state of ['Scheduled','Harvesting','En route','Arrived','Delivered'])await app.staff({action:'state',id:s.id,state})}
 const bill=order.bills[0].id,staff=(action,b={})=>app.staff({action,id:bill,...b})
 return {env,app,id:h.id,bill,order,deliver,staff,see:()=>app.status(h.id)}
}
for(const [done,unhappy,amount,left] of [[0,false,35000,0],[1,false,26250,1],[1,true,35000,1],[2,false,17500,2],[2,true,26250,2],[3,true,17500,3],[4,true,8750,4]]){
 const s=await shop(true)
 await s.deliver(done)
 await assert.rejects(s.staff('refundQuote'),/stop_first/)
 await s.app.stop(s.id)
 const q=await s.staff('refundQuote')
 assert.equal((unhappy?q.unhappy:q.unused).amount,amount)
 assert.equal(q.unhappy?.day,done?s.order.stops[done-1].day:undefined)
 for(const wrong of [undefined,amount+1,35001])await assert.rejects(s.staff('refund',{unhappy,amount:wrong}),/changed/)
 assert.equal((await s.see()).bills[0].status,'paid')
 assert.equal((await s.staff('refund',{unhappy,amount})).status,'COMPLETED')
 const after=await s.see()
 assert.deepEqual([after.bills[0].status,after.bills[0].refunded],[amount===35000?'refunded':'partial',amount])
 assert.deepEqual(after.stops.map(x=>x.state),[0,1,2,3].map(n=>n<left?'Delivered':'Canceled'))
 assert.equal(after.state,'refunded')
 // The freed windows can be booked again, by single and weekly customers.
 const from=add(day,7*Math.max(1,done))
 const later=at(s.env,7*Math.max(1,done)-1)
 assert.ok((await later.availability(true)).find(x=>x.day===from).slots.includes(1))
 assert.deepEqual(await s.app.staff({action:'exceptions'}),[])
 await assert.rejects(s.staff('refund',{unhappy,amount}),/invalid/)
}
{
 const s=await shop(true)
 await s.deliver(4);await s.app.stop(s.id)
 await assert.rejects(s.staff('refund',{amount:0}),/delivered/)
 assert.equal((await s.staff('refundQuote')).unused.amount,0)
 await assert.rejects((async()=>{const t=await shop(true);await t.app.stop(t.id);return t.staff('refund',{unhappy:true,amount:8750})})(),/delivered/)
}
{
 // Three jars with meat: 3 x $350 + $200, so each delivery is $312.50.
 const s=await shop(true,125000,{qty:3,extra:true})
 await s.deliver(2);await s.app.stop(s.id)
 const q=await s.staff('refundQuote')
 assert.deepEqual([q.total,q.unused,q.unhappy.amount],[125000,{count:2,amount:62500},93750])
}
for(const done of [0,1]){
 const s=await shop(false)
 await s.deliver(done)
 assert.deepEqual(await s.staff('refundQuote'),{total:10000,weekly:false,unused:{count:1,amount:10000},unhappy:null})
 await s.staff('refund',{amount:10000})
 const after=await s.see()
 assert.deepEqual([after.bills[0].status,after.stops[0].state],['refunded',done?'Delivered':'Canceled'])
}
{
 // A partly refunded month does not hold a place when the next one is refunded too.
 const s=await shop(true)
 await s.deliver(1)
 await at(s.env,28).tick()
 await s.app.stop(s.id)
 const [next,first]=(await s.see()).bills
 await s.app.staff({action:'refund',id:first.id,amount:26250})
 assert.equal((await s.see()).state,'stopped')
 await s.app.staff({action:'refund',id:next.id,amount:35000})
 assert.equal((await s.see()).state,'refunded')
}
{
 // A delivery marked while the refund is being confirmed changes the amount.
 const s=await shop(true)
 await s.app.stop(s.id)
 const {unused}=await s.staff('refundQuote')
 await s.deliver(1)
 await assert.rejects(s.staff('refund',{amount:unused.amount}),/changed/)
 const twice=await Promise.allSettled([1,2].map(()=>s.staff('refund',{amount:26250})))
 assert.ok(twice.some(x=>x.status==='fulfilled'))
 assert.equal((await s.see()).bills[0].refunded,26250)
}
// The real Square adapter: pending first, a lost reply, then the webhook.
{
 const env={DB:storage(),SQUARE_ENV:'sandbox',CLOCK_TEST:true,TEST_ONLY:'true',SQUARE_ACCESS_TOKEN:'t',SQUARE_LOCATION_ID:'L',SQUARE_APPLICATION_ID:'sandbox-a',SQUARE_WEBHOOK_SIGNATURE_KEY:'k',SQUARE_WEBHOOK_URL:'https://test.invalid'}
 const s=await shop(true)
 await s.deliver(1);await s.app.stop(s.id)
 for(const t of ['reservations','bills','stops'])for(const row of (await s.env.DB.prepare('SELECT * FROM '+t).bind().all()).results){
  if(t==='bills'){row.mode='sandbox';row.payment='PAY'}
  const k=Object.keys(row);await env.DB.prepare(`INSERT INTO ${t}(${k}) VALUES(${k.map(()=>'?')})`).bind(...Object.values(row)).run()
 }
 const app=service(env,start),real=globalThis.fetch,sent=[]
 let lost=true,state='PENDING'
 const reply=()=>({refund:{id:'RF',payment_id:'PAY',status:state,amount_money:{amount:26250,currency:'USD'}}})
 globalThis.fetch=async(url,o={})=>{
  if(o.body)sent.push(JSON.parse(o.body))
  if(lost){lost=false;throw Error('lost')}
  return Response.json(reply())
 }
 try{
  await assert.rejects(app.staff({action:'refund',id:s.bill,amount:26250}))
  // Trying again, even with another amount, repeats the first request.
  assert.equal((await app.staff({action:'refund',id:s.bill,unhappy:true,amount:35000})).status,'PENDING')
  assert.deepEqual(sent.map(x=>[x.idempotency_key,x.amount_money.amount,x.payment_id]),[['r'+s.bill,26250,'PAY'],['r'+s.bill,26250,'PAY']])
  assert.equal((await app.status(s.id)).bills[0].status,'refunding')
  state='COMPLETED'
  for(const event_id of ['e1','e2'])await app.event({event_id,type:'refund.updated',data:{id:'RF'}})
  const after=await app.status(s.id)
  assert.deepEqual([after.bills[0].status,after.bills[0].refunded,after.stops.filter(x=>x.state==='Canceled').length],['partial',26250,3])
 }finally{globalThis.fetch=real}
}
console.log('PASS refunds: unused deliveries, the unhappy one, singles in full, retries and webhooks')
