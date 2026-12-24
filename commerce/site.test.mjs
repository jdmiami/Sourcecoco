import assert from 'node:assert/strict'
import test from 'node:test'
import {generateKeyPairSync,sign} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import worker from './worker.mjs'
import {site,parseRange} from './site.mjs'
import {gateway,seal,unseal,identity} from './gateway.mjs'
import {mailReady,sendCode,message} from './mail.mjs'
const SITE='https://www.sourcecoco.com',key='gateway-key-for-tests-only-1'
const film=Uint8Array.from({length:1000},(_,i)=>i%251)
const bucket={
 async head(k){return k==='clips/a.mp4'?{size:1000,etag:'abc',httpEtag:'"abc"',uploaded:new Date(0)}:null},
 async get(k,{range:r}={}){const b=r?film.slice(r.offset,r.offset+r.length):film;return {body:new Blob([b]).stream()}}
}
const assets={async fetch(r){const p=new URL(r.url).pathname;return ['/index.html','/terms.html'].includes(p)?new Response('page '+p,{headers:{'Content-Type':'text/html'}}):new Response(null,{status:404})}}
const mail={GMAIL_USER:'store@example.com',GMAIL_APP_PASSWORD:'abcd efgh ijkl mnop'}
const env={SITE,GATEWAY_KEY:key,ASSETS:assets,MEDIA:bucket}
const get=(path,headers={},base=SITE,method='GET')=>site(new Request(base+path,{method,headers}),env,async()=>new Response('api'))

test('pages, redirects and hosts',async()=>{
 let r=await get('/')
 assert.equal(await r.text(),'page /index.html')
 assert.equal(r.headers.get('x-content-type-options'),'nosniff')
 assert.equal(r.headers.get('x-robots-tag'),null)
 assert.equal((await get('/none')).status,404)
 assert.equal((await get('/',{},SITE,'POST')).status,405)
 r=await get('/terms.html?a=1',{},'http://www.sourcecoco.com')
 assert.deepEqual([r.status,r.headers.get('location')],[308,SITE+'/terms.html?a=1'])
 r=await get('/api/pay',{},'https://admin.sourcecoco.com')
 assert.deepEqual([r.status,r.headers.get('location')],[302,SITE+'/'])
 assert.equal((await get('/',{},'https://x.workers.dev')).headers.get('x-robots-tag'),'noindex')
 // The order API answers on the Worker's address and never on the public site.
 assert.equal(await (await get('/api/config',{},'https://x.workers.dev')).text(),'api')
 assert.equal((await get('/api/config')).status,404)
 assert.equal((await get('/api/square/webhook',{},SITE,'POST')).status,404)
})
test('film ranges',async()=>{
 const bytes=async r=>new Uint8Array(await r.arrayBuffer())
 let r=await get('/clips/a.mp4')
 assert.deepEqual([r.status,r.headers.get('accept-ranges'),r.headers.get('content-type')],[200,'bytes','video/mp4'])
 assert.equal((await bytes(r)).length,1000)
 for(const [ask,range,size] of [['bytes=0-1','0-1',2],['bytes=990-','990-999',10],['bytes=-5','995-999',5],['bytes=900-5000','900-999',100],['bytes=-5000','0-999',1000]]){
  r=await get('/clips/a.mp4',{Range:ask})
  assert.deepEqual([r.status,r.headers.get('content-range'),r.headers.get('content-length')],[206,'bytes '+range+'/1000',String(size)],ask)
  assert.deepEqual(await bytes(r),film.slice(+range.split('-')[0],+range.split('-')[1]+1))
 }
 r=await get('/clips/a.mp4',{Range:'bytes=1000-'})
 assert.deepEqual([r.status,r.headers.get('content-range')],[416,'bytes */1000'])
 assert.equal((await get('/clips/a.mp4',{'If-None-Match':'W/"abc"'})).status,304)
 assert.equal((await get('/clips/a.mp4',{Range:'bytes=0-1','If-Range':'"old"'})).status,200)
 assert.equal((await get('/clips/a.mp4',{Range:'bytes=0-1'},SITE,'HEAD')).status,206)
 assert.equal((await get('/clips/b.mp4')).status,404)
 assert.equal(parseRange('bytes=5-2',10),null)
 assert.equal(parseRange('bytes=0-1,4-5',10),null)
 assert.equal(parseRange('bytes=-0',10),'unsatisfiable')
})
const ask=(action,body={},headers={},api,e=env,deliver)=>gateway(new Request(SITE+'/api/commerce?action='+action,{method:'POST',headers:{'content-type':'application/json',...headers},body:JSON.stringify(body)}),e,api,deliver)
test('gateway adds its own headers and ignores the ones a browser sends',async()=>{
 let last
 const api=async r=>{last=r;return Response.json({mode:'production'})}
 let r=await ask('config',{},{'cf-connecting-ip':'203.0.113.9','x-source-client':'spoof','x-source-gateway':'spoof',authorization:'Bearer x'},api)
 assert.equal(r.status,200)
 assert.equal(last.headers.get('x-source-client'),'203.0.113.9')
 assert.equal(last.headers.get('x-source-gateway'),key)
 assert.equal(last.headers.get('authorization'),null)
 await ask('staff',{},{authorization:'Bearer private'},api)
 assert.equal(last.headers.get('authorization'),'Bearer private')
 last=null
 assert.equal((await ask('pay',{},{'sec-fetch-site':'cross-site'},api)).status,403)
 assert.equal((await ask('square/webhook',{},{},api)).status,400)
 assert.equal((await ask('pay',{},{'content-type':'text/plain'},api)).status,400)
 assert.equal((await ask('pay',{x:'a'.repeat(17000)},{},api)).status,400)
 assert.equal((await ask('pay',{},{},api,{...env,GATEWAY_KEY:''})).status,503)
 assert.equal(last,null)
 assert.equal((await ask('config',{},{},async()=>Response.json({mode:'offline'}))).status,503)
 assert.equal((await ask('pay',{},{},async()=>{throw Error()})).status,503)
 assert.equal((await ask('pay',{},{},async()=>Response.json({error:'declined'},{status:402}))).status,402)
})
test('Safari transfer opens links made by the previous host and expires with the hold',async()=>{
 const expires=Date.now()+60000
 const api=async()=>Response.json({amount:15000,expires,dates:['2027-01-05']})
 const body={safari:true,id:'hold-id',data:{name:'Una Prueba',source:'never-include',plan:1,lang:'es'}}
 const {ticket}=await (await ask('quote',body,{},api)).json()
 const want={hold:{id:'hold-id',expires,days:['2027-01-05']},s:{name:'Una Prueba',plan:1,lang:'es'},amount:15000}
 assert.deepEqual(await (await ask('resume',{ticket})).json(),want)
 assert.equal((await ask('resume',{ticket:(ticket[0]==='a'?'b':'a')+ticket.slice(1)})).status,410)
 assert.equal((await (await ask('quote',{...body,data:{...body.data,plan:0}},{},api)).json()).ticket,undefined)
 assert.throws(()=>unseal(key,seal(key,body,{amount:1,expires:Date.now()-1,dates:[]})))
 // Read a ticket sealed by the Vercel function with the same key.
 const {default:old}=await import('../api/commerce.js')
 const env0={...process.env},f=global.fetch
 Object.assign(process.env,{VERCEL_ENV:'production',COMMERCE_MODE:'production',COMMERCE_API:'https://example.invalid/',SOURCE_GATEWAY:key})
 global.fetch=api
 const res={setHeader(){},status(){return this},json(o){this.body=o}}
 await old({method:'POST',query:{action:'quote'},headers:{'content-type':'application/json'},body},res)
 global.fetch=f;process.env=env0
 assert.deepEqual(await (await ask('resume',{ticket:res.body.ticket})).json(),want)
})
test('seal names its text encoding, which Workers require and Node does not',()=>{
 const code=seal.toString()
 assert.match(code,/enc\.update\(JSON\.stringify\(snapshot\),'utf8'\)/)
})
test('customer session and one-time codes',async()=>{
 const token='a'.repeat(72),e={...env,...mail},from={origin:SITE}
 let sent,last
 const api=async r=>{last=r;const b=await r.clone().json();return b.op==='start'?Response.json({id:'1',code:'123456',email:b.email,expires:9}):b.op==='verify'?Response.json({token}):b.op==='profile'?Response.json({error:'signin'},{status:401}):Response.json({bills:[]})}
 const deliver=async(_,m)=>{sent=m}
 assert.equal((await ask('account',{op:'providers'},{origin:'https://evil.example'},api,e)).status,403)
 assert.equal((await (await ask('account',{op:'providers'},from,api,env)).json()).enabled,false)
 let r=await ask('account',{op:'providers'},from,api,e)
 assert.equal((await r.json()).enabled,true)
 assert.match(r.headers.get('set-cookie'),/^__Host-sc-nonce=[0-9a-f]{64}; Path=\/; Secure; HttpOnly; SameSite=Strict; Max-Age=600$/)
 assert.equal((await ask('account',{op:'start',provider:'email',email:'a@example.com'},from,api,env,deliver)).status,503)
 r=await ask('account',{op:'start',provider:'email',email:'a@example.com',lang:'es'},from,api,e,deliver)
 // The code goes to the inbox only.
 assert.deepEqual(await r.json(),{id:'1',expires:9})
 assert.deepEqual(sent,{email:'a@example.com',code:'123456',lang:'es'})
 assert.equal((await ask('account',{op:'start',provider:'email',email:'a@example.com'},from,api,e,async()=>{throw Error()})).status,503)
 assert.equal((await ask('account',{op:'start',provider:'google',idToken:'x.y.z'},from,api,e,deliver)).status,401)
 r=await ask('account',{op:'verify',id:'1',code:'123456'},from,api,e)
 assert.deepEqual(await r.clone().json(),{ok:true})
 assert.match(r.headers.get('set-cookie'),/^__Host-sc-session=a{72};.*Max-Age=1209600$/)
 await ask('account',{op:'history'},{...from,cookie:'x=1; __Host-sc-session='+token},api,e)
 assert.equal(last.headers.get('x-source-session'),token)
 assert.deepEqual(await (await ask('account',{op:'profile'},{...from,cookie:'__Host-sc-session='+token},api,e)).json(),{profile:null,enabled:true})
 assert.match((await ask('account',{op:'logout'},from,api,e)).headers.get('set-cookie'),/Max-Age=0$/)
})
test('provider identity checks',async t=>{
 const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048}),now=Math.floor(Date.now()/1000)
 const f=global.fetch;t.after(()=>{global.fetch=f})
 global.fetch=async()=>Response.json({keys:[{...publicKey.export({format:'jwk'}),kid:'k',use:'sig'}]})
 const make=(c={})=>{const p=[{alg:'RS256',kid:'k'},{iss:'accounts.google.com',aud:'c',sub:'1',exp:now+60,iat:now,nonce:'n',email_verified:true,email:'a@example.com',...c}].map(x=>Buffer.from(JSON.stringify(x)).toString('base64url')).join('.');return p+'.'+sign('RSA-SHA256',Buffer.from(p),privateKey).toString('base64url')}
 assert.equal(await identity('google',make(),'c','n'),'a@example.com')
 for(const bad of [{aud:'x'},{nonce:'x'},{exp:now-1},{email_verified:false},{iss:'x'}])await assert.rejects(identity('google',make(bad),'c','n'))
 await assert.rejects(identity('google',make().slice(0,-8)+'AAAAAAAA','c','n'))
})
// A tiny Gmail that answers in awkward pieces, as real networks do.
const fake=(auth='235 ok')=>{
 const got=[];let out,data=false,text='',closed=false
 const say=s=>{for(const part of s.match(/[\s\S]{1,7}/g))out.enqueue(new TextEncoder().encode(part))}
 return {got,isClosed:()=>closed,open:async()=>({
  readable:new ReadableStream({start(c){out=c;say('220 hi\r\n')}}),
  writable:new WritableStream({write(b){
   text+=new TextDecoder().decode(b)
   if(data){if(text.endsWith('\r\n.\r\n')){got.push(text);text='';data=false;say('250 sent\r\n')}return}
   got.push(text.trim());const v=text;text=''
   if(v.startsWith('EHLO'))say('250-hello\r\n250-SIZE 35882577\r\n250 AUTH PLAIN\r\n')
   else if(v.startsWith('AUTH'))say(auth+'\r\n')
   else if(v.startsWith('DATA')){data=true;say('354 go\r\n')}
   else say('250 ok\r\n')
  }}),
  async close(){closed=true}
 })}
}
test('sign-in email',async()=>{
 const f=fake()
 await sendCode(mail,{email:'guest@example.com',code:'123456',lang:'es'},f.open)
 assert.equal(Buffer.from(f.got[1].split(' ')[2],'base64').toString(),'\0store@example.com\0abcdefghijklmnop')
 assert.deepEqual(f.got.slice(2,5),['MAIL FROM:<store@example.com>','RCPT TO:<guest@example.com>','DATA'])
 const [head,body]=f.got[5].split('\r\n\r\n')
 assert.match(head,/^From: Source Coco <store@example.com>\r\nTo: <guest@example.com>\r\nSubject: =\?UTF-8\?B\?/)
 assert.match(Buffer.from(body,'base64').toString(),/^Tu código de verificación es 123456\./)
 assert.ok(f.isClosed())
 assert.ok(message('a@example.com','b@example.com','123456','en').split('\r\n').every(l=>l.length<=90&&!l.startsWith('.')))
 for(const bad of [{email:'a@example.com\r\nRCPT TO:<b@example.com>',code:'123456'},{email:'a@example.com',code:'12345'}])await assert.rejects(sendCode(mail,bad,f.open))
 assert.equal(mailReady({}),false)
 assert.equal(mailReady(mail),true)
 await assert.rejects(sendCode(mail,{email:'guest@example.com',code:'123456'},fake('535-no\r\n535 denied').open))
 assert.equal(mailReady(mail),false)
})
test('step counts',async()=>{
 const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync(new URL('counts.sql',import.meta.url),'utf8'))
 const DB={prepare:s=>({bind:(...v)=>({run:async()=>sql.prepare(s).run(Object.fromEntries(v.map((x,i)=>['?'+(i+1),x])))})})}
 const hit=(step,h={})=>site(new Request(SITE+'/api/count',{method:'POST',headers:h,body:step}),{...env,DB})
 for(let i=0;i<3;i++)assert.equal((await hit('visit')).status,204)
 assert.equal(sql.prepare("SELECT hits FROM counts WHERE step='visit'").get().hits,3)
 assert.equal((await hit('visit',{'sec-fetch-site':'cross-site'})).status,400)
 assert.equal((await hit('<x>')).status,400)
 for(let i=0;i<100;i++)await hit('s'+'abcdefghij'[i%10]+'abcdefghij'[i/10|0])
 assert.equal(sql.prepare('SELECT count(*) n FROM counts').get().n,80)
 await hit('visit')
 assert.equal(sql.prepare("SELECT hits FROM counts WHERE step='visit'").get().hits,4)
})
test('worker without site files stays a plain order API',async()=>{
 const r=await worker.fetch(new Request('https://x.workers.dev/api/config'),{GATEWAY_KEY:key})
 assert.equal(r.status,403)
})
