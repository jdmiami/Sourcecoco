export const zones=['Morningside','Edgewater','Wynwood','Downtown','Brickell']
export const windows=['6–9 AM','12–3 PM','5–8 PM']
export const destinations=['Home','Gym','Yoga studio','Office']
const zips=[['33137','33138'],['33132','33137'],['33127','33137'],['33128','33130','33131','33132','33136'],['33129','33130','33131']]
export const validZip=(zone,zip)=>zips[zone]?.includes(zip)
export const consentVersion='reserve-28d-v1'
export function price({plan,qty,extra}){
 if(![0,1].includes(plan)||!Number.isInteger(qty)||qty<1||qty>12||typeof extra!=='boolean')throw Error('Invalid selection')
 const weekly=plan===0,drops=weekly?4:1,base=qty*(weekly?35000:10000),meat=extra?5000*drops:0
 return {weekly,drops,base,meat,total:base+meat}
}
export function add(day,n){
 const d=new Date(day+'T12:00:00Z')
 d.setUTCDate(d.getUTCDate()+n)
 return d.toISOString().slice(0,10)
}
export const dates=(day,weekly)=>Array.from({length:weekly?4:1},(_,i)=>add(day,7*i))
const zone='America/New_York'
const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
export function miami(now){return clock.format(new Date(now)).replace(' ','T')}
export function options(now){
 const local=miami(now),start=local.slice(11,13)>='20'?2:1
 return Array.from({length:10},(_,i)=>add(local.slice(0,10),start+i))
}
export const dow=d=>new Date(d+'T12:00:00Z').getUTCDay()
export const finalDay='9999-12-31'
export const cap=2
// Every matching weekly series occupies one stop per week indefinitely.
// Finite series only conflict where their paid date ranges overlap.
export function available(rows,date,slot,weekly){
 const matches=rows.filter(x=>x.slot===slot&&x.weekday===dow(date)&&x.ends>=date&&(weekly||x.day<=date))
 for(const d of [date,...matches.map(x=>x.day).filter(d=>d>date)]){
  if(matches.filter(x=>x.day<=d&&x.ends>=d).length>=cap)return false
 }
 return true
}
export const contactOK=s=>Number.isInteger(s.zone)&&!!zones[s.zone]&&Number.isInteger(s.destination)&&!!destinations[s.destination]&&
 typeof s.cold==='boolean'&&['name','phone','address','entrance','email','zip'].every(k=>typeof s[k]==='string'&&s[k].length<=150&&!/[\u0000-\u001f]/.test(s[k]))&&
 s.name.trim().length>=2&&s.address.trim().length>=4&&validZip(s.zone,s.zip)&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)&&/^1?\d{10}$/.test(s.phone.replace(/[\s()+.-]/g,''))
