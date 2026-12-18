import {gunzipSync} from 'node:zlib'
import {swingLid,binZ,bays,tracks,wave,waveOf,slotOrder,caseDepth,caseZ} from './packing.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {truckAxleHeight,traySlots,lotsFor,standTop,bottom,gravity} from './physics.js'
import {intoCooler,ontoTable,curbOrder,curbRelease,releaseAt,frameLoad} from './transfer.js'
const bytes=readFileSync('assets/film.glb')
const n=bytes.readUInt32LE(12)
const doc=JSON.parse(bytes.subarray(20,20+n))
const prim=doc.meshes[doc.nodes.find(node=>node.name==='fruit').mesh].primitives[0]
const attr=doc.accessors[prim.attributes.POSITION],view=doc.bufferViews[attr.bufferView]
const xyz=new Float32Array(bytes.buffer,bytes.byteOffset+28+n+(view.byteOffset||0)+(attr.byteOffset||0),3*attr.count)
const geo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(xyz,3))
const group=traySlots.map(()=>new T.Group())
const rig={cam:new T.PerspectiveCamera(36,390/844,.003,49)}
const camera=rig.cam
const pack=tracks(new Int16Array(gunzipSync(readFileSync('assets/pack.bin')).buffer))
for(let qty=1;qty<=12;qty++){
 const lots=lotsFor(qty),layout=bays(lots.at(-1))
 assert.equal(layout.length,1)
 assert.equal(lots.reduce((a,l)=>a+l.extra+3,0),3)
 layout.forEach(([x,z],i)=>{
   assert.ok(Math.abs(x)+.257<.53&&z+.231<.70)
   assert.ok(z-.231>caseZ+caseDepth/2)
   for(const [u,v] of layout.slice(0,i))assert.ok(Math.abs(x-u)>.514||Math.abs(z-v)>.462)
 })
}
assert.ok(pack.radii.every(r=>r>=7600&&r<=10600))
for(const count of [3,6,9]){
 const end=wave*count/3,pose=pack.sample(end,count)
 assert.equal(pose.a.count,count)
 assert.equal(pose.a.chips,1008*count/3)
 for(let j=0;j<pose.a.chips;j++){
   const i=pose.a.xyz+3*j
   const [x,y,z]=Array.from(pack.data.subarray(i,i+3),v=>v/4000),r=pack.radii[j]/1e6
   assert.ok(Math.abs(x)+r<.241&&Math.abs(z)+r<.219&&y+r<.194&&y-r>-.12,'stray pebble '+[j,x,y,z])
 }
 for(let row=0;row<count/3;row++){
   const t=row*wave
   const p=pack.sample(t,count),q=pack.sample(t+.1,count)
   assert.equal(p.a.chips,1008*row)
   assert.equal(pack.sample(t+.48,count).a.chips,1008*row)
   assert.ok(pack.sample(t+.66,count).a.chips>1008*row)
   pack.fruit(group[0],row*3,p);pack.fruit(group[1],row*3,q)
   assert.ok(Math.abs(group[0].position.y-group[1].position.y-.005*gravity)<.002)
 }
 let top=-1
 for(let i=0;i<count;i++){
   const obj=group[i]
   pack.fruit(obj,i,pose)
   const distance=bottom(geo,obj.quaternion,.066)
   top=Math.max(top,obj.position.y+.129)
   assert.ok(obj.position.y-distance>=-.12)
 }
 assert.ok(top<.194,'lid clearance')
 console.log('PASS ·',count,'fruit,',pose.a.chips,'pebbles, head space (mm)',(1000*(.194-top)).toFixed(2))
}
// Test the film's three fruit against the open panel, including handles
// and catches, in the different truck orientations at farm and curb.
const turn=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-Math.PI/2)
const parked=new T.Vector3(1.36-binZ,truckAxleHeight-.03,-.963)
const bin=new T.Object3D(),panel=new T.Object3D()
bin.add(panel)
swingLid(panel,0)
const envelope=new T.Box3(new T.Vector3(-.266,-.021,-.239),new T.Vector3(.266,.052,.239))
function scan(count,pose){
 bin.position.set(1.01,truckAxleHeight-.407,binZ-.72)
 bin.quaternion.identity()
 if(pose===table){
   bin.position.copy(parked)
   bin.quaternion.copy(turn)
 }
 let closest=1,when='',low=1,carried=1
 for(let f=0;f<=(pose===table?440:Math.round((wave*count/3+releaseAt)*100));f++){
   const t=f/100
   const points=[]
   for(let i=0;i<count;i++){
     const obj=group[i]
     pose(obj,i,t,count)
     if(count===3&&(pose===loading||countNow===3)){
       const local=panel.worldToLocal(obj.position.clone())
       assert.ok(envelope.distanceToPoint(local)>.064,pose.name+' lid contact at '+t+' fruit '+i)
     }
     for(const [j,p] of points.entries()){
       const sep=p.distanceTo(obj.position)
       // Once both fruit enter the bin, convex husks make deliberate
       // contact. Before release keep the airborne clearance check.
       if(pose===table||t<releaseAt+wave*Math.max(waveOf(i,count),waveOf(j,count)))carried=Math.min(carried,sep)
       if(sep<closest){closest=sep;when=[i,j,t]}
     }
     points.push(obj.position.clone())
     // By mid-lift every occupied slot must be aloft.
     if(t===1.2&&(i<3||pose===table))assert.ok(obj.position.y>(pose===table?1.1:.80))
     if(pose===table&&(f%4===0||f>435)){
       const gap=obj.position.y-standTop-bottom(geo,obj.quaternion,.066)
       if(Math.abs(obj.position.x)<.48&&Math.abs(obj.position.z)<.395)low=Math.min(low,gap)
       if(t>=4.35)assert.ok(Math.abs(gap)<1e-6)
     }
   }
   frameLoad(rig,points,.42,.38,.454)
   camera.updateMatrixWorld()
   for(const p of points)assert.ok(Math.abs(p.project(camera).x)<.88)
 }
 assert.ok(carried>.135,'insufficient airborne centre clearance '+carried)
 assert.ok(closest>.12,'packed husk centres overlap at '+when)
 if(pose===table)assert.ok(low>-1e-6)
 console.log('PASS · '+pose.name+' · '+count+' fruit, minimum centre spacing '+(closest*1000).toFixed(1)+' mm')
}
function loading(obj,i,t,count){
 const [x,z,...angles]=traySlots[i]
 obj.position.set(x,.072,z)
 obj.rotation.set(...angles,'ZXY')
 intoCooler(obj,i,t,1.01,-.407,{x:0,z:.458},pack,count)
}
function table(obj,i,t){
 pack.fruit(obj,slotOrder.indexOf(curbOrder[i]),pack.sample(wave*countNow/3,countNow))
 obj.position.applyQuaternion(turn).add(parked)
 obj.quaternion.premultiply(turn)
 ontoTable(obj,i,t,geo)
}
for(const count of [3,6,9])scan(count,loading)
let countNow=3
for(countNow of [3,6,9])scan(3,table)
assert.ok(releaseAt<3&&curbRelease<3)
