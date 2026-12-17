import {createHmac,timingSafeEqual} from 'node:crypto'
import nodemailer from 'nodemailer'
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store')
 const key=process.env.FILM_MAIL_KEY
 if(!key||req.method!=='POST'||req.headers['content-type']!=='application/json')return res.status(404).end()
 const {email,code,lang,at}=req.body||{}
 if(!Number.isSafeInteger(at)||Math.abs(Date.now()-at)>45000||typeof email!=='string'||email.length>150||!/^[-a-zA-Z0-9_+.]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)||typeof code!=='string'||!/^\d{6}$/.test(code)||!['en','es'].includes(lang))return res.status(400).end()
 const expected=createHmac('sha256',key).update(JSON.stringify([email,code,lang,at])).digest()
 const signature=Buffer.from(String(req.headers['x-film-signature']||''),'hex')
 if(expected.length!==signature.length||!timingSafeEqual(expected,signature))return res.status(403).end()
 const clean=v=>(v||'').replace(/\\[nr]|[\u200b-\u200d\ufeff]/g,'').trim().replace(/^["']|["']$/g,'')
 const user=clean(process.env.GMAIL_USER),pass=clean(process.env.GMAIL_APP_PASSWORD).replace(/\s/g,'')
 const smtp=nodemailer.createTransport({service:'gmail',auth:{user,pass},connectionTimeout:7000,greetingTimeout:6000,socketTimeout:12000,disableFileAccess:true,disableUrlAccess:true})
 try{
  const es=lang==='es'
  await smtp.sendMail({from:{name:'Source Coco',address:user},to:{address:email},subject:es?'Tu código de Source Coco':'Your Source Coco sign-in code',
   text:es?'Tu código de verificación es '+code+'. Caduca en 10 minutos. No lo compartas. Si no solicitaste este código, ignora este mensaje.':'Your verification code is '+code+'. It expires in 10 minutes. Do not share it. If you did not request this code, ignore this message.'})
  return res.status(204).end()
 }catch{return res.status(503).end()}
}
