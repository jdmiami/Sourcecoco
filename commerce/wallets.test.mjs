import assert from 'node:assert/strict'
import {attach} from '../source/order-client.js'
const audit=[],mounted=[],nodes=new Map()
let cashHandler
const token=method=>async o=>{
 audit.push([method,o?.intent])
 return {status:'OK',token:method+'-token'}
}
function wallet(name){
 return {
  tokenize:token(name),
  async attach(el,options,should){
   assert.ok(el)
   if(name==='cash'){assert.equal(options,false);assert.ok(await should())}
  },
  addEventListener(type,fn){if(type==='ontokenization')cashHandler=fn},
  async destroy(){audit.push(['destroy',name])}
 }
}
globalThis.location={origin:'https://www.sourcecoco.com'}
globalThis.document={head:{appendChild:s=>s.onload()},createElement:()=>({})}
const payments={
 card:async()=>wallet('card'),applePay:async()=>wallet('apple'),googlePay:async()=>wallet('google'),
 giftCard:async()=>wallet('gift'),
 cashAppPay:async(r,options)=>{
  assert.equal(options.redirectURL,location.origin+'/?cashreturn=1')
  assert.equal(options.referenceId,'reservation')
  return wallet('cash')
 },
 paymentRequest:({total})=>{assert.equal(total.amount,'150.00');return {}}
}
globalThis.window={ApplePaySession:{},Square:{payments:()=>payments}}
const ui={
 id:'reservation',remember:async()=>true,
 root:{isConnected:true,querySelector:key=>{if(!nodes.has(key))nodes.set(key,{});return nodes.get(key)}},
 pay:(type,nonce)=>audit.push([type,nonce]),error:()=>audit.push(['error']),
 ready:key=>mounted.push(key),unavailable:key=>audit.push(['unavailable',key])
}
const pause=()=>new Promise(r=>setTimeout(r,5))
const buyer={name:'Test User',phone:'3055550100',email:'test@example.com'}
const env={mode:'production'}
const g=await attach(env,15000,false,false,ui)
await g.gift()
await pause()
assert.deepEqual(mounted.sort(),['apple','cash','gift','google','pay'])
for(const key of ['apple','google','gift','pay'])assert.equal(await g.token(key,buyer),(key==='pay'?'card':key)+'-token')
assert.ok(audit.some(([k,intent])=>k==='card'&&intent==='CHARGE'))
cashHandler({detail:{tokenResult:{status:'OK',token:'fake-cash'}}})
assert.deepEqual(audit.at(-1),['cash','fake-cash'])
cashHandler({detail:{tokenResult:{status:'CANCEL'}}})
assert.deepEqual(audit.at(-1),['error'])
g.destroy()
assert.equal(audit.filter(([k])=>k==='destroy').length,5)
mounted.length=0
const recurring=await attach(env,35000,true,false,ui)
await pause()
assert.deepEqual(mounted,['pay'])
await recurring.token('pay',buyer)
assert.deepEqual(audit.at(-1),['card','STORE'])
recurring.destroy()
mounted.length=0
payments.applePay=async()=>{throw Error('device not supported')}
const other=await attach(env,15000,false,true,ui)
await pause()
assert.deepEqual(mounted.sort(),['cash','google','pay'])
other.destroy()
console.log('PASS token paths for one-time methods, recurring card storage and unsupported-device isolation')
