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
 sql.exec(fs.readFileSync(new URL('accounts.sql',import.meta.url),'utf8'))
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
import {account} from './accounts.mjs'
import customer from '../lib/customer.cjs'
import {generateKeyPairSync,sign,createHmac} from 'node:crypto'
const env={DB:storage(),GATEWAY_KEY:crypto.randomUUID(),SQUARE_ENV:'sandbox',SQUARE_APPLICATION_ID:'test',SQUARE_ACCESS_TOKEN:'test',SQUARE_LOCATION_ID:'main',SQUARE_WEBHOOK_SIGNATURE_KEY:'test',SQUARE_WEBHOOK_URL:'test',SITE:'https://www.sourcecoco.com'}
const now=Date.now(),doOp=(op,body={},session='',elapsed=0)=>account(env,{op,...body},session,'test',now+elapsed)
const begin=async email=>doOp('start',{email})
const signIn=async email=>(await doOp('verify',await begin(email))).token
const user=await begin(' Test@Example.com ')
assert.equal(user.email,'test@example.com')
const {token}=await doOp('verify',user)
assert.equal(token.length,72)
await assert.rejects(doOp('verify',user),/invalid_code/)
await assert.rejects(doOp('verify',await begin(user.email),'',600000),/invalid_code/)
const stale=await begin(user.email)
for(let i=0;i<5;i++)await assert.rejects(doOp('verify',{...stale,code:stale.code==='123456'?'234567':'123456'}),/invalid_code/)
await assert.rejects(doOp('verify',stale),/invalid_code/)
await begin(user.email)
await assert.rejects(begin(user.email),/slow/)
await assert.rejects(doOp('history'),/signin/)
await assert.rejects(doOp('history',{},token,14*86400000),/signin/)
const profile={name:'A Test',phone:'3055550100',company:'ABC',zip:'33132',address:'Sample Ave'}
await doOp('save',profile,token)
assert.equal((await doOp('profile',{},token)).profile.company,'ABC')
const db=(s,...args)=>env.DB.prepare(s).bind(...args).run()
await db("INSERT INTO reservations(id,day,ends,slot,weekday,weekly,state,expires,details,created) VALUES('abc','2027-01-01','2027-01-01',1,5,0,'paying',?,?,?)",now+10000,JSON.stringify({email:'Test@Example.com',qty:1,lang:'en'}),now)
await db("INSERT INTO bills(id,reservation,cycle,amount,mode,status,created,sq_order) VALUES('sc1','abc',0,10000,'sandbox','pending',?,'o')",now)
await db("INSERT INTO invoice_jobs VALUES('sc1','i','sent',?,'https://square.link/example')",now+20000)
const other=await signIn('other@example.com')
assert.deepEqual((await doOp('history',{},other)).bills,[])
assert.equal((await doOp('history',{},token)).bills[0].payable,true)
assert.equal((await doOp('history',{},token,20000)).bills[0].url,null)
const change={bill:'sc1',company:'Test LLC'}
await assert.rejects(doOp('company',change,other),/closed/)
await assert.rejects(doOp('company',{...change,company:'<unsafe>'},token),/invalid/)
const old=global.fetch
let invoice={version:4,location_id:'main',order_id:'o',status:'UNPAID',description:'sc1 · Pay within 30 minutes to confirm delivery. · https://www.sourcecoco.com/manage.html'}
global.fetch=async(url,opts)=>{
 assert.equal(url,'https://connect.squareupsandbox.com/v2/invoices/i')
 if(opts.method==='PUT'){
  const delta=JSON.parse(opts.body).invoice
  assert.deepEqual(Object.keys(delta).sort(),['description','version'])
  assert.equal(delta.version,4)
  assert(delta.description.startsWith('Bill to: Test LLC · sc1'))
  invoice={...invoice,...delta,version:5}
 }
 return Response.json({invoice})
}
await doOp('company',change,token)
assert.equal((await doOp('history',{},token)).bills[0].company,change.company)
invoice.status='PAID'
await assert.rejects(doOp('company',change,token),/closed/)
await db("UPDATE bills SET status='paid'")
await assert.rejects(doOp('company',change,token),/closed/)
await doOp('logout',{},token)
await assert.rejects(doOp('history',{},token),/signin/)
console.log('PASS code expiration, replay, throttling, ownership, sessions, profile, open and paid invoice rules')
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048})
const key={...publicKey.export({format:'jwk'}),kid:'k'}
global.fetch=async()=>Response.json({keys:[key]})
const enc=o=>Buffer.from(JSON.stringify(o)).toString('base64url')
for(const [provider,iss] of [['apple','https://appleid.apple.com'],['google','https://accounts.google.com']]){
 const iat=Math.floor(Date.now()/1000)
 const jwt=changes=>{
  const body=enc({alg:'RS256',kid:'k'})+'.'+enc({email:user.email,email_verified:true,iss,iat,exp:iat+300,sub:'x',nonce:'one',aud:'client',...changes})
  return body+'.'+sign('sha256',Buffer.from(body),privateKey).toString('base64url')
 }
 const id=t=>customer.identity(provider,t,'client','one')
 assert.equal(await id(jwt()),user.email)
 for(const bad of [{nonce:'two'},{email_verified:false},{aud:'wrong'},{iss:'other'},{exp:iat-2}])await assert.rejects(id(jwt(bad)))
 await assert.rejects(id(jwt()+'bad'))
}
process.env.VERCEL_ENV='production'
process.env.FILM_MAIL_KEY='test'
const res={status(n){this.n=n;return this},json(x){return x},setHeader(k,v){this[k]=v}}
const invoke=(body,origin=env.SITE)=>customer({body,headers:{origin}},res,'https://local/',{})
global.fetch=async(url,opts)=>{
 if(url.endsWith('/relay-ready.txt'))return new Response(createHmac('sha256','test').update('source-coco-relay-ready-v1').digest('hex'))
 if(url==='https://admin.sourcecoco.com/api/signin-code'){
  assert(opts.headers['X-Film-Signature'])
  return new Response(null,{status:204})
 }
 return Response.json(JSON.parse(opts.body).op==='verify'?{token}:user)
}
assert.deepEqual(await invoke({op:'start',provider:'email',email:user.email}),{id:user.id,expires:user.expires})
assert.deepEqual(await invoke({op:'verify'}),{ok:true})
assert.match(res['Set-Cookie'],/Secure; HttpOnly; SameSite=Strict/)
assert.deepEqual(await invoke({op:'verify'},'https://other.test'),{error:'forbidden'})
global.fetch=old
console.log('PASS signed Apple and Google claims, isolated relay, hidden code, secure cookie and origin')
