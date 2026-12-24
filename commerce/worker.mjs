import {account} from './accounts.mjs'
import {service} from './orders.mjs'
import {Problem,requireOK,mode} from './square.mjs'
import {site} from './site.mjs'
const encoder=new TextEncoder()
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}})
async function webhook(request,env){
 const signature=request.headers.get('x-square-hmacsha256-signature')
 const url=env.SQUARE_WEBHOOK_URL,secret=env.SQUARE_WEBHOOK_SIGNATURE_KEY
 requireOK(signature&&secret&&url&&url===request.url&&['sandbox','production'].includes(env.SQUARE_ENV),'forbidden',403)
 const body=await request.text()
 const key=await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify'])
 let valid=false
 try{valid=await crypto.subtle.verify('HMAC',key,Uint8Array.from(atob(signature),c=>c.charCodeAt(0)),encoder.encode(url+body))}catch{}
 requireOK(valid,'forbidden',403)
 const e=JSON.parse(body)
 requireOK(e.event_id&&e.data?.id)
 // Square also sends test events and events from other checkouts. Always
 // authenticate first. Never process or retain unrelated orders.
 const payment=['payment.created','payment.updated'].includes(e.type)
 const refund=['refund.created','refund.updated'].includes(e.type)
 if(!payment&&!refund)return json({ok:true})
 const ref=payment?e.data.object?.payment?.order_id:e.data.object?.refund?.payment_id
 if(ref){
  const sql=payment?'SELECT 1 FROM bills WHERE sq_order=? AND mode=?':'SELECT 1 FROM bills WHERE payment=? AND mode=?'
  if(!await env.DB.prepare(sql).bind(ref,env.SQUARE_ENV).first())return json({ok:true})
 }else if(!await env.DB.prepare('SELECT 1 FROM bills WHERE mode=? LIMIT 1').bind(env.SQUARE_ENV).first()){
  return json({ok:true})
 }
 // Request a retry for any matching order while checkout is suspended.
 requireOK(mode(env)!=='offline','offline',503)
 await service(env).event(e)
 return json({ok:true})
}
async function handle(request,env){
 const path=new URL(request.url).pathname.replace(/^\/api\//,'')
 const kind=mode(env)
 if(path==='square/webhook'&&request.method==='POST')return webhook(request,env)
 if(path==='account')requireOK(env.GATEWAY_KEY?.length>=24,'forbidden',403)
 if(env.GATEWAY_KEY)requireOK(request.headers.get('x-source-gateway')===env.GATEWAY_KEY,'forbidden',403)
 if(path==='config')return json({mode:kind,applicationId:env.SQUARE_APPLICATION_ID,locationId:env.SQUARE_LOCATION_ID,today:Date.now()})
 requireOK(request.method==='POST'&&request.headers.get('content-type')==='application/json','invalid',400)
 requireOK(kind!=='offline','offline',503)
 requireOK(Number(request.headers.get('content-length'))<12000,'invalid')
 const raw=await request.text()
 requireOK(raw.length<12000)
 const body=JSON.parse(raw)
 requireOK(body&&typeof body==='object')
 const app=service(env)
 if(['hold','pay','staff','quote','recover'].includes(path)){
  const ip=(env.GATEWAY_KEY&&request.headers.get('x-source-client'))||request.headers.get('cf-connecting-ip')||'test'
  const h=await crypto.subtle.digest('SHA-256',encoder.encode(ip+Math.floor(Date.now()/600000)+(path==='pay'&&body.method==='invoice'?'invoice':path)))
  const k=Array.from(new Uint8Array(h).slice(0,12)).join('-')
  const v=await env.DB.prepare('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET hits=hits+1 RETURNING hits').bind(k,Date.now()+700000).first()
  requireOK(v.hits<=(path==='staff'?120:path==='pay'&&body.method==='invoice'?2:path==='recover'?6:path==='hold'?12:30),'slow',429)
 }
 if(path==='account')return json(await account(env,body,request.headers.get('X-Source-Session'),request.headers.get('x-source-client')||'unknown'))
 if(path==='staff'){
  requireOK(env.ADMIN_KEY?.length>=24&&request.headers.get('Authorization')==='Bearer '+env.ADMIN_KEY,'forbidden',403)
  return json(await app.staff(body))
 }
 if(path==='recover')return json(await app.recover(body))
 if(path==='availability')return json(await app.availability(!!body.weekly))
 if(path==='hold')return json(await app.hold(body))
 requireOK(typeof body.id==='string'&&/^[0-9a-f-]{36}$/.test(body.id))
 if(path==='release')return json(await app.release(body.id))
 if(path==='status')return json(await app.status(body.id))
 if(path==='cancel'&&body.confirm===true)return json(await app.stop(body.id))
 if(path==='quote')return json(await app.quote(body))
 if(path==='pay'&&kind==='fixture'){
  body.data={...body.data,name:'Sample Guest',address:'Sample address',email:'guest@example.com',phone:'3055550100',entrance:''}
 }
 if(path==='pay')return json(await app.pay(body))
 throw new Problem('missing',404)
}
const api=env=>async req=>{
 try{return await handle(req,env)}catch(e){
  if(e instanceof Problem)return json({error:e.message},e.status)
  if(e instanceof SyntaxError)return json({error:'invalid'},400)
  console.error('Order operation failed',e.name)
  return json({error:'unavailable_api'},503)
 }
}
export default {
 // Without site files this Worker is only the order API, as in the sandbox.
 async fetch(req,env){return env.ASSETS?site(req,env,api(env)):api(env)(req)},
 async scheduled(_event,env,ctx){ctx.waitUntil(service(env).tick())}
}
