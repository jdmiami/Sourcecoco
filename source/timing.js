const ramp=(t,a,b)=>{let k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*k*(10+k*(-15+6*k))}
// One coconut is sampled and fills the glass while two stay closed.
export const sampleStart=10.32, sipStart=sampleStart+2.8, strainStart=sipStart+4.6
export const cycle=strainStart+6.04, filledAt=cycle, sealedAt=filledAt+3
export function portionAt(time){
 const t=Math.max(0,Math.min(time,sealedAt))
 const n=0
 const a=t,b=a-sampleStart,u=a-strainStart,e=t-filledAt
 const inCup=ramp(b,.92,2.09)*(1-ramp(a,sipStart+2.08,sipStart+2.81))
 const portion=ramp(u,2.07,4.42)
 const jarFill=portion
 const inPitcher=ramp(a,4.93,7.34)-.1*ramp(b,.86,2.09)-.9*ramp(u,1.78,4.34)
 const phase=t>=sealedAt?'sealed':e>0?'seal':e===0?'full':u>=0?'strain':
   a>=sipStart?'taste':b>=0?'sample':a>=4.15?'collect':'open'
 return {n,a,b,u,e,phase,inCup,jarFill,inPitcher}
}
export function advanceService(time,dt,confirmed){
 return Math.min(confirmed?sealedAt:filledAt,time+Math.max(0,dt))
}
