// Three deliveries a day, one per window, through every way a booking can change.
import assert from 'node:assert/strict'
import {storage} from './storage.fixture.mjs'
import {add,holiday,options,consentVersion,miami,dates,dow} from './rules.mjs'
import {service} from './orders.mjs'
const start=Date.parse('2027-02-18T15:00:00Z')
const person={zone:4,cold:true,destination:1,address:'Sample Ave',zip:'33131',name:'Alex Test',email:'alex@example.com',phone:'3055550100',entrance:'',lang:'en',qty:1,extra:false}
const shop=()=>({DB:storage(),TEST_ONLY:'true',SQUARE_ENV:'fixture',CLOCK_TEST:true})
async function buy(app,now,day,slot,weekly){
 const h=await app.hold({day,slot,weekly})
 const data={...person,day,time:slot,plan:weekly?0:1}
 return {id:h.id,...await app.pay({id:h.id,data,amount:weekly?35000:10000,source:'test-ok',consent:consentVersion,next:add(miami(now).slice(0,10),28)})}
}
const slotsOn=async(app,day,weekly=false)=>(await app.availability(weekly)).find(x=>x.day===day)?.slots||[]
const full=/unavailable/
{
 const env=shop(),app=service(env,start),day=options(start)[2]
 assert.equal(options(start).length,14)
 for(const slot of [0,1,2])await buy(app,start,day,slot,false)
 for(const slot of [0,1,2])for(const weekly of [true,false])await assert.rejects(app.hold({day,slot,weekly}),full)
 assert.deepEqual(await slotsOn(app,day),[])
 assert.deepEqual(await slotsOn(app,add(day,1)),[0,1,2])
 // A weekly plan the week before would reach the full day.
 assert.deepEqual(await slotsOn(app,day,true),[])
 const [seen]=await app.staff({action:'calendar',day})
 assert.deepEqual([seen.stops.length,seen.held,seen.limit],[3,[],3])
 // Moving a stop gives its old place back, and moving it again gives back the second.
 const id=seen.stops[0].id
 await app.staff({action:'move',id,day:add(day,1),slot:2})
 assert.deepEqual(await slotsOn(app,day),[0])
 assert.deepEqual(await slotsOn(app,add(day,1)),[0,1])
 await app.staff({action:'move',id,day,slot:0})
 assert.deepEqual(await slotsOn(app,day),[])
 assert.deepEqual(await slotsOn(app,add(day,1)),[0,1,2])
 await assert.rejects(app.staff({action:'move',id,day,slot:1}),full)
 console.log('PASS three a day, one per window, and moves return the old place')
}
{
 const env=shop(),app=service(env,start),day=options(start)[0]
 const plan=await buy(app,start,day,1,true)
 for(const n of [0,7,14,21,28,280])await assert.rejects(service(env,start+Math.max(0,n-2)*864e5).hold({day:add(day,n),slot:1,weekly:false}),full)
 // One moved week opens for a single order, never for another weekly plan.
 await app.staff({action:'move',id:plan.stops[1].id,day:add(day,8),slot:0})
 assert.ok((await slotsOn(app,add(day,7))).includes(1))
 assert.ok(!(await slotsOn(app,add(day,7),true)).includes(1))
 await assert.rejects(app.hold({day:add(day,7),slot:1,weekly:true}),full)
 const later=await app.staff({action:'calendar',day:add(day,28)})
 assert.deepEqual([later[0].stops.length,later[0].held],[0,[1]])
 // Refunding a renewal keeps the deliveries paid for in the month before.
 const next=service(env,start+28*864e5-6*36e5)
 await next.tick()
 await service(env,start+28*864e5).tick()
 const state=await app.status(plan.id)
 assert.equal(state.bills.length,2)
 await app.stop(plan.id)
 await app.staff({action:'refund',id:state.bills[0].id,amount:35000})
 const after=await app.status(plan.id)
 assert.equal(after.state,'stopped')
 assert.equal(after.next,null)
 await assert.rejects(app.hold({day,slot:1,weekly:false}),full)
 assert.deepEqual((await app.staff({action:'calendar',day:add(day,28)}))[0].held,[])
 await app.staff({action:'refund',id:state.bills[1].id,amount:35000})
 assert.equal((await app.status(plan.id)).state,'refunded')
 assert.ok((await slotsOn(app,day)).includes(1))
 console.log('PASS weekly plans, moved weeks, renewals and refunds')
}
{
 const env=shop(),app=service(env,start),day=options(start)[8]
 await buy(app,start,day,0,false)
 assert.deepEqual(await app.staff({action:'close',day}),{ok:true,stops:1})
 await app.staff({action:'close',day})
 await assert.rejects(app.hold({day,slot:1,weekly:false}),full)
 assert.deepEqual(await slotsOn(app,day),[])
 // A weekly plan may not start when one of its first four dates is a day off.
 await assert.rejects(app.hold({day:add(day,-7),slot:1,weekly:true}),full)
 assert.deepEqual(await slotsOn(app,add(day,-7),true),[])
 assert.deepEqual(await slotsOn(app,add(day,-7)),[0,1,2])
 const [seen]=await app.staff({action:'calendar',day})
 assert.deepEqual([seen.closed,seen.stops.length],[true,1])
 await app.tick()
 await assert.rejects(app.hold({day,slot:1,weekly:false}),full)
 await app.staff({action:'open',day})
 assert.deepEqual(await slotsOn(app,day),[1,2])
 for(const bad of ['2027-02-30','2020-01-01','x',undefined])await assert.rejects(app.staff({action:'close',day:bad}),/invalid/)
 console.log('PASS days off')
}
{
 const days=y=>Array.from({length:366},(_,i)=>add(y+'-01-01',i)).filter(d=>d.startsWith(y)&&holiday(d)).map(d=>d.slice(5)).join(' ')
 assert.equal(days('2026'),'01-01 01-19 02-16 05-25 06-19 07-04 09-07 10-12 11-11 11-26 12-24 12-25')
 assert.equal(days('2027'),'01-01 01-18 02-15 05-31 06-19 07-04 09-06 10-11 11-11 11-25 12-24 12-25')
 assert.equal(days('2028'),'01-01 01-17 02-21 05-29 06-19 07-04 09-04 10-09 11-11 11-23 12-24 12-25')
 const env=shop(),app=service(env,Date.parse('2026-12-22T18:00:00Z'))
 const offered=(await app.availability(false)).map(x=>x.day)
 assert.deepEqual(offered,['12-23','12-26','12-27','12-28','12-29','12-30','12-31'].map(d=>'2026-'+d).concat(['02','03','04','05'].map(d=>'2027-01-'+d)))
 for(const day of ['2026-12-24','2026-12-25','2027-01-01'])for(const weekly of [true,false])await assert.rejects(app.hold({day,slot:0,weekly}),full)
 // January 18 is a holiday, so a Monday plan can not start on December 28 or January 4.
 for(const day of ['2026-12-28','2027-01-04']){
  assert.deepEqual(await slotsOn(app,day,true),[])
  await assert.rejects(app.hold({day,slot:0,weekly:true}),full)
  assert.deepEqual(await slotsOn(app,day),[0,1,2])
 }
 const stop=(await buy(app,Date.parse('2026-12-22T18:00:00Z'),'2026-12-23',0,false)).stops[0].id
 await assert.rejects(app.staff({action:'move',id:stop,day:'2026-12-24',slot:0}),full)
 const seen=async()=>(await app.staff({action:'calendar',day:'2026-12-22'})).filter(d=>d.closed).map(d=>d.day)
 assert.deepEqual(await seen(),['2026-12-24','2026-12-25','2027-01-01'])
 for(const day of ['2026-12-24','2026-12-24'])await app.staff({action:'open',day})
 assert.deepEqual(await slotsOn(app,'2026-12-24'),[0,1,2])
 await app.tick()
 await app.hold({day:'2026-12-24',slot:0,weekly:false})
 assert.deepEqual(await seen(),['2026-12-25','2027-01-01'])
 await app.staff({action:'close',day:'2026-12-24'})
 assert.deepEqual(await slotsOn(app,'2026-12-24'),[])
 await assert.rejects(app.hold({day:'2026-12-24',slot:1,weekly:false}),full)
 console.log('PASS holidays')
}
{
 // Bookings made under the old limit stay. Their day takes no more, and staff can spread them out.
 const env=shop(),app=service(env,start),day=options(start)[3]
 const first=await buy(app,start,day,0,false)
 for(const id of ['old-a','old-b','old-c'])await env.DB.prepare("INSERT INTO reservations(id,day,ends,slot,weekday,weekly,state,expires,created) VALUES(?,?,?,?,?,0,'active',0,0)").bind(id,day,day,0,dow(day)).run()
 assert.deepEqual(await slotsOn(app,day),[])
 await assert.rejects(app.hold({day,slot:2,weekly:false}),full)
 await env.DB.prepare("DELETE FROM reservations WHERE id='old-c'").bind().run()
 const open=await app.staff({action:'openings',id:first.stops[0].id})
 assert.deepEqual(open.find(x=>x.day===day).slots,[1,2])
 await app.staff({action:'move',id:first.stops[0].id,day,slot:2})
 assert.deepEqual(await slotsOn(app,day),[])
 console.log('PASS older double bookings')
}
// Random use. The offered windows must match what a booking accepts, and no
// date may ever hold more than three deliveries or two in one window.
let seed=7
const pick=n=>(seed=(seed*48271)%2147483647)%n
let tried=0,taken=0
for(let round=0;round<12;round++){
 const env=shop(),stops=[]
 let now=start
 for(let step=0;step<70;step++){
  if(!pick(9))now+=864e5
  const app=service(env,now),days=options(now),day=days[pick(14)],slot=pick(3),weekly=!pick(3)
  const act=pick(12)
  if(act<8){
   const offered=(await slotsOn(app,day,weekly)).includes(slot)
   const got=await buy(app,now,day,slot,weekly).catch(e=>{assert.match(e.message,full)})
   assert.equal(!!got,offered)
   tried++
   if(got){taken++;stops.push(...got.stops)}
  }else if(act<10&&stops.length){
   const {id}=stops[pick(stops.length)]
   const open=(await app.staff({action:'openings',id})).find(x=>x.day===day)?.slots.includes(slot)
   const [before]=(await env.DB.prepare('SELECT day,slot FROM stops WHERE id=?').bind(id).all()).results
   const same=before.day===day&&before.slot===slot
   const moved=await app.staff({action:'move',id,day,slot}).then(()=>true,e=>{assert.match(e.message,same?/invalid/:full);return false})
   assert.equal(moved,!!open&&!same)
  }else await app.staff({action:act===10?'close':'open',day})
  // A series from an earlier week would need a renewal to grow, so look at paid stops and claims together.
  for(const from of [days[0],add(days[0],14)])for(const d of await app.staff({action:'calendar',day:from})){
   const all=[...d.stops.map(s=>s.slot),...d.held]
   assert.ok(all.length<=3&&new Set(all).size===all.length,JSON.stringify(d))
  }
 }
}
assert.ok(taken>150&&taken<tried)
console.log('PASS',tried,'random bookings,',taken,'accepted, never above three a day')
