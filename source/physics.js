// Y is up. Dimensions in metres. The transport pivot is 66 mm above the base.
import {V, ramp, mix, PI, sin} from './scenery.js'
export const gravity=9.81
export const trayFloor=-.064, boxFloor=-.136
export const standTop=.7615, truckAxleHeight=.136+.764*.86
export const lidSeconds=2.64
export const endOfHarvest=6.53+2.81+2.4+lidSeconds+.46, caseTime=1.86, endOfTable=caseTime+9.43
export const packedAt=lot=>endOfHarvest+.8*(lot?.extra||0)
export const harvestAt=1.18
export const nest=[
  [-.088,-.04,-.47,.58,-1.12],
  [.078,-.056,1.02,2.22,.51],
  [.009,.078,-1.29,4.38,-.46]
]
// World support distance along -Y. The convex hull has the same support
// function as the source mesh, so the contact plane works at any tilt.
export function bottom(geometry,quat,offset=0){
 const a=geometry.attributes.position
 const d=V(0,1,0).applyQuaternion(quat.clone().invert())
 let y=Infinity
 for(let k=0;k<a.count;k++){
  y=Math.min(y,d.x*a.getX(k)+d.y*(a.getY(k)-offset)+d.z*a.getZ(k))
 }
 return -y
}
// Contact with a padded tray: after free fall, unload the incoming velocity
// over the first 11 ms, then release the compressed batting with damping.
export const padTop=trayFloor+.082
export const padLoad=.0125
export function softLanding(dt,from,rest){
 const touch=rest+padLoad
 const drop=Math.sqrt(2*(from-touch)/gravity)
 if(dt<drop)return {y:from-.5*gravity*Math.max(0,dt)**2,contact:0}
 const speed=drop*gravity
 const crush=.027
 const duration=2*crush/speed
 const u=dt-drop
 if(u<duration)return {y:touch-speed*u*(1-.5*u/duration),contact:1}
 const s=u-duration
 const deflection=(crush-padLoad)*Math.exp(-14*s)*(Math.cos(26*s)+14/26*Math.sin(26*s))
 return {y:rest-deflection*(1-ramp(s,.26,.49)),contact:2}
}

// Both cameras sample the same physics cache. The last projection removes
// the physics solver's sub-millimetre collision tolerance between keyframes.
import track from './rest.json'
import {Quaternion,Euler} from 'three'
import motion from '../assets/motion.json'
const scratch=new Quaternion()
const release=motion.fruit.at(-1)
const initial=new Quaternion().fromArray(release,3).normalize()
const centroid=V(0,.061,0)
const start=centroid.clone().applyQuaternion(initial).add(V(.079+release[0],0,.057+release[2]))
// Empty pockets along the far edge, filled back to front. Guide the shell
// by its centre, keeping the cut opening visible and the wood in contact.
const pockets=[
 [-.316,-.197,.34,-.34,-.16],
 [-.326,-.038,.22,.52,.29],
 [-.308,.117,.415,.14,.098]
].map(([x,z,pitch,yaw,roll])=>({x,z,q:new Quaternion().setFromEuler(new Euler(pitch,yaw,roll,'YXZ'))}))
export const clearingTime=1.37
function clearShell(fruit,i,age,geometry){
 const target=pockets[i],time=age/clearingTime
 const across=ramp(time,.04,.90),away=ramp(time,.14,.99)
 const u=ramp(time,.035,.9),q=fruit.quaternion
 q.copy(initial).slerp(target.q,u)
 const settle=Math.max(0,age-1.12)
 q.multiply(scratch.setFromAxisAngle(V(0,0,1),.068*sin(PI*u)+.024*sin(23*settle)*Math.exp(-9*settle)))
 const pivot=centroid.clone().applyQuaternion(q)
 fruit.position.set(mix(start.x,target.x,across)-pivot.x,bottom(geometry,q),mix(start.z,target.z,away)-pivot.z)
}
const scratchFull=new Quaternion()
export function restPose(fruit,i,age,geometry,opened=false){
 if(opened)return clearShell(fruit,i,age,geometry)
 const frames=track.full[i]
 const f=Math.min(Math.max(0,age*80),frames.length-1)
 const left=Math.floor(f),a=frames[left],b=frames[left+1]||a
 const u=f-left
 fruit.quaternion.fromArray(a,3).normalize().slerp(scratchFull.fromArray(b,3).normalize(),u)
 const p=fruit.position.set(mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u))
 const support=bottom(geometry,fruit.quaternion)
 p.y=age>.26?support:Math.max(support,p.y)
}

// One fixed crown. Nine slots in the padded tray per pass.
// Only the last release starts the tilt down to the barrow.
export const walkDuration=6.58
export const strokeGap=1.57, lastCut=harvestAt+2*strokeGap
export const rollAt=lastCut+1.06, travelDelay=rollAt-2.61
export const traySlots=[...nest,[-.149,.148,.68,1,-.73],[-.026,.216,-.52,2.14,.78],[.126,.18,-.71,-1.5,-.11],
    [.154,-.174,.61,.48,.62],[.006,-.195,.37,.72,-.71],[-.15,-.174,-.62,1,-.52]]
export function lotsFor(quantity){
 const groups=[]
 for(let start=0;start<quantity;start+=3){
   const count=Math.min(3,quantity-start)
   const extra=(count-1)*3
   groups.push({start:3*start,extra,total:quantity*3,final:start+count===quantity,offset:extra*strokeGap})
 }
 return groups
}
export function cutTimes(extra){
 // Route each trajectory through an open part of the cluster. IDs are
 // cushion slots. The identities of the picked fruit are independent.
 const ids=extra===6?[5,3,4,7,8,6,2,0,1]:extra===3?[5,3,4,1,0,2]:[2,0,1]
 return ids.map((id,i)=>({id,time:harvestAt+(i-extra)*strokeGap}))
}

// Integral of a quintic velocity profile. Roll up to walking pace, coast,
// then brake. The angular speed of the tyre is derived from this distance.
export function walkingDistance(elapsed){
 const a=1.36,v=8.1/(walkDuration-a)
 const lead=t=>{const u=Math.max(0,t/a);return v*a*u**4*(2.5+u*(-3+u))}
 if(elapsed<a)return lead(elapsed)
 if(elapsed>walkDuration-a)return 8.1-lead(walkDuration-elapsed)
 return v*(elapsed-.5*a)
}
