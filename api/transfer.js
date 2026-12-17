import { getCache } from '@vercel/functions'
import { randomBytes, createHash } from 'node:crypto'
const ttl=48*3600, block=720000
const hash=b=>createHash('sha256').update(b).digest('hex')
const valid=id=>typeof id==='string'&&/^[0-9a-f]{24}$/.test(id)
const key=()=>randomBytes(12).toString('hex')
function wav(b) {
 if(!Buffer.isBuffer(b)||b.length<4000||b.length>2880044)return false
 const rate=b.readUInt32LE(24)
 return b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,16)==='WAVEfmt '&&
  b.readUInt32LE(4)===b.length-8&&b.readUInt32LE(16)===16&&b.readUInt16LE(20)===1&&
  b.readUInt16LE(22)===1&&[44100,48000].includes(rate)&&b.readUInt16LE(34)===16&&
  b.toString('ascii',36,40)==='data'&&b.readUInt32LE(40)===b.length-44&&b.length<=rate*60+44
}
export default async function transfer(req,res){
 res.setHeader('Cache-Control','private, no-store')
 const cache=getCache({namespace:'voice-room-v1'})
 const read=k=>cache.get(k)
 const store=async(k,v)=>{
  await cache.set(k,v,{ttl,name:'voice-take'})
  if(JSON.stringify(await read(k))!==JSON.stringify(v))throw Error('incomplete transfer')
 }
 const fail=(status,error)=>res.status(status).json({error})
 try {
  const {code,clip,name}=req.query
  if(req.method==='GET'){
   if(valid(code)){
    const group=await read('set:'+code)
    if(!group||Date.now()>=group.expires)return fail(404,'Expired or missing')
    return res.json(group)
   }
   if(!valid(clip))return fail(400,'Invalid code')
   const item=await read('take:'+clip)
   if(!item||Date.now()>=item.expires)return fail(404,'Expired or missing')
   const parts=await Promise.all(Array.from({length:item.parts},(_,i)=>read(clip+':'+i)))
   if(!parts.every(Boolean))return fail(410,'Take expired')
   const bytes=Buffer.concat(parts.map(s=>Buffer.from(s,'base64')))
   if(hash(bytes)!==item.sha)return fail(410,'Take incomplete')
   res.setHeader('Content-Type','audio/wav')
   res.setHeader('Content-Disposition','attachment; filename="'+item.name+'.wav"')
   return res.end(bytes)
  }
  if(req.method!=='POST')return fail(405,'POST required')
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers['x-voice-room']!=='1')return fail(403,'Use the recorder')
  const id=key(), expires=Date.now()+ttl*1000
  if(req.headers['content-type']==='application/json'){
   const {clips}=req.body
   if(!Array.isArray(clips)||!clips.length||clips.length>40||!clips.every(valid))return fail(400,'Invalid list')
   const takes=await Promise.all(clips.map(c=>read('take:'+c)))
   if(takes.some(x=>!x||x.expires<Date.now()))return fail(410,'Missing take')
   await store('set:'+id,{takes,expires:Math.min(...takes.map(x=>x.expires))})
   return res.json({code:id})
  }
  if(typeof name!=='string'||!/^(en|es)-[a-z]{2,12}-[0-9]{1,4}$/.test(name))return fail(400,'Invalid name')
  const b=req.body
  if(!wav(b))return fail(400,'Expected mono PCM')
  const parts=Math.ceil(b.length/block)
  await Promise.all(Array.from({length:parts},(_,i)=>store(id+':'+i,b.subarray(block*i,block*(i+1)).toString('base64'))))
  await store('take:'+id,{id,name,parts,expires,sha:hash(b)})
  return res.json({id})
 }catch{return fail(503,'Transfer unavailable. Save your WAV.')}
}
