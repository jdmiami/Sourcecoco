// Serves www.sourcecoco.com. Pages, scripts and pictures are static assets.
// Film and sound come from R2 in byte ranges, which Safari needs to play them.
import {gateway} from './gateway.mjs'
import {miami} from './rules.mjs'
const common={
 'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
 'Strict-Transport-Security':'max-age=63072000'
}
const types={mp4:'video/mp4',m4a:'audio/mp4'}
const wrap=(response,extra={})=>{
 const out=new Response(response.body,response)
 for(const [k,v] of Object.entries({...common,...extra}))out.headers.set(k,v)
 return out
}
// One range only. Anything else gets the whole file, as the standard allows.
export function parseRange(value,size){
 const m=/^bytes=(\d*)-(\d*)$/.exec(value||'')
 if(!m||(!m[1]&&!m[2]))return null
 let start=m[1]?+m[1]:Math.max(0,size-+m[2])
 const end=m[1]&&m[2]?Math.min(+m[2],size-1):size-1
 if(m[1]&&m[2]&&+m[2]<start)return null
 if(start>=size||(!m[1]&&+m[2]===0))return 'unsatisfiable'
 return {offset:start,length:end-start+1}
}
async function media(request,env,key){
 const head=await env.MEDIA.head(key)
 if(!head)return null
 const headers={'Content-Type':types[key.slice(-3)],'Accept-Ranges':'bytes',ETag:head.httpEtag,'Cache-Control':'public, max-age=3600','Last-Modified':head.uploaded.toUTCString()}
 const seen=request.headers.get('if-none-match')
 if(seen&&(seen==='*'||seen.split(',').some(t=>t.trim().replace(/^W\//,'')===head.httpEtag)))return new Response(null,{status:304,headers})
 const only=request.headers.get('if-range')
 const range=only&&only!==head.httpEtag?null:parseRange(request.headers.get('range'),head.size)
 if(range==='unsatisfiable')return new Response(null,{status:416,headers:{...headers,'Content-Range':'bytes */'+head.size}})
 const length=range?range.length:head.size
 if(range)headers['Content-Range']='bytes '+range.offset+'-'+(range.offset+range.length-1)+'/'+head.size
 headers['Content-Length']=String(length)
 const status=range?206:200
 if(request.method==='HEAD')return new Response(null,{status,headers})
 // Pin to the version just measured, so a replaced film can't mix with the old one.
 const file=await env.MEDIA.get(key,{...(range&&{range}),onlyIf:{etagMatches:head.etag}})
 if(!file?.body)return new Response(null,{status:503,headers:{'Retry-After':'1'}})
 return new Response(file.body,{status,headers})
}
// Keeps one number per order step per day: no address, visitor or order details.
async function count(request,env){
 const no=status=>new Response(null,{status,headers:{'Cache-Control':'no-store'}})
 if(request.method!=='POST'||!['same-origin',null].includes(request.headers.get('sec-fetch-site')))return no(400)
 const step=(await request.text()).slice(0,60)
 if(!/^[a-z_-]{1,40}$/.test(step))return no(400)
 const day=miami(Date.now()).slice(0,10)
 // At most 80 different steps a day, so made-up names can't fill the table.
 await env.DB.prepare('INSERT INTO counts(day,step,hits) SELECT ?1,?2,1 WHERE EXISTS(SELECT 1 FROM counts WHERE day=?1 AND step=?2) OR (SELECT count(*) FROM counts WHERE day=?1)<80 ON CONFLICT(day,step) DO UPDATE SET hits=hits+1').bind(day,step).run()
 return no(204)
}
export async function site(request,env,api){
 const url=new URL(request.url)
 const live=env.SITE&&url.host===new URL(env.SITE).host
 const extra=live?{}:{'X-Robots-Tag':'noindex'}
 // The old checkout is closed. This name is kept for a staff dashboard.
 if(url.host==='admin.sourcecoco.com')return Response.redirect(env.SITE+'/',302)
 if(live&&url.protocol==='http:'){
  url.protocol='https:'
  return Response.redirect(url.href,308)
 }
 if(url.pathname==='/api/commerce')return wrap(await gateway(request,env,api),extra)
 if(url.pathname==='/api/count')return wrap(await count(request,env).catch(()=>new Response(null,{status:204})),extra)
 // Only the Worker's own address offers the order API and Square's webhook.
 if(url.pathname.startsWith('/api/'))return live?wrap(new Response('Not found',{status:404})):api(request)
 if(!['GET','HEAD'].includes(request.method))return wrap(new Response(null,{status:405,headers:{Allow:'GET, HEAD'}}),extra)
 if(/^\/[\w./-]+\.(mp4|m4a)$/.test(url.pathname)){
  const found=await media(request,env,url.pathname.slice(1))
  if(found)return wrap(found,extra)
 }else{
  if(url.pathname==='/')url.pathname='/index.html'
  const page=await env.ASSETS.fetch(new Request(url,request))
  if(page.status!==404)return wrap(page,extra)
 }
 return wrap(new Response('Not found',{status:404,headers:{'Content-Type':'text/plain; charset=utf-8'}}),extra)
}
