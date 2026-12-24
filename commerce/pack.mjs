// Splits a checkout of the site branch into what Cloudflare serves:
//   node commerce/pack.mjs <site checkout> <output folder>
// <output>/public holds the static assets. <output>/media.json lists the films
// and sounds for R2 with their sizes and SHA-256 checksums.
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
const [from,to]=process.argv.slice(2)
if(!from||!to)throw Error('usage: node commerce/pack.mjs <site checkout> <output folder>')
// Server code, notes and films that no page plays. They stay in the repository.
const skip=/^(\.git.*|\.superstack|\.claude|\.vercel|\.wrangler|api|lib|node_modules|source|vercel\.json|natural\.mp4|curbside\.mp4|homestead\.mp4|homestead-comparison\.jpg|review\.pdf)$/
const pub=path.join(to,'public'),media={}
fs.rmSync(pub,{recursive:true,force:true})
const walk=dir=>{
 for(const e of fs.readdirSync(path.join(from,dir),{withFileTypes:true})){
  const name=path.posix.join(dir,e.name)
  if(!dir&&skip.test(e.name))continue
  if(e.isDirectory()){walk(name);continue}
  if(!e.isFile())throw Error('Not a plain file: '+name)
  const data=fs.readFileSync(path.join(from,name))
  if(/\.(mp4|m4a)$/.test(name)){
   media[name]={size:data.length,sha256:createHash('sha256').update(data).digest('hex')}
   continue
  }
  if(data.length>25*1024*1024)throw Error('Too large for a static asset: '+name)
  fs.mkdirSync(path.dirname(path.join(pub,name)),{recursive:true})
  fs.writeFileSync(path.join(pub,name),data)
 }
}
walk('')
fs.writeFileSync(path.join(pub,'_headers'),`/*
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=63072000
https://source-coco-film-production.jdmiami.workers.dev/*
  X-Robots-Tag: noindex
/.well-known/apple-developer-merchantid-domain-association
  Content-Type: application/octet-stream
`)
fs.writeFileSync(path.join(to,'media.json'),JSON.stringify(media,null,1)+'\n')
console.log(Object.keys(media).length+' media files')
