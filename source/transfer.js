import * as T from 'three'
import {V,ramp,mix,sin,cos} from './scenery.js'
import {packIndex,wave,waveOf} from './packing.js'
import {truckAxleHeight,standTop,restPose} from './physics.js'

export const loadingAt=6.53, releaseAt=2.81
// Same lift clock for the entire load. Clear the rim before horizontal
// transport. Vertical acceleration at the top stays well below free fall.
function lift(fruit,start,end,q0,q1,t,apex,release,roll,spread=0){
 const up=ramp(t,0,1.07),across=ramp(t,.43,release-.51),down=ramp(t,release-.82,release)
 const bow=4*across*(1-across)
 fruit.position.lerpVectors(start,end,across)
 fruit.position.y=mix(start.y,apex,up)+(end.y-apex)*down
 fruit.position.z+=.039*bow
 fruit.position.x+=spread*bow
 fruit.quaternion.slerpQuaternions(q0,q1,across)
 fruit.rotateZ(roll*bow)
}
// Each group clears the cart as one. From release onward use the same
// 150 Hz Rapier simulation for all nine fruit and the poured pebble ice.
export function intoCooler(fruit,i,t,truckX,floor,tail,pack,count){
 const age=t-releaseAt, local=t-waveOf(i,count)*wave
 if(local<=0)return
 const slot=packIndex(i,count)
 const box=V(truckX+tail.x,floor+truckAxleHeight,tail.z-.72)
 const start=fruit.position.clone(),q=fruit.quaternion.clone()
 pack.fruit(fruit,slot,pack.sample(Math.max(waveOf(i,count)*wave,age),count))
 fruit.position.add(box)
 if(local<releaseAt){
   const end=fruit.position.clone(),rot=fruit.quaternion.clone()
   // The load crosses the open panel from the hinge side. Allow for
   // the full span, the raised handle, the husk and its cut stalk.
   const highPoint=box.y+.196+.514+.148
   lift(fruit,start,end,q,rot,local,highPoint+.014*(i%3),releaseAt,.057,.026*(slot%3-1))
 }
}
// Follow the actual three-dimensional subject. Use the horizontal extent in
// camera space, so a portrait screen can fit the group through a turn.
export function frameLoad(rig,points,yaw,elev,width,offset=0){
 const cam=rig.cam
 const center=points.reduce((sum,p)=>sum.add(p),V()).multiplyScalar(1/points.length)
 center.y+=offset
 const radial=V(sin(yaw)*cos(elev),sin(elev),cos(yaw)*cos(elev))
 const side=V(cos(yaw),0,-sin(yaw))
 const h=Math.tan(cam.fov*Math.PI/360)
 let d=width/(2*h*Math.min(1,cam.aspect))
 for(const point of points){
   const delta=point.clone().sub(center)
   d=Math.max(d,delta.dot(radial)+.072+(Math.abs(delta.dot(side))+.078)/(h*cam.aspect*.86))
 }
 cam.position.copy(center).addScaledVector(radial,d)
 cam.lookAt(center)
 rig.distance=d
 return center
}

export const curbOrder=[0,2,1]
export const curbRelease=2.91
export function ontoTable(fruit,i,t,geometry){
 if(t<0)return 0
 const start=fruit.position.clone(),initial=fruit.quaternion.clone()
 // A shared release into the three-body 480 Hz simulation. The simulated
 // origin is at the husk base, whereas the transport pivot is at its centre.
 const age=t-curbRelease
 restPose(fruit,i,age,geometry)
 const dest=fruit.position.clone().add(V(0,.066,0).applyQuaternion(fruit.quaternion))
 dest.y+=standTop
 lift(fruit,start,dest,initial,fruit.quaternion.clone(),t,1.186+.008*i,curbRelease,-.105)
 // Turn the whole formation by a quarter turn while aloft. A direct
 // lerp between perpendicular rows would collapse the centre spacing.
 const f=ramp(t,.43,curbRelease-.51)
 const a=f*Math.PI*.5,side=(i-1)*.172
 fruit.position.x+=side*(sin(a)-f)
 fruit.position.z+=side*(cos(a)-(1-f))
 return ramp(age,-.46,.12)
}
