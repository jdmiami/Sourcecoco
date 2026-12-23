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
 return Array.from({length:14},(_,i)=>add(local.slice(0,10),start+i))
}
export const dow=d=>new Date(d+'T12:00:00Z').getUTCDay()
export const finalDay='9999-12-31'
// Days without deliveries every year: the U.S. federal holidays on their own
// dates, and Christmas Eve. Staff can open one of them in the calendar.
const nth=(year,month,weekday,n)=>{
 const first=`${year}-${month}-01`
 return add(first,(weekday-dow(first)+7)%7+7*(n-1))
}
const holidays=year=>[`${year}-01-01`,nth(year,'01',1,3),nth(year,'02',1,3),add(nth(year,'06',1,1),-7),`${year}-06-19`,`${year}-07-04`,
 nth(year,'09',1,1),nth(year,'10',1,2),`${year}-11-11`,nth(year,'11',4,4),`${year}-12-24`,`${year}-12-25`]
export const holiday=day=>holidays(+day.slice(0,4)).includes(day)
// One driver, three runs a day. Each window takes one stop. The day limit is
// checked on its own so an older double booking also uses up the day.
export const windowCap=1
export const dayCap=3
// `free` lists the dates on which a booking has given its place back, because
// that stop was moved or canceled. A new weekly series ignores the gaps in
// another weekly series, which still needs the same place the week after.
export function occupying(rows,date,at,weekly=false){
 return rows.filter(x=>x.weekday===dow(date)&&x.day<=at&&x.ends>=at&&
  (weekly&&x.weekly||!x.free?.includes(weekly?x.day:date)))
}
// The busiest date is the first one or the day another series begins.
export function available(rows,date,slot,weekly,closed=[]){
 if(dates(date,weekly).some(d=>closed.includes(d)))return false
 const starts=weekly?rows.filter(x=>x.weekday===dow(date)&&x.day>date).map(x=>x.day):[]
 return [date,...starts].every(at=>{
  const taken=occupying(rows,date,at,weekly)
  return taken.length<dayCap&&taken.filter(x=>x.slot===slot).length<windowCap
 })
}
export const contactOK=s=>Number.isInteger(s.zone)&&!!zones[s.zone]&&Number.isInteger(s.destination)&&!!destinations[s.destination]&&
 typeof s.cold==='boolean'&&['name','phone','address','entrance','email','zip'].every(k=>typeof s[k]==='string'&&s[k].length<=150&&!/[\u0000-\u001f]/.test(s[k]))&&
 s.name.trim().length>=2&&s.address.trim().length>=4&&validZip(s.zone,s.zip)&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email)&&/^1?\d{10}$/.test(s.phone.replace(/[\s()+.-]/g,''))
