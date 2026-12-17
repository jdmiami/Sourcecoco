// Same-origin gateway. Only the protected Vercel preview can use fixture credentials.
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store')
 const path=req.query.action
 if(!['config','availability','hold','release','quote','pay','status','cancel','staff'].includes(path)||req.method!=='POST'||req.headers['content-type']!=='application/json')return res.status(400).json({error:'invalid'})
 if(req.headers['sec-fetch-site']==='cross-site')return res.status(403).json({error:'forbidden'})
 const test=process.env.VERCEL_ENV==='preview'&&!process.env.COMMERCE_API
 const base=test?'https://source-coco-commerce-test.jdmiami.workers.dev/api/':process.env.COMMERCE_API
 const key=test?process.env.SOURCE_TEST_GATEWAY:process.env.SOURCE_GATEWAY
 if(!key||!base?.startsWith('https://'))return res.status(503).json({error:'offline'})
 const headers={'Content-Type':'application/json','X-Source-Gateway':key}
 if(path==='staff')headers.Authorization=test?'Bearer '+process.env.SOURCE_TEST_OPS:req.headers.authorization||''
 try{
  const answer=await fetch(base+path,{method:'POST',headers,body:JSON.stringify(req.body),signal:AbortSignal.timeout(55000)})
  const data=await answer.json()
  if(path==='config'&&((test&&data.mode!=='fixture')||(!test&&data.mode==='fixture')))return res.status(503).json({error:'offline'})
  res.status(answer.status).json(data)
 }catch{return res.status(503).json({error:'unavailable_api'})}
}
