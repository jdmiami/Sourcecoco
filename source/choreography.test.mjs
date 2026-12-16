import assert from 'node:assert/strict'
import * as T from 'three'
import {pitcherPose,sipStart,strainStart,sampleStart,cycle} from './service.js'
import {unload} from './botany.js'
import {runs,inventory,bearingStem} from './crown.js'
import {axes,neck} from './stroke.js'
import {V} from './scenery.js'
import {restPose} from './physics.js'
import {bottom} from './physics.js'
import {readFileSync} from 'node:fs'
const bytes=readFileSync('assets/film.glb')
const n=bytes.readUInt32LE(12)
const doc=JSON.parse(bytes.subarray(20,20+n))
const primitive=doc.meshes[doc.nodes.find(node=>node.name==='fruit').mesh].primitives[0]
const attr=doc.accessors[primitive.attributes.POSITION],view=doc.bufferViews[attr.bufferView]
const xyz=new Float32Array(bytes.buffer,bytes.byteOffset+28+n+(view.byteOffset||0)+(attr.byteOffset||0),3*attr.count)
const geo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(xyz,3))
const members=inventory.map(([x,y,z,size],i)=>{
 const center=V(x,y,z),{d,Z}=axes[i]
 return {center,size,fork:center.clone().addScaledVector(d,neck(size,i)+.003).addScaledVector(Z,.009*Math.sign(d.dot(Z)))}
})
for(const [i,family] of runs.entries()){
 const ids=family.flat(),{path}=bearingStem(i)
 const tip=path.at(-1)
 assert.ok(path[0].distanceTo(V(.024,1.66,-.46))<.14)
 assert.ok(path[12].y>path[0].y)
 assert.ok(tip.y<Math.min(...ids.map(id=>members[id].center.y-.067*members[id].size))-.025)
 for(const [j,p] of path.entries()){
   if(j>32)assert.ok(p.y<path[j-1].y)
   for(const {center,size} of members)
     assert.ok(p.distanceTo(center)>.067*size+.026*(1-.952*j/60),i+' '+j+' '+p.toArray())
 }
 const mass=ids.reduce((m,i)=>m+1.25*inventory[i][3]**3,0)
 assert.equal(unload(mass,1.25,-.1),0)
 const rest=unload(mass,1.25,6)
 assert.ok(rest>0&&Math.abs(rest-1.25*9.81/3000)<1e-7)
 assert.ok(Array.from({length:80},(_,i)=>unload(mass,1.25,i/100)).some(y=>y>rest*1.2))
}
for(let t=sipStart;t<cycle;t+=1/480){
 const pose=pitcherPose(t-sampleStart,t-strainStart)
 if(t<strainStart){
   assert.ok(pose.yaw===Math.PI&&pose.angle===0&&pose.height===0)
 }
 if(pose.tilt>0)assert.ok(pose.height>.3079)
 if(t-strainStart<.84)assert.ok(pose.tilt===0&&pose.yaw===Math.PI)
}
const bodies=Array.from({length:3},()=>new T.Group())
for(let active=0;active<3;active++){
 let last
 for(let sample=0;sample<=480;sample++){
   const centers=[]
   for(const [j,item] of bodies.entries()){
     restPose(item,j,j===active?sample/240:2,geo,j<=active)
     const {position,quaternion:q}=item
     const center=V(0,.061,0).applyQuaternion(q).add(position)
     centers.push(center)
     assert.ok(Math.abs(position.y-bottom(geo,q))<.000001)
     assert.ok(Math.abs(center.x)+.068<.4065&&Math.abs(center.z)+.068<.313)
     if(j===active){
       if(last)assert.ok(center.distanceTo(last)*240<.82)
       last=center
       if(sample===480)assert.ok(center.x<-.29)
     }
   }
   for(const [a,b] of [[0,1],[1,2],[0,2]])if(b<=active||a===active)
     assert.ok(centers[a].distanceTo(centers[b])>.13,'clearance '+JSON.stringify(centers))
 }
}
console.log('PASS · curved stems, pitcher clearance and shell support for all three possible positions through the set-aside')
