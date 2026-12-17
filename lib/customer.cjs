const {createHmac,createPublicKey,verify,randomBytes}=require('node:crypto')
const providers={
 google:{iss:['https://accounts.google.com','accounts.google.com'],keys:'https://www.googleapis.com/oauth2/v3/certs'},
 apple:{iss:['https://appleid.apple.com'],keys:'https://appleid.apple.com/auth/keys'}
}
const jwks={}
const cookie=(req,name)=>String(req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1)
function write(res,name,value,age){
 res.setHeader('Set-Cookie',name+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age)
}
async function identity(provider,idToken,client,nonce){
 if(!Object.hasOwn(providers,provider)||!client||!nonce||typeof idToken!=='string'||idToken.length>8000)throw Error()
 const [h,p,s,...rest]=idToken.split('.')
 if(rest.length||!s)throw Error()
 const head=JSON.parse(Buffer.from(h,'base64url')),claims=JSON.parse(Buffer.from(p,'base64url'))
 const conf=providers[provider],now=Math.floor(Date.now()/1000)
 if(head.alg!=='RS256'||typeof head.kid!=='string'||claims.aud!==client||!conf.iss.includes(claims.iss)||!claims.sub||
  !Number.isInteger(claims.exp)||claims.exp<=now||!Number.isInteger(claims.iat)||claims.iat>now+60||claims.iat<now-660||
  claims.nonce!==nonce||![true,'true'].includes(claims.email_verified)||typeof claims.email!=='string')throw Error()
 if(!jwks[provider]||jwks[provider].until<now){
  const r=await fetch(conf.keys,{signal:AbortSignal.timeout(6000),redirect:'error'})
  if(!r.ok)throw Error()
  jwks[provider]={keys:(await r.json()).keys,until:now+600}
 }
 const key=jwks[provider].keys.find(k=>k.kid===head.kid&&k.kty==='RSA'&&(!k.use||k.use==='sig'))
 if(!key||!verify('RSA-SHA256',Buffer.from(h+'.'+p),createPublicKey({key,format:'jwk'}),Buffer.from(s,'base64url')))throw Error()
 return claims.email
}
// The admin build publishes this marker only after a successful SMTP
// authentication check. No credentials or codes travel with this probe.
let readiness
async function relayReady(){
 if(!readiness||readiness.until<Date.now()){
  const expected=createHmac('sha256',process.env.FILM_MAIL_KEY).update('source-coco-relay-ready-v1').digest('hex')
  const ready=fetch('https://admin.sourcecoco.com/relay-ready.txt',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(4500)})
   .then(async r=>r.ok&&(await r.text()).trim()===expected).catch(()=>false)
  readiness={ready,until:Date.now()+60000}
 }
 return readiness.ready
}
async function deliver({email,code},lang){
 const at=Date.now()
 const sig=createHmac('sha256',process.env.FILM_MAIL_KEY).update(JSON.stringify([email,code,lang,at])).digest('hex')
 const r=await fetch('https://admin.sourcecoco.com/api/signin-code',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json','X-Film-Signature':sig},body:JSON.stringify({email,code,lang,at}),signal:AbortSignal.timeout(26000)})
 if(r.status!==204)throw Error()
}
module.exports=async function customer(req,res,base,headers){
 const send=(n,data)=>res.status(n).json(data)
 const ids={google:process.env.GOOGLE_WEB_CLIENT_ID||'',apple:process.env.APPLE_SERVICES_ID||''}
 const body=req.body||{},op=body.op
 if(req.headers.origin!=='https://www.sourcecoco.com'||process.env.VERCEL_ENV!=='production'||!process.env.FILM_MAIL_KEY)
  return send(403,{error:'forbidden'})
 if(op==='providers'){
  const nonce=randomBytes(32).toString('hex')
  write(res,'__Host-sc-nonce',nonce,600)
  return send(200,{...ids,nonce,enabled:await relayReady()})
 }
 if(!['start','verify','profile','save','history','company','logout'].includes(op))return send(400,{error:'invalid'})
 if(op==='start'&&!await relayReady())return send(503,{error:'mail'})
 if(op==='start'&&body.provider!=='email'){
  try{
   body.email=await identity(body.provider,body.idToken,ids[body.provider],cookie(req,'__Host-sc-nonce'))
  }catch{return send(401,{error:'identity'})}
 }
 const session=cookie(req,'__Host-sc-session')
 if(op==='profile'&&!session)return send(200,{profile:null,enabled:await relayReady()})
 if(session&&/^[a-f0-9-]{72}$/.test(session))headers['X-Source-Session']=session
 if(op==='logout')write(res,'__Host-sc-session','',0)
 const r=await fetch(base+'account',{method:'POST',headers,body:JSON.stringify(op==='start'?{op,email:body.email}:body),signal:AbortSignal.timeout(18000)})
 const result=await r.json()
 if(op==='profile'&&r.status===401)return send(200,{profile:null,enabled:await relayReady()})
 if(!r.ok)return send(r.status,{error:result.error||'offline'})
 if(op==='start'){
  try{await deliver(result,body.lang==='es'?'es':'en')}
  catch{return send(503,{error:'mail'})}
  return send(200,{id:result.id,expires:result.expires})
 }
 if(op==='verify'){
  if(!/^[a-f0-9-]{72}$/.test(result.token))return send(503,{error:'offline'})
  write(res,'__Host-sc-session',result.token,1209600)
  return send(200,{ok:true})
 }
 return send(200,result)
}
module.exports.identity=identity
