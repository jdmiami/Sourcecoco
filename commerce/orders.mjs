import {validCompany} from './accounts.mjs'
import {zones,windows,destinations,price,miami,options,dates,dow,add,holiday,available,occupying,finalDay,windowCap,dayCap,consentVersion,contactOK} from './rules.mjs'
import {square,uid,requireOK,Problem,mode} from './square.mjs'
export const states=['Paid','Scheduled','Harvesting','En route','Arrived','Delivered']
const db=env=>(sql,...v)=>env.DB.prepare(sql).bind(...v)
const changes=r=>r.meta.changes
const money=n=>'$'+(n/100).toFixed(2)
const billCode=()=> 'SC-MIA-'+uid().replaceAll('-','').slice(0,20).toUpperCase()
const claims="(state IN ('paying','active','stopped','moved','failed') OR (state='held' AND expires>?1))"
export function service(env,now=Date.now()){
 const q=db(env),sq=square(env),kind=mode(env)
 const all=async(...args)=>(await q(...args).all()).results
 const first=(...args)=>q(...args).first()
 const run=(...args)=>q(...args).run()
 const group=id=>first('SELECT * FROM reservations WHERE id=?',id)
 const bill=id=>first('SELECT * FROM bills WHERE id=?',id)
 const getSlot=(day,slot)=>{
  requireOK(options(now).includes(day)&&Number.isInteger(slot)&&windows[slot],'unavailable',409)
 }
 // Bookings that end on or after a date, the dates each one has given back,
 // and the days off. `moving` leaves out the stop that is about to move.
 async function load(from,moving=''){
  const rows=await all('SELECT id,day,ends,slot,weekday,weekly FROM reservations WHERE '+claims+' AND ends>=?2 AND id IS NOT (SELECT moved_claim FROM stops WHERE id=?3)',now,from,moving)
  const gaps=await all("SELECT b.reservation,s.original_day FROM stops s JOIN bills b ON b.id=s.bill WHERE s.original_day>=?1 AND (s.moved_claim IS NOT NULL OR s.state='Canceled' OR s.id=?2)",from,moving)
  const marks=await all("SELECT day,state FROM reservations WHERE state IN ('closed','open') AND day>=?1",from)
  const marked=state=>marks.filter(x=>x.state===state).map(x=>x.day),opened=marked('open')
  // Six weeks cover the calendar and the four dates of a new weekly plan.
  const closed=[...marked('closed'),...Array.from({length:42},(_,i)=>add(from,i)).filter(d=>holiday(d)&&!opened.includes(d))]
  return {closed,rows:rows.map(r=>({...r,free:gaps.filter(g=>g.reservation===r.id).map(g=>g.original_day)}))}
 }
 async function availability(weekly,moving){
  const {rows,closed}=await load(options(now)[0],moving)
  return options(now).map(day=>({day,slots:[0,1,2].filter(t=>available(rows,day,t,weekly,closed))})).filter(x=>x.slots.length)
 }
 // The limits are checked inside the INSERT, so two customers can never take
 // the same place. Keep this in step with available() in rules.mjs.
 function reserve(id,day,slot,weekly,state='held',moving=''){
  getSlot(day,slot)
  const until=weekly?finalDay:day
  return q(`WITH live AS (SELECT day,ends,slot FROM reservations WHERE ${claims} AND weekday=?3 AND ends>=?4 AND day<=?5
    AND id IS NOT (SELECT moved_claim FROM stops WHERE id=?12)
    AND (?7=1 AND weekly=1 OR NOT EXISTS(SELECT 1 FROM stops s JOIN bills b ON b.id=s.bill
     WHERE b.reservation=reservations.id AND s.original_day=CASE WHEN ?7=1 THEN reservations.day ELSE ?4 END
     AND (s.moved_claim IS NOT NULL OR s.state='Canceled' OR s.id=?12)))),
   check_dates(d) AS (SELECT ?4 UNION SELECT day FROM live WHERE day>=?4)
   INSERT INTO reservations(id,day,ends,slot,weekday,weekly,state,expires,created)
   SELECT ?6,?4,?5,?2,?3,?7,?8,?9,?1 WHERE NOT EXISTS(
    SELECT 1 FROM check_dates WHERE (SELECT COUNT(*) FROM live WHERE day<=d AND ends>=d)>=?11
     OR (SELECT COUNT(*) FROM live WHERE slot=?2 AND day<=d AND ends>=d)>=?10)
   AND NOT EXISTS(SELECT 1 FROM reservations WHERE state='closed' AND (day=?4 OR
    ?7=1 AND day IN (date(?4,'+7 day'),date(?4,'+14 day'),date(?4,'+21 day'))))
   AND NOT EXISTS(SELECT 1 FROM json_each(?13) h WHERE NOT EXISTS(SELECT 1 FROM reservations WHERE state='open' AND day=h.value))`,
    now,slot,dow(day),day,until,id,+weekly,state,now+600000,windowCap,dayCap,moving,JSON.stringify(dates(day,!!weekly).filter(holiday)))
 }
 async function hold({day,slot,weekly}){
  requireOK(typeof weekly==='boolean')
  const id=uid()
  requireOK(changes(await reserve(id,day,slot,weekly).run()),'unavailable',409)
  return {id,expires:now+600000,days:dates(day,weekly)}
 }
 async function release(id){await run("DELETE FROM reservations WHERE state='held' AND id=?",id);return {ok:true}}
 function validate(r,data){
  requireOK(r&&r.state==='held'&&r.expires>now,'expired',409)
  getSlot(r.day,r.slot)
  const {plan,qty,extra,cold,time,day,zone,destination,address,zip,name,phone,email,entrance,lang}=data
  const d={plan,qty,extra,cold,time,day,zone,destination,address,zip,name,phone,email,entrance,lang}
  requireOK([0,1].includes(plan)&&Number.isInteger(qty)&&qty>=1&&qty<=12&&typeof extra==='boolean'&&contactOK(d)&&['en','es'].includes(lang))
  requireOK(r.day===day&&r.slot===time&&!!r.weekly===(plan===0),'changed',409)
  requireOK(validCompany(data.company??''))
  d.company=(data.company||'').trim()
  return d
 }
 async function quote({id,data}){
  const r=await group(id),d=validate(r,data)
  return {amount:await sq.calculate(d),dates:dates(r.day,!!r.weekly),next:r.weekly?add(miami(now).slice(0,10),28):null,expires:r.expires}
 }
 // A batch code has 74 random bits. Never expose the customer's details
 // or place the email or private management token in server URL logs.
 async function recover({code,email}){
  requireOK(typeof code==='string'&&typeof email==='string'&&email.length<=150,'missing',404)
  const number=code.trim().toUpperCase()
  requireOK(/^SC-MIA-[0-9A-F]{20}$/.test(number),'missing',404)
  const r=await first("SELECT r.id,r.details FROM reservations r JOIN bills b ON b.reservation=r.id WHERE b.id=? AND b.mode=? AND b.paid IS NOT NULL",number,kind)
  requireOK(r&&JSON.parse(r.details).email.toLowerCase()===email.trim().toLowerCase(),'missing',404)
  return {id:r.id}
 }
 async function status(id){
  const r=await group(id)
  requireOK(r&&!['held','moved'].includes(r.state),'missing',404)
  const list=await all('SELECT id,status,amount,cycle,receipt,CAST(refund AS INTEGER) AS refunded FROM bills WHERE reservation=? ORDER BY cycle DESC',id)
  const stops=await all('SELECT s.id,s.day,s.slot,s.state,s.bill FROM stops s JOIN bills b ON b.id=s.bill WHERE b.reservation=? ORDER BY day',id)
  const job=r.state==='paying'&&list.length?await first('SELECT state,url,expires FROM invoice_jobs WHERE bill=?',list[0].id):null
  return {state:r.state,next:r.next_bill,weekly:!!r.weekly,bills:list,stops,invoice:job||undefined}
 }
 async function paid(b,p){
  requireOK(p.status==='COMPLETED'&&p.order_id===b.sq_order&&p.location_id===env.SQUARE_LOCATION_ID&&p.amount_money.amount===b.amount&&p.amount_money.currency==='USD','mismatch',409)
  if(b.status==='paid')return
  const r=await group(b.reservation)
  const start=add(r.day,b.cycle*28)
  // An atomic batch publishes the schedule and confirmation together.
  const statements=[
   q("UPDATE bills SET status='paid',payment=?,receipt=?,paid=?,notice='pending' WHERE id=? AND status='pending'",p.id,p.receipt_url||null,now,b.id),
   q(`UPDATE reservations SET state='active',next_bill=? WHERE id=? AND state='paying'
    AND canceled IS NULL AND EXISTS(SELECT 1 FROM bills WHERE id=? AND status='paid')
    AND (SELECT MAX(cycle) FROM bills WHERE reservation=?)=?`,r.weekly?add(miami(r.authorized).slice(0,10),28*(b.cycle+1)):null,r.id,b.id,r.id,b.cycle)
  ]
  for(const [i,day] of dates(start,!!r.weekly).entries())statements.push(q(`INSERT OR IGNORE INTO stops(id,bill,original_day,day,slot)
    SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM bills WHERE id=? AND status='paid')`,b.id+'-'+i,b.id,day,day,r.slot,b.id))
  await env.DB.batch(statements)
 }
 async function fail(b,reason){
  const r=await group(b.reservation)
  const end=b.cycle?add(r.day,(b.cycle-1)*28+21):add(r.day,-1)
  await env.DB.batch([q("UPDATE bills SET status='failed',notice='pending' WHERE id=? AND status='pending'",b.id),
   q("UPDATE reservations SET state='failed',ends=?,next_bill=NULL WHERE id=? AND state='paying' AND EXISTS(SELECT 1 FROM bills WHERE id=? AND status='failed')",end,r.id,b.id)])
  throw new Problem(reason,402)
 }
 // Keep the slot claimed until Square confirms either payment or cancellation.
 // Persist the draft before publishing so a lost response never sends a second invoice.
 async function invoiceState(b,invoice){
  requireOK(invoice.order_id===b.sq_order&&invoice.location_id===env.SQUARE_LOCATION_ID,'mismatch',409)
  if(invoice.status==='PAYMENT_PENDING'){
   await run("UPDATE invoice_jobs SET state='processing',url=NULL WHERE bill=?",b.id)
   return
  }
  if(invoice.status==='PAID'){
   const payment=await sq.lookup(b)
   if(payment?.status==='COMPLETED')await paid(b,payment)
   return
  }
  if(['CANCELED','FAILED'].includes(invoice.status))return fail(b,'expired').catch(e=>{if(e.status!==402)throw e})
  if(invoice.status==='UNPAID'){
   await run("UPDATE invoice_jobs SET state='sent',url=? WHERE bill=?",invoice.public_url||null,b.id)
  }
 }
 async function refreshInvoice(b){
  if(!b.invoice){
   // No publish is possible before its ID is stored. Fence late responses.
   if(now>=b.expires&&changes(await run("UPDATE invoice_jobs SET state='expired' WHERE bill=? AND invoice IS NULL",b.id)))return fail(b,'expired')
   return
  }
  let inv=await sq.invoice(b.invoice)
  if(inv.status==='DRAFT'){
   if(now>=b.expires)return fail(b,'expired')
   inv=await sq.publish(inv.id,inv.version)
  }
  if(inv.status==='UNPAID'&&now>=b.expires)inv=await sq.cancelInvoice(inv.id,inv.version)
  await invoiceState(b,inv)
 }
 async function charge(b,token,byEmail=false){
  const r=await group(b.reservation),d=JSON.parse(r.details)
  requireOK(r.state==='paying'&&b.mode===kind&&b.status==='pending','pending',409)
  let source=token||r.card,customer=r.customer
  try{
   if(!customer){
    customer=await sq.customer(b.id,d)
    await run('UPDATE reservations SET customer=? WHERE id=?',customer,r.id)
   }
   if(r.weekly&&!r.card){
    source=await sq.card(b.id,customer,token)
    await run('UPDATE reservations SET card=? WHERE id=?',source,r.id)
   }
   if(!b.sq_order){
    const o=await sq.create(b.id,d,customer,add(r.day,28*b.cycle))
    requireOK(o.total_money.amount===b.amount && o.total_money.currency==='USD','price_changed',409)
    b.sq_order=o.id
    await run('UPDATE bills SET sq_order=? WHERE id=?',o.id,b.id)
   }
   if(byEmail){
    const draft=await sq.draft(b,customer,d)
    requireOK(changes(await run("UPDATE invoice_jobs SET invoice=? WHERE bill=? AND state='creating' AND invoice IS NULL",draft.id,b.id)),'pending',409)
    await invoiceState(b,await sq.publish(draft.id,draft.version))
    return
   }
   const p=await sq.pay(b,customer,source,d)
   if(['FAILED','CANCELED'].includes(p.status))return fail(b,'declined')
   if(p.status!=='COMPLETED')throw new Problem('pending',409)
   await paid(b,p)
  }catch(e){
   if(e.message==='declined')return fail(b,'declined')
   if(e.message==='price_changed')return fail(b,'price_changed')
   // A timeout is not a decline. Never unlock a second attempt on uncertainty.
   if(!b.sq_order||byEmail&&!(await first('SELECT invoice FROM invoice_jobs WHERE bill=?',b.id))?.invoice)return fail(b,'setup')
   throw new Problem('pending',409)
  }
 }
 async function pay({id,data,source,amount,consent,next,method}){
  requireOK(kind!=='offline','offline',503)
  const r=await group(id)
  if(r?.state==='active')return status(id)
  if(r?.state==='paying')throw new Problem('pending',409)
  const d=validate(r,data),number=billCode()
  const byEmail=method==='invoice'
  if(byEmail){
   requireOK(d.plan===1&&!r.weekly&&kind!=='fixture'&&!source,'invalid')
   const recipient=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(d.email.trim().toLowerCase()))
   const key='invoice-'+Array.from(new Uint8Array(recipient).slice(0,16)).join('-')+'-'+Math.floor(now/3600000)
   const count=await first("INSERT INTO limits VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET hits=hits+1 RETURNING hits",key,now+3700000)
   requireOK(count.hits<=2,'slow',429)
  }
  else requireOK(typeof source==='string'&&source.length>2&&source.length<1000)
  if(r.weekly)requireOK(consent===consentVersion&&next===add(miami(now).slice(0,10),28),'consent')
  requireOK(amount===await sq.calculate(d),'price_changed',409)
  const at=env.CLOCK_TEST?now:Math.max(now,Date.now())
  const steps=[
   q("UPDATE reservations SET details=?,state='paying',consent=?,authorized=?,attempt=attempt+1 WHERE id=? AND state='held' AND expires>?",JSON.stringify(d),r.weekly?consent:null,now,id,at),
   q(`INSERT INTO bills(id,reservation,cycle,amount,mode,status,created) SELECT ?,?,0,?,?,'pending',? WHERE changes()=1`,number,id,amount,kind,now)]
  if(byEmail)steps.push(q("INSERT INTO invoice_jobs(bill,state,expires) SELECT ?,'creating',? WHERE changes()=1",number,now+1800000))
  const result=await env.DB.batch(steps)
  requireOK(changes(result[0])&&changes(result[1]),'expired',409)

  await charge(await bill(number),source,byEmail)
  return status(id)
 }
 async function stop(id){
  const r=await group(id)
  requireOK(r?.weekly&&r.state==='active','pending',409)
  const n=await first("SELECT MAX(cycle) AS n FROM bills WHERE reservation=? AND status='paid'",id)
  const end=add(r.day,28*n.n+21)
  requireOK(changes(await run("UPDATE reservations SET state='stopped',ends=?,next_bill=NULL,canceled=? WHERE id=? AND state='active'",end,now,id)),'pending',409)
  return status(id)
 }
 async function renew(r){
  const last=await first('SELECT * FROM bills WHERE reservation=? ORDER BY cycle DESC LIMIT 1',r.id)
  requireOK(last.status==='paid'&&last.mode===kind&&r.consent===consentVersion&&r.card&&r.customer,'renewal',409)
  const id=billCode()
  const result=await env.DB.batch([
   q("UPDATE reservations SET state='paying' WHERE id=? AND state='active' AND canceled IS NULL AND next_bill=? AND next_bill<=?",r.id,r.next_bill,miami(now).slice(0,10)),
   q(`INSERT INTO bills(id,reservation,cycle,amount,mode,status,created) SELECT ?,?,?,?,?,'pending',? WHERE changes()=1`,id,r.id,last.cycle+1,last.amount,kind,now)])
  if(changes(result[1]))await charge(await bill(id))
 }
 // What a refund covers. A single order is always refunded in full. A weekly
 // customer gets back the unused deliveries, plus the latest one if unhappy with it.
 async function refundable(id){
  const b=await bill(id)
  requireOK(b&&b.mode===kind&&['paid','refunding'].includes(b.status),'invalid')
  const r=await group(b.reservation)
  requireOK(r.state!=='paying'&&!(r.weekly&&r.state==='active'),'stop_first')
  const stops=await all('SELECT day,state FROM stops WHERE bill=? ORDER BY day',id)
  const done=stops.filter(s=>s.state==='Delivered'),unused=stops.length-done.length
  const share=n=>({count:n,amount:Math.round(b.amount*n/stops.length)})
  return {b,done,quote:{total:b.amount,weekly:!!r.weekly,unused:share(r.weekly?unused:stops.length),
   unhappy:r.weekly&&done.length?{...share(unused+1),day:done.at(-1).day}:null}}
 }
 // `refund` holds the agreed amount in cents while Square works, then "amount:id".
 async function startRefund(id,unhappy,amount){
  const {b,done,quote}=await refundable(id)
  if(b.status==='paid'){
   const share=unhappy===true?quote.unhappy:quote.unused
   requireOK(share&&share.amount>0,'delivered')
   requireOK(amount===share.amount,'changed',409)
   requireOK(changes(await run(`UPDATE bills SET status='refunding',refund=? WHERE id=? AND status='paid'
     AND (SELECT COUNT(*) FROM stops WHERE bill=? AND state='Delivered')=?`,String(amount),id,id,done.length)),'changed',409)
  }
  // Asking again reuses the first amount and key, so Square never refunds twice.
  const saved=await bill(id),refund=await sq.refund(saved,parseInt(saved.refund)||saved.amount)
  await refundDone(saved,refund)
  return {status:refund.status}
 }
 async function refundDone(b,refund){
  if(refund.status!=='COMPLETED'||b.refund?.includes(':'))return
  const amount=refund.amount_money?.amount??b.amount
  // A different amount was refunded by hand in Square. Staff settle the deliveries.
  if(amount!==b.amount&&String(amount)!==b.refund){await run("UPDATE bills SET status='partial' WHERE id=?",b.id);return}
  const r=await group(b.reservation)
  // A bill settled here has no deliveries left to protect.
  const kept=await first("SELECT MAX(cycle) AS n FROM bills WHERE reservation=? AND cycle<? AND (status IN ('paid','refunding') OR status='partial' AND COALESCE(refund,'') NOT LIKE '%:%')",r.id,b.cycle)
  await env.DB.batch([
   q("UPDATE bills SET status=?,refund=?,notice='pending' WHERE id=?",amount===b.amount?'refunded':'partial',amount+':'+refund.id,b.id),
   q("UPDATE reservations SET state='released' WHERE id IN (SELECT moved_claim FROM stops WHERE bill=?)",b.id),
   q("UPDATE stops SET state='Canceled' WHERE bill=? AND state!='Delivered'",b.id),
   // Deliveries paid for in an earlier cycle keep their place.
   q(`UPDATE reservations SET next_bill=NULL,canceled=?1,
     state=CASE WHEN ?3 IS NULL THEN 'refunded' ELSE 'stopped' END,ends=COALESCE(?3,ends)
    WHERE id=?2 AND NOT EXISTS(SELECT 1 FROM bills WHERE reservation=?2 AND cycle>?4
     AND (status IN ('pending','paid','refunding') OR status='partial' AND COALESCE(refund,'') NOT LIKE '%:%'))`,
    now,b.reservation,kept?.n==null?null:add(r.day,28*kept.n+21),b.cycle)])
 }
 async function event(e){
  if(await first("SELECT id FROM events WHERE id=?",e.event_id))return
  if(e.type==='payment.updated'||e.type==='payment.created'){
   const payment=await sq.check(e.data.id)
   const b=await first('SELECT * FROM bills WHERE sq_order=? AND mode=?',payment.order_id||'',kind)
   if(b?.status==='pending'){
    if(payment.status==='COMPLETED')await paid(b,payment)
    else if(['CANCELED','FAILED'].includes(payment.status)&&!await first('SELECT 1 FROM invoice_jobs WHERE bill=?',b.id))await fail(b,'declined').catch(err=>{if(err.status!==402)throw err})
   }
  }
  if(e.type==='refund.updated'||e.type==='refund.created'){
   const refund=await sq.refundStatus(e.data.id)
   const b=await first("SELECT * FROM bills WHERE payment=? AND mode=?",refund.payment_id,kind)
   if(b&&b.status!=='refunded')await refundDone(b,refund)
  }
  await run('INSERT OR IGNORE INTO events VALUES(?,?,?)',e.event_id,e.type,now)
 }
 const realDay=day=>requireOK(typeof day==='string'&&/^\d{4}-\d\d-\d\d$/.test(day)&&!isNaN(Date.parse(day))&&add(day,0)===day)
 const booked=(from,to)=>all("SELECT s.id,s.day,s.slot,s.state,r.details FROM stops s JOIN bills b ON b.id=s.bill JOIN reservations r ON r.id=b.reservation WHERE s.day BETWEEN ? AND ? AND s.state!='Canceled' ORDER BY s.day,s.slot,s.id",from,to)
 // Two weeks at a glance. `held` lists windows taken without a paid stop yet:
 // a checkout in progress, or a weekly customer's place after the paid weeks.
 async function calendar(from){
  realDay(from)
  const {rows,closed}=await load(from),stops=await booked(from,add(from,13))
  return Array.from({length:14},(_,i)=>{
   const day=add(from,i),mine=stops.filter(s=>s.day===day),held=occupying(rows,day,day).map(x=>x.slot)
   for(const s of mine)if(held.includes(s.slot))held.splice(held.indexOf(s.slot),1)
   return {day,limit:dayCap,closed:closed.includes(day),held:held.sort(),stops:mine.map(({details,...s})=>{
    const d=JSON.parse(details)
    return {...s,name:d.name,zone:d.zone,qty:d.qty}
   })}
  })
 }
 // A day off, or a holiday to work on, is stored as one row, so a booking checks
 // it in the same INSERT.
 async function dayOff(day,closing){
  realDay(day)
  const today=miami(now).slice(0,10)
  requireOK(day>=today&&day<=add(today,400))
  // One row at most: `closed` for a day off, or `open` to work on a holiday.
  const state=closing?'closed':'open',sql=[q("DELETE FROM reservations WHERE state IN ('closed','open') AND day=?",day)]
  if(closing!==holiday(day))sql.push(q("INSERT INTO reservations(id,day,ends,slot,weekday,weekly,state,expires,created) VALUES(?,?,?,0,?,0,?,0,?)",state+'-'+day,day,day,dow(day),state,now))
  await env.DB.batch(sql)
  return {ok:true,stops:(await booked(day,day)).length}
 }
 async function staff({action,id,day,slot,state,returned,unhappy,amount,appleTerms}){
  if(action==='registerApple'&&appleTerms==='www.sourcecoco.com')return sq.registerApple()
  if(action==='list')return all(`SELECT s.*,b.status,b.amount,b.reservation,b.cycle,b.receipt,r.details,r.next_bill,r.state AS subscription FROM stops s JOIN bills b ON b.id=s.bill JOIN reservations r ON r.id=b.reservation WHERE s.day=? ORDER BY s.slot,s.id`,day)
  if(action==='exceptions')return all(`SELECT id,status,created,amount,notice FROM bills WHERE status NOT IN ('paid','refunded') AND NOT (status='partial' AND COALESCE(refund,'') LIKE '%:%') OR (mode!='fixture' AND notice NOT IN ('sent','portal')) ORDER BY created DESC LIMIT 100`)
  if(action==='calendar')return calendar(day)
  if(action==='close'||action==='open')return dayOff(day,action==='close')
  if(action==='openings'){
   requireOK(typeof id==='string')
   return availability(false,id)
  }
  if(action==='cancel')return stop(id)
  if(action==='refundQuote')return (await refundable(id)).quote
  if(action==='refund')return startRefund(id,unhappy,amount)
  const s=await first('SELECT s.*,b.status FROM stops s JOIN bills b ON b.id=s.bill WHERE s.id=?',id)
  requireOK(s?.status==='paid','invalid')
  if(action==='move'){
   requireOK(['Paid','Scheduled'].includes(s.state)&&!(day===s.day&&slot===s.slot),'invalid')
   const claim=uid()
   const sql=[reserve(claim,day,slot,false,'moved',s.id),q('UPDATE stops SET day=?,slot=?,moved_claim=? WHERE id=? AND day=? AND slot=? AND changes()=1',day,slot,claim,id,s.day,s.slot)]
   if(s.moved_claim)sql.push(q("UPDATE reservations SET state='released' WHERE id=? AND changes()=1",s.moved_claim))
   // Concurrent moves may both read the old stop. Retire any losing claim.
   sql.push(q("UPDATE reservations SET state='released' WHERE id=? AND NOT EXISTS(SELECT 1 FROM stops WHERE moved_claim=?)",claim,claim))
   const result=await env.DB.batch(sql)
   requireOK(changes(result[1]),'unavailable',409)
  }else if(action==='state'){
   requireOK(state===states[states.indexOf(s.state)+1]&&states.includes(state),'invalid')
   requireOK(changes(await run("UPDATE stops SET state=? WHERE id=? AND state=? AND EXISTS(SELECT 1 FROM bills WHERE id=? AND status='paid')",state,id,s.state,s.bill)),'pending',409)
  }else if(action==='jars'){
   requireOK(Number.isInteger(returned)&&returned>=0&&returned<=100)
   await run('UPDATE stops SET jars_returned=? WHERE id=?',returned,id)
  }else throw new Problem('invalid')
  return {ok:true}
 }
 async function notify(b){
  const r=await group(b.reservation),d=JSON.parse(r.details),es=d.lang==='es'
  const subject=b.status==='paid'?(es?'Entrega confirmada':'Delivery confirmed'):['refunded','partial'].includes(b.status)?(es?'Reembolso':'Refund'):(es?'Pago pendiente':'Payment issue')
  const stops=await all("SELECT day,slot FROM stops WHERE bill=? AND (state!='Canceled' OR ?!='partial') ORDER BY day",b.id,b.status)
  const link=env.SITE+'/manage.html#'+r.id
  const text=['Source Coco · '+b.id,subject+' · '+money(['refunded','partial'].includes(b.status)&&parseInt(b.refund)||b.amount),...stops.map(x=>x.day+' · '+windows[x.slot]+' Miami'),b.receipt,
   r.next_bill?(es?'Próximo cobro ':'Next charge ')+money(b.amount)+' · '+r.next_bill+' · '+(es?'cada cuatro semanas hasta cancelar':'every four weeks until canceled'):'',
   es?'Ver entregas o cancelar la renovación':'View deliveries or cancel renewal',link].filter(Boolean).join('\n')
  const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':b.id+'-'+b.status},body:JSON.stringify({from:env.MAIL_FROM,to:[d.email],subject:'Source Coco · '+subject,text})})
  if(res.ok)await run("UPDATE bills SET notice='sent' WHERE id=? AND status=?",b.id,b.status)
 }
 async function tick(){
  await run("DELETE FROM reservations WHERE state='held' AND expires<=?",now)
  await run("DELETE FROM limits WHERE expires<?",now)
  if(kind==='offline')return
  const each=async(rows,fn)=>{for(const x of rows)try{await fn(x)}catch(e){console.warn('Order needs attention',x.id.slice(-6),e.status||500)}}
  await each(await all("SELECT * FROM reservations WHERE state='active' AND next_bill<=? AND canceled IS NULL ORDER BY next_bill LIMIT 10",miami(now).slice(0,10)),renew)
  if(kind!=='fixture'){
   await each(await all("SELECT b.*,j.invoice,j.expires FROM bills b JOIN invoice_jobs j ON j.bill=b.id WHERE b.status='pending' AND b.mode=? AND b.created<? ORDER BY CASE WHEN j.state='processing' THEN 1 ELSE 0 END,j.expires LIMIT 20",kind,now-90000),refreshInvoice)
   await each(await all("SELECT * FROM bills WHERE status='pending' AND mode=? AND created<? AND NOT EXISTS(SELECT 1 FROM invoice_jobs WHERE bill=bills.id) ORDER BY created DESC LIMIT 10",kind,now-90000),async b=>{
    if(!b.sq_order)return
    const p=await sq.lookup(b)
    if(p?.status==='COMPLETED')await paid(b,p)
    else if(p&&['CANCELED','FAILED'].includes(p.status))await fail(b,'declined')
   })
   if(env.RECEIPT_MODE==='portal')await run("UPDATE bills SET notice='portal' WHERE mode=? AND notice='pending'",kind)
   else if(env.RESEND_API_KEY&&env.MAIL_FROM&&env.SITE)await each(await all("SELECT * FROM bills WHERE mode=? AND notice='pending' LIMIT 10",kind),notify)
  }
 }
 return {hold,release,availability,recover,quote,pay,status,stop,event,staff,tick}
}
