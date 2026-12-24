// Sends the sign-in code through the Gmail account that customers already know.
// Workers have no SMTP client, so this speaks just the part Gmail needs over TLS.
const clean=v=>(v||'').replace(/\\[nr]|[\u200b-\u200d\ufeff]/g,'').trim().replace(/^["']|["']$/g,'')
const login=env=>({user:clean(env.GMAIL_USER),pass:clean(env.GMAIL_APP_PASSWORD).replace(/\s/g,'')})
const address=/^[-a-zA-Z0-9_+.]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s)))
// Hide sign-in for a while after Gmail refuses the login.
let refused=0
export const mailReady=env=>{
 const {user,pass}=login(env)
 return address.test(user)&&pass.length>=16&&Date.now()-refused>600000
}
export function message(from,to,code,lang,now=new Date()){
 const es=lang==='es'
 const text=es?'Tu código de verificación es '+code+'. Caduca en 10 minutos. No lo compartas. Si no solicitaste este código, ignora este mensaje.':'Your verification code is '+code+'. It expires in 10 minutes. Do not share it. If you did not request this code, ignore this message.'
 return ['From: Source Coco <'+from+'>','To: <'+to+'>',
  'Subject: =?UTF-8?B?'+b64(es?'Tu código de Source Coco':'Your Source Coco sign-in code')+'?=',
  'Date: '+now.toUTCString().replace('GMT','+0000'),'Message-ID: <'+crypto.randomUUID()+'@sourcecoco.com>',
  'MIME-Version: 1.0','Content-Type: text/plain; charset=utf-8','Content-Transfer-Encoding: base64','',
  b64(text).replace(/.{76}/g,'$&\r\n')].join('\r\n')
}
const gmail=async()=>(await import('cloudflare:sockets')).connect({hostname:'smtp.gmail.com',port:465},{secureTransport:'on',allowHalfOpen:false})
export async function sendCode(env,{email,code,lang},open=gmail){
 const {user,pass}=login(env)
 if(!address.test(user)||!pass||!address.test(email)||email.length>150||!/^\d{6}$/.test(code))throw Error('mail')
 const socket=await open()
 const reader=socket.readable.getReader(),writer=socket.writable.getWriter()
 const decoder=new TextDecoder(),encoder=new TextEncoder()
 let buffer=''
 // A reply ends at the first line with a space after its three-digit code.
 const reply=async()=>{
  for(;;){
   const end=/^(\d{3})(?: .*)?\r\n/m.exec(buffer)
   if(end){buffer=buffer.slice(end.index+end[0].length);return +end[1]}
   const {value,done}=await reader.read()
   if(done||buffer.length>20000)throw Error('mail')
   buffer+=decoder.decode(value,{stream:true})
  }
 }
 const say=async(line,want)=>{
  await writer.write(encoder.encode(line+'\r\n'))
  const got=await reply()
  if(got!==want){
   if(got===535||got===534)refused=Date.now()
   throw Error('mail')
  }
 }
 let timer
 try{
  await Promise.race([(async()=>{
   if(await reply()!==220)throw Error('mail')
   await say('EHLO sourcecoco.com',250)
   await say('AUTH PLAIN '+b64('\0'+user+'\0'+pass),235)
   await say('MAIL FROM:<'+user+'>',250)
   await say('RCPT TO:<'+email+'>',250)
   await say('DATA',354)
   await say(message(user,email,code,lang)+'\r\n.',250)
  })(),new Promise((_,no)=>{timer=setTimeout(()=>no(Error('mail')),20000)})])
 }finally{
  clearTimeout(timer)
  // Gmail has accepted or refused the message by now. Don't make the guest wait for goodbye.
  Promise.resolve(socket.close()).catch(()=>{})
 }
}
