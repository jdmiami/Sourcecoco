import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHmac,createHash} from 'node:crypto'
mkdirSync('public',{recursive:true})
const files={
 'index.html':'f69e6691d8da6f2179cabd25b10913a1e14982c8',
 'app.css':'abb85af9ab80198b23e27ac67ea0ba48b4952aae',
 'app.js':'b17c8be2ebd036afe9a2f1be97d75f99e3783337',
 'api/pay.js':'ca2726ba2319d1cbefb2c7817f27a6812337b4cf',
 'api/_subs.js':'e48b8338b2d7a9316bd9d5294d980269d2a3d96c',
 'api/schedule.js':'b87bf5f87d1c652f004be2982019997dab67bbe2',
 'package.json':'65bf959e601d49a165557b887bdf051f6e7833ee'
}
for(const [name,want] of Object.entries(files)){
 const asset=!name.includes('/')&&!name.endsWith('.json')
 const data=asset?Buffer.from(await (await fetch('https://admin.sourcecoco.com/'+name)).arrayBuffer()):readFileSync(name)
 if(createHash('sha1').update(data).digest('hex')!==want)throw Error('Asset mismatch '+name)
 if(asset)writeFileSync('public/'+name,data)
}
// Check that the restricted relay can authenticate without sending any mail.
import nodemailer from 'nodemailer'
const clean=v=>(v||'').replace(/\\[nr]|[\u200b-\u200d\ufeff]/g,'').trim().replace(/^["']|["']$/g,'')
 const user=clean(process.env.GMAIL_USER),pass=clean(process.env.GMAIL_APP_PASSWORD).replace(/\s/g,'')
if(!user||!pass||!process.env.FILM_MAIL_KEY)throw Error('Relay configuration missing')
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(user))throw Error('Relay configuration email format')
if(!/^[a-zA-Z0-9]{16}$/.test(pass))throw Error('Relay configuration app password format')
try{
 await nodemailer.createTransport({service:'gmail',auth:{user,pass},connectionTimeout:9000,greetingTimeout:8000,socketTimeout:12000}).verify()
 writeFileSync('public/relay-ready.txt',createHmac('sha256',process.env.FILM_MAIL_KEY).update('source-coco-relay-ready-v1').digest('hex'))
 console.log('SMTP authentication verified')
}catch(e){
 writeFileSync('public/relay-ready.txt','off')
 console.log('Film sign-in disabled',e.code,Number(e.responseCode))
}
