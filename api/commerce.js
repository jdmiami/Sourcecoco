const {hkdfSync,randomBytes,createCipheriv,createDecipheriv}=require('node:crypto')
// Transfer only a server-quoted single delivery. The fragment never reaches
// access logs. No payment source, SDK token or card data goes into the link.
const walletKey=key=>hkdfSync('sha256',key,'source-coco','safari-checkout-v1',32)
function seal(key,{id,data},quote){
 const iv=randomBytes(12)
 const enc=createCipheriv('aes-256-gcm',walletKey(key),iv)
 const fields=['plan','cold','qty','zone','time','name','phone','address','email','zip','day','entrance','company','extra','destination','lang']
 const s=Object.fromEntries(fields.map(k=>[k,data[k]]))
 const snapshot={s,hold:{id,expires:quote.expires,days:quote.dates},amount:quote.amount}
 const body=enc.update(JSON.stringify(snapshot))
 return Buffer.concat([iv,body,enc.final(),enc.getAuthTag()]).toString('base64url')
}
function unseal(key,value){
 if(typeof value!=='string'||value.length>8192||!/^[a-zA-Z0-9_-]+$/.test(value))throw Error()
 const b=Buffer.from(value,'base64url')
 const dec=createDecipheriv('aes-256-gcm',walletKey(key),b.subarray(0,12))
 dec.setAuthTag(b.subarray(-16))
 const state=JSON.parse(Buffer.concat([dec.update(b.subarray(12,-16)),dec.final()]).toString())
 if(state.s.plan!==1||!(state.hold.expires>Date.now()))throw Error()
 return state
}
// Same-origin gateway. Only the protected Vercel preview can use fixture credentials.
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store')
 const path=req.query.action
 if(!['account','resume','recover','config','availability','hold','release','quote','pay','status','cancel','staff'].includes(path)||req.method!=='POST'||req.headers['content-type']!=='application/json')return res.status(400).json({error:'invalid'})
 if(req.headers['sec-fetch-site']==='cross-site')return res.status(403).json({error:'forbidden'})
 const test=process.env.VERCEL_ENV==='preview'&&!process.env.COMMERCE_API
 if(!test){
  const permitted=process.env.VERCEL_ENV==='production'?'production':'sandbox'
  if(process.env.COMMERCE_MODE!==permitted)return res.status(503).json({error:'offline'})
 }
 const base=test?'https://source-coco-commerce-test.jdmiami.workers.dev/api/':process.env.COMMERCE_API
 const key=test?process.env.SOURCE_TEST_GATEWAY:process.env.SOURCE_GATEWAY
 if(!key||!base?.startsWith('https://'))return res.status(503).json({error:'offline'})
 if(path==='resume'){
  try{return res.status(200).json(unseal(key,req.body.ticket))}
  catch{return res.status(410).json({error:'expired'})}
 }
 const headers={'Content-Type':'application/json','X-Source-Gateway':key}
 // Vercel supplies the client address. Never trust a browser-supplied gateway header.
 const client=req.headers['x-vercel-forwarded-for']?.split(',')[0].trim()
 if(client)headers['X-Source-Client']=client
 if(path==='staff')headers.Authorization=test?'Bearer '+process.env.SOURCE_TEST_OPS:req.headers.authorization||''
 try{
  if(path==='account')return await require('../lib/customer.cjs')(req,res,base,headers)
  const answer=await fetch(base+path,{method:'POST',headers,body:JSON.stringify(req.body),signal:AbortSignal.timeout(55000)})
  const data=await answer.json()
  const expected=test?'fixture':process.env.VERCEL_ENV==='production'?'production':'sandbox'
  if(path==='config'&&data.mode!==expected)return res.status(503).json({error:'offline'})
  if(path==='quote'&&answer.ok&&req.body?.safari===true&&req.body.data?.plan===1&&data.expires>Date.now())
   data.ticket=seal(key,req.body,data)
  res.status(answer.status).json(data)
 }catch{return res.status(503).json({error:'unavailable_api'})}
}
