const assert=require('node:assert/strict')
const test=require('node:test')
const gateway=require('../api/commerce.js')

test('route only to the selected backend and never use preview staff keys for merchant orders',async t=>{
 const prev={...process.env}
 const orig=global.fetch
 t.after(()=>{process.env=prev;global.fetch=orig})
 process.env={VERCEL_ENV:'production',SOURCE_TEST_OPS:'sample',SOURCE_TEST_GATEWAY:'test'}
 const run=async(action,headers={})=>{
  const res={setHeader(){},status(v){this.code=v;return this},json(obj){this.body=obj}}
  await gateway({method:'POST',query:{action},headers:{'content-type':'application/json',...headers},body:{}},res)
  return res
 }
 let called=0,last,mode='sandbox'
 global.fetch=async(url,opts)=>{called++;last={url,opts};return Response.json({mode})}
 assert.equal((await run('config')).code,503)
 Object.assign(process.env,{COMMERCE_MODE:'sandbox',COMMERCE_API:'https://example.invalid/api/',SOURCE_GATEWAY:'stub'})
 assert.equal((await run('pay')).code,503)
 assert.equal(called,0)
 process.env.VERCEL_ENV='preview'
 assert.equal((await run('config')).code,200)
 assert.equal(last.url,'https://example.invalid/api/config')
 assert.equal((await run('staff')).code,200)
 assert.equal(last.opts.headers.Authorization,'')
 assert.equal((await run('pay',{'sec-fetch-site':'cross-site'})).code,403)
 assert.equal((await run('square/webhook')).code,400)
 mode='production'
 assert.equal((await run('config')).code,503)
 Object.assign(process.env,{VERCEL_ENV:'production',COMMERCE_MODE:'production'})
 assert.equal((await run('config')).code,200)
 assert.equal((await run('staff',{authorization:'Bearer private','x-source-client':'spoofed'})).code,200)
 assert.equal(last.opts.headers.Authorization,'Bearer private')
 assert.equal(last.opts.headers['X-Source-Client'],undefined)
})

test('Safari transfer is single-order only, expires with the hold and cannot carry payment credentials',async t=>{
 const prev={...process.env},orig=global.fetch
 t.after(()=>{process.env=prev;global.fetch=orig})
 process.env={VERCEL_ENV:'production',COMMERCE_MODE:'production',COMMERCE_API:'https://example.invalid/',SOURCE_GATEWAY:'local-test'}
 const run=async(action,body)=>{
  const res={setHeader(){},status(v){this.code=v;return this},json(obj){this.body=obj}}
  await gateway({method:'POST',query:{action},headers:{'content-type':'application/json'},body},res)
  return res
 }
 const exp=Date.now()+60000
 global.fetch=async(url)=>{assert.equal(url,'https://example.invalid/quote');return Response.json({amount:15000,expires:exp,dates:['2026-12-20']})}
 const body={safari:true,id:'hold-id',data:{name:'Una Prueba',source:'never-include',plan:1,lang:'es'}}
 const {ticket}= (await run('quote',body)).body
 assert.ok(ticket&&!ticket.includes('Una'))
 const restored=await run('resume',{ticket})
 assert.deepEqual(restored.body,{hold:{id:'hold-id',expires:exp,days:['2026-12-20']},s:{name:'Una Prueba',plan:1,lang:'es'},amount:15000})
 assert.equal((await run('resume',{ticket:(ticket[0]==='a'?'b':'a')+ticket.slice(1)})).code,410)
 body.data.plan=0
 assert.equal((await run('quote',body)).body.ticket,undefined)
 t.mock.method(Date,'now',()=>exp)
 assert.equal((await run('resume',{ticket})).code,410)
})
