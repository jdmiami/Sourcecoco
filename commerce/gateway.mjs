// Browser-facing API at /api/commerce?action=…. Adds the client address, session
// cookie and Safari transfer, then calls the order API in the same Worker.
import {hkdfSync,randomBytes,createCipheriv,createDecipheriv,createPublicKey,verify} from 'node:crypto'
import {mailReady,sendCode} from './mail.mjs'
const actions=['account','resume','recover','config','availability','hold','release','quote','pay','status','cancel','staff']
const reply=(status,data,cookies=[])=>{
 const headers=new Headers({'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store'})
 for(const c of cookies)headers.append('Set-Cookie',c)
 return new Response(JSON.stringify(data),{status,headers})
}
// Transfer only a server-quoted single delivery. The fragment never reaches
// access logs. No payment source, SDK token or card data goes into the link.
const walletKey=key=>Buffer.from(hkdfSync('sha256',key,'source-coco','safari-checkout-v1',32))
export function seal(key,{id,data},quote){
 const iv=randomBytes(12)
 const enc=createCipheriv('aes-256-gcm',walletKey(key),iv)
 const fields=['plan','cold','qty','zone','time','name','phone','address','email','zip','day','entrance','company','extra','destination','lang']
 const s=Object.fromEntries(fields.map(k=>[k,data[k]]))
 const snapshot={s,hold:{id,expires:quote.expires,days:quote.dates},amount:quote.amount}
 // Workers, unlike Node, refuse a string here without its encoding.
 const body=enc.update(JSON.stringify(snapshot),'utf8')
 return Buffer.concat([iv,body,enc.final(),enc.getAuthTag()]).toString('base64url')
}
export function unseal(key,value){
 if(typeof value!=='string'||value.length>8192||!/^[a-zA-Z0-9_-]+$/.test(value))throw Error()
 const b=Buffer.from(value,'base64url')
 const dec=createDecipheriv('aes-256-gcm',walletKey(key),b.subarray(0,12))
 dec.setAuthTag(b.subarray(-16))
 const state=JSON.parse(Buffer.concat([dec.update(b.subarray(12,-16)),dec.final()]).toString())
 if(state.s.plan!==1||!(state.hold.expires>Date.now()))throw Error()
 return state
}
const providers={
 google:{iss:['https://accounts.google.com','accounts.google.com'],keys:'https://www.googleapis.com/oauth2/v3/certs'},
 apple:{iss:['https://appleid.apple.com'],keys:'https://appleid.apple.com/auth/keys'}
}
const jwks={}
export async function identity(provider,idToken,client,nonce){
 if(!Object.hasOwn(providers,provider)||!client||!nonce||typeof idToken!=='string'||idToken.length>8000)throw Error()
 const [h,p,s,...rest]=idToken.split('.')
 if(rest.length||!s)throw Error()
 const head=JSON.parse(Buffer.from(h,'base64url')),claims=JSON.parse(Buffer.from(p,'base64url'))
 const conf=providers[provider],now=Math.floor(Date.now()/1000)
 if(head.alg!=='RS256'||typeof head.kid!=='string'||claims.aud!==client||!conf.iss.includes(claims.iss)||!claims.sub||
  !Number.isInteger(claims.exp)||claims.exp<=now||!Number.isInteger(claims.iat)||claims.iat>now+60||claims.iat<now-660||
  claims.nonce!==nonce||![true,'true'].includes(claims.email_verified)||typeof claims.email!=='string')throw Error()
 if(!jwks[provider]||jwks[provider].until<now){
  const r=await fetch(conf.keys,{signal:AbortSignal.timeout(6000),redirect:'manual'})
  if(!r.ok)throw Error()
  jwks[provider]={keys:(await r.json()).keys,until:now+600}
 }
 const key=jwks[provider].keys.find(k=>k.kid===head.kid&&k.kty==='RSA'&&(!k.use||k.use==='sig'))
 if(!key||!verify('RSA-SHA256',Buffer.from(h+'.'+p),createPublicKey({key,format:'jwk'}),Buffer.from(s,'base64url')))throw Error()
 return claims.email
}
const readCookie=(request,name)=>(request.headers.get('cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1)
const setCookie=(name,value,age)=>name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age
async function customer(request,env,body,headers,call,deliver){
 const ids={google:env.GOOGLE_WEB_CLIENT_ID||'',apple:env.APPLE_SERVICES_ID||''}
 const op=body.op,cookies=[]
 const send=(n,data)=>reply(n,data,cookies)
 if(!env.SITE||request.headers.get('origin')!==env.SITE)return send(403,{error:'forbidden'})
 if(op==='providers'){
  const nonce=randomBytes(32).toString('hex')
  cookies.push(setCookie('__Host-sc-nonce',nonce,600))
  return send(200,{...ids,nonce,enabled:mailReady(env)})
 }
 if(!['start','verify','profile','save','history','company','logout'].includes(op))return send(400,{error:'invalid'})
 if(op==='start'&&!mailReady(env))return send(503,{error:'mail'})
 let email=body.email
 if(op==='start'&&body.provider!=='email'){
  try{email=await identity(body.provider,body.idToken,ids[body.provider],readCookie(request,'__Host-sc-nonce'))}
  catch{return send(401,{error:'identity'})}
 }
 const session=readCookie(request,'__Host-sc-session')
 if(op==='profile'&&!session)return send(200,{profile:null,enabled:mailReady(env)})
 if(session&&/^[a-f0-9-]{72}$/.test(session))headers['X-Source-Session']=session
 if(op==='logout')cookies.push(setCookie('__Host-sc-session','',0))
 const r=await call('account',op==='start'?{op,email}:body,headers)
 const result=await r.json()
 if(op==='profile'&&r.status===401)return send(200,{profile:null,enabled:mailReady(env)})
 if(!r.ok)return send(r.status,{error:result.error||'offline'})
 if(op==='start'){
  try{await deliver(env,{email:result.email,code:result.code,lang:body.lang==='es'?'es':'en'})}
  catch{return send(503,{error:'mail'})}
  return send(200,{id:result.id,expires:result.expires})
 }
 if(op==='verify'){
  if(!/^[a-f0-9-]{72}$/.test(result.token))return send(503,{error:'offline'})
  cookies.push(setCookie('__Host-sc-session',result.token,1209600))
  return send(200,{ok:true})
 }
 return send(200,result)
}
export async function gateway(request,env,api,deliver=sendCode){
 const action=new URL(request.url).searchParams.get('action')
 if(!actions.includes(action)||request.method!=='POST'||request.headers.get('content-type')!=='application/json')return reply(400,{error:'invalid'})
 if(request.headers.get('sec-fetch-site')==='cross-site')return reply(403,{error:'forbidden'})
 const key=env.GATEWAY_KEY
 if(!(key?.length>=24))return reply(503,{error:'offline'})
 let body
 try{
  const raw=await request.text()
  if(raw.length>16000)throw Error()
  body=raw?JSON.parse(raw):{}
  if(!body||typeof body!=='object')throw Error()
 }catch{return reply(400,{error:'invalid'})}
 if(action==='resume'){
  try{return reply(200,unseal(key,body.ticket))}
  catch{return reply(410,{error:'expired'})}
 }
 // Build these from scratch. Never pass on a gateway header the browser sent.
 const headers={'Content-Type':'application/json','X-Source-Gateway':key}
 const client=request.headers.get('cf-connecting-ip')
 if(client)headers['X-Source-Client']=client
 if(action==='staff')headers.Authorization=request.headers.get('authorization')||''
 const call=(path,data,h)=>api(new Request('https://order.internal/api/'+path,{method:'POST',headers:h,body:JSON.stringify(data)}))
 try{
  if(action==='account')return await customer(request,env,body,headers,call,deliver)
  const answer=await call(action,body,headers)
  const data=await answer.json()
  if(action==='config'&&data.mode==='offline')return reply(503,{error:'offline'})
  if(action==='quote'&&answer.ok&&body.safari===true&&body.data?.plan===1&&data.expires>Date.now())
   data.ticket=seal(key,body,data)
  return reply(answer.status,data)
 }catch{return reply(503,{error:'unavailable_api'})}
}
