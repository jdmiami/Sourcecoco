import {requireOK,square,mode,uid} from './square.mjs'
const enc=new TextEncoder()
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),x=>x.toString(16).padStart(2,'0')).join('')
export const validCompany=c=>typeof c==='string'&&c.length<=80&&!/[\p{C}<>\u2028\u2029]/u.test(c)&&!/(?:https?:|www\.|@)/i.test(c)
const cleanEmail=e=>String(e||'').trim().toLowerCase()
const sid=()=>uid()+uid()
export async function account(env,body,session,client,now=Date.now()){
 const q=(sql,...args)=>env.DB.prepare(sql).bind(...args)
 const op=body.op
 async function limit(scope,key,period,max){
  const k='acct-'+scope+'-'+await digest(key+'/'+Math.floor(now/period))
  const row=await q('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET hits=hits+1 RETURNING hits',k,now+period).first()
  requireOK(row.hits<=max,'slow',429)
 }
 if(op==='start'){
  const email=cleanEmail(body.email)
  requireOK(email.length<=150&&/^[-a-z0-9_+.]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email))
  await limit('ip',client,600000,12)
  await limit('mail',email,600000,4)
  const id=uid(), expires=now+600000
  const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0')
  const proof=await digest(env.GATEWAY_KEY+':otp:'+id+':'+code)
  await env.DB.batch([q('DELETE FROM signins WHERE expires<=?',now),q('DELETE FROM sessions WHERE expires<=?',now),
   q('INSERT INTO signins(id,email,proof,expires) VALUES(?,?,?,?)',id,email,proof,expires)])
  // Only the authenticated server gateway receives this, for SMTP delivery.
  return {id,code,email,expires}
 }
 if(op==='verify'){
  await limit('verify',client,600000,30)
  requireOK(typeof body.id==='string'&&typeof body.code==='string'&&/^\d{6}$/.test(body.code),'invalid_code',400)
  const proof=await digest(env.GATEWAY_KEY+':otp:'+body.id+':'+body.code)
  const row=await q('DELETE FROM signins WHERE id=? AND proof=? AND expires>? AND attempts<5 RETURNING email',body.id,proof,now).first()
  if(!row){
   await q('UPDATE signins SET attempts=attempts+1 WHERE id=? AND attempts<5',body.id).run()
   requireOK(false,'invalid_code',400)
  }
  const token=sid()
  await env.DB.batch([q('INSERT INTO profiles(email,updated) VALUES(?,?) ON CONFLICT DO NOTHING',row.email,now),
    q('INSERT INTO sessions VALUES(?,?,?)',await digest(token),row.email,now+14*86400000)])
  return {token}
 }
 const hash=await digest(session||'')
 if(op==='logout'){
  await q('DELETE FROM sessions WHERE digest=?',hash).run()
  return {ok:true}
 }
 const user=session&&await q('SELECT p.* FROM profiles p JOIN sessions s ON p.email=s.email WHERE s.digest=? AND s.expires>?',hash,now).first()
 requireOK(user,'signin',401)
 const email=user.email
 if(op==='save'){
  const {name,phone,company,address,zip}=body
  requireOK([name,phone,address,zip].every(v=>typeof v==='string'&&v.length<=150&&!/[\p{C}<>]/u.test(v))&&validCompany(company)&&(!zip||/^\d{5}$/.test(zip))&&(!phone||/^1?\d{10}$/.test(phone.replace(/[ ().+-]/g,''))))
  await q('UPDATE profiles SET name=?,phone=?,company=?,address=?,zip=?,updated=? WHERE email=?',name.trim(),phone.trim(),company.trim(),address.trim(),zip,now,email).run()
  return {ok:true}
 }
 if(op==='profile')return {profile:user}
 const owned=`FROM reservations r JOIN bills b ON b.reservation=r.id LEFT JOIN invoice_jobs j ON b.id=j.bill
 WHERE lower(trim(json_extract(r.details,'$.email')))=? AND b.mode=?`
 if(op==='history'){
  const offset=Number.isSafeInteger(body.offset)&&body.offset>0?body.offset:0
  const {results}=await q(`SELECT b.id,b.cycle,b.amount,b.status,b.created,b.receipt,b.paid,b.refund IS NOT NULL AS refund,
    r.id AS reservation,r.state,r.weekly,r.next_bill,r.day,r.slot,j.state AS invoice_state,j.expires,j.url,
    json_extract(r.details,'$.company') AS company,json_extract(r.details,'$.qty') AS qty,
    json_extract(r.details,'$.extra') AS extra,json_extract(r.details,'$.cold') AS cold
    ${owned} ORDER BY b.created DESC,b.id LIMIT 21 OFFSET ?`,email,mode(env),offset).all()
  return {profile:user,more:results.length>20,bills:results.slice(0,20).map(b=>{
   const payable=b.status==='pending'&&b.state==='paying'&&b.invoice_state==='sent'&&b.expires>now
   return {...b,payable,url:payable?b.url:null}
  })}
 }
 if(op==='company'){
  requireOK(typeof body.bill==='string'&&validCompany(body.company))
  await limit('edit',email,600000,10)
  const company=body.company.trim()
  const bill=await q(`SELECT b.id,b.sq_order,b.amount,j.invoice,r.id AS reservation,r.details ${owned}
   AND b.id=? AND b.status='pending' AND r.state='paying' AND j.state='sent' AND j.expires>?`,email,mode(env),body.bill,now).first()
  requireOK(bill?.invoice,'closed',409)
  const d=JSON.parse(bill.details)
  const result=await square(env).editCompany(bill,d,company)
  const changed=await q("UPDATE reservations SET details=json_set(details,'$.company',?) WHERE id=? AND state='paying'",company,bill.reservation).run()
  requireOK(changed.meta.changes===1,'closed',409)
  if(result.public_url)await q("UPDATE invoice_jobs SET url=? WHERE bill=? AND state='sent'",result.public_url,bill.id).run()
  return {ok:true}
 }
 requireOK(false)
}
