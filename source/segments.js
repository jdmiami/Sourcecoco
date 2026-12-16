import {sampleStart,strainStart,filledAt,sealedAt} from './service.js'
// A half-open interval [start, stop) in a single clock for each scene.
// Round absolute boundaries once so fractional frame errors never accrue.
export const fps=30
export const segments={}
function part(id,mode,from,to,choice=0){
 const start=Math.round(from*fps),stop=Math.round(to*fps)
 segments[id]={id,mode,start,stop,frames:stop-start,choice}
}
for(let i=0;i<5;i++)part('miami-'+i,'bay',0,4.65,i)
part('grove','orchard',-2.72,0)
part('open-0','bench',0,sampleStart)
part('taste-0','bench',sampleStart,strainStart)
part('strain-0','bench',strainStart,filledAt)
part('seal','bench',filledAt,sealedAt)
for(let i=0;i<3;i++)part(['home','gym','yoga'][i],'finish',sealedAt,sealedAt+4.2,i)
export function playlist(zone,destination){
 return [segments['miami-'+zone],segments.grove,...Object.values(segments).filter(c=>c.mode==='bench'||(c.mode==='finish'&&c.choice===destination))]
}
// Select by an absolute frame, never by ended events, network speed or
// the number of times the buyer has changed a menu.
export function shotAt(mode,t,zone,destination,confirmed,ending=0){
 const frame=Math.round(fps*t)
 let key
 if(mode==='bay'&&t>=0)key='miami-'+zone
 if(mode==='orchard'&&t<0)key='grove'
 if(mode==='bench'){
   if(t>=sealedAt-1e-7){
    if(!confirmed||ending>=4.2)return null
    const shot=segments[['home','gym','yoga'][destination]]
    return {shot,local:ending}
   }
   if(!confirmed&&t>=filledAt-1e-7)return null
   // Keep the outgoing shot until its continuous clock reaches the gate.
   // Rounding to 30 fps alone can cross it 30 ms before the order state.
   const index=Math.min(frame,(confirmed?segments.seal.stop:segments.seal.start)-1)
   const shot=Object.values(segments).find(c=>c.mode==='bench'&&index>=c.start&&index<c.stop)
   if(!shot||shot.id==='seal'&&!confirmed)return null
   key=shot.id
 }
 if(!key)return null
 const shot=segments[key]
 return {shot,local:Math.max(0,t-shot.start/fps)}
}
