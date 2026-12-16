import {ramp,PI,sin,cos} from './scenery.js'

// Metres in the same Y-up space as the barrow. The rear axle follows
// the driveway. A quarter-circle with easing curvature leads due east.
export const farmStart={x:1.01,cart:8.1,ground:-.407}
const roll=1.12,arc=6.35,lead=2.48,fast=7.2
// The first address field opens as the truck enters the bend. The street
// shot continues under the form and is only a prerequisite for braking.
export const addressAt=2.45,departureTime=10.8,arrivalTime=6.2
const turnStart=roll,turnEnd=roll+arc
const heading=d=>-PI*.5*ramp(d,turnStart,turnEnd)
const table=[{x:farmStart.x,z:farmStart.cart-.72-roll}]
for(let i=1;i<=512;i++){
 const p=table[i-1],step=arc/512,yaw=heading(roll+(i-.5)*step)
 table.push({x:p.x-sin(yaw)*step,z:p.z-cos(yaw)*step})
}
const exit=table.at(-1)
export const laneZ=exit.z
export function atDistance(d){
 if(d<=roll)return {x:farmStart.x,z:farmStart.cart-.72-d,yaw:0}
 if(d>=turnEnd)return {x:exit.x+d-turnEnd,z:exit.z,yaw:-PI/2}
 const f=(d-roll)*512/arc,i=Math.min(511,Math.floor(f)),a=table[i],b=table[i+1]
 return {x:a.x+(b.x-a.x)*(f-i),z:a.z+(b.z-a.z)*(f-i),yaw:heading(d)}
}
// Integral of a minimum-jerk change of speed. Hold cornering speed
// down until the front of the cab clears the gate.
const travel=(t,T)=>{
 const u=Math.max(0,Math.min(1,t/T))
 return T*u**4*(2.5-3*u+u*u)+Math.max(0,t-T)
}
export function tripDistance(t){
 return lead*travel(t-.25,1.85)+(fast-lead)*travel(t-4.35,3.25)
}
export function approach(t){
 const u=Math.min(arrivalTime,Math.max(0,t))
 return fast*(u-travel(u-1.8,arrivalTime-1.8))
}
export function routePose(time,arrival=0){
 const distance=tripDistance(time)+approach(arrival),p=atDistance(distance)
 const lane=ramp(arrival,.18,4.54)
 p.z-=4.4*lane
 // Steer into the pull-off, then straighten parallel to the curb.
 const ahead=Math.min(arrivalTime,arrival+.001)
 const side=4.4*(ramp(ahead,.18,4.54)-lane)
 if(side>0)p.yaw+=Math.atan2(side,approach(ahead)-approach(arrival))
 return {...p,distance}
}
