// Generate the interactive draft's reusable rigid-body tracks. No video frames.
import fs from 'node:fs'
import {gzipSync} from 'node:zlib'
import R from './assets/rapier.mjs'
await R.init()
const bytes=fs.readFileSync('assets/film.glb')
const len=bytes.readUInt32LE(12)
const doc=JSON.parse(bytes.subarray(20,20+len))
const prim=doc.meshes[doc.nodes.find(node=>node.name==='fruit').mesh].primitives[0]
const attr=doc.accessors[prim.attributes.POSITION],view=doc.bufferViews[attr.bufferView]
const xyz=new Float32Array(bytes.buffer,bytes.byteOffset+28+len+(view.byteOffset||0)+(attr.byteOffset||0),3*attr.count).slice()
for(let j=1;j<xyz.length;j+=3)xyz[j]-=.066
let seed=158
const rand=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
const {sin,cos}=Math
const hz=150,fps=30,period=2.4
const w=new R.World({x:0,y:-9.81,z:0})
w.timestep=1/hz;w.lengthUnit=.03;w.numSolverIterations=5;w.maxCcdSubsteps=4
const B=R.RigidBodyDesc,C=R.ColliderDesc
const bin=w.createRigidBody(B.fixed())
const wall=(x,y,z,a,b,c)=>w.createCollider(C.cuboid(a,b,c).setTranslation(x,y,z).setFriction(.44).setRestitution(.105),bin)
wall(0,-.13,0,.25,.012,.229)
for(const s of [-1,1]){
 wall(s*.245,.013,0,.006,.131,.23)
 wall(0,.013,s*.223,.25,.131,.006)
}
const bodies=[],pebbles=[],frames=[],takeout=[]
const tilt=[[-.38,.24,-.42],[.19,1.44,.33],[-.22,2,.36],[-.14,1,-.27],[.33,2.24,-.22],[-.32,-1,.28],[.23,.5,.3],[-.25,1.3,-.38],[.16,2.4,.32]]
function drop(row){
 for(let j=0;j<3;j++){
  const [x,y,z]=tilt[row*3+j].map(n=>n/2)
  const q={x:sin(x)*cos(y)*cos(z)-cos(x)*sin(y)*sin(z),y:cos(x)*sin(y)*cos(z)+sin(x)*cos(y)*sin(z),
    z:cos(x)*cos(y)*sin(z)+sin(x)*sin(y)*cos(z),w:cos(x)*cos(y)*cos(z)-sin(x)*sin(y)*sin(z)}
  const b=w.createRigidBody(B.dynamic().setTranslation((j-1)*.156,.174+.033*rand(),(row-1)*.143+(j===1?.006:-.003))
    .setRotation(q).setAngvel({x:.2*rand(),y:.47*rand(),z:rand()-.5}).setAngularDamping(5.2).setCcdEnabled(true))
  w.createCollider(C.convexHull(xyz).setFriction(.62).setRestitution(.19).setMassProperties(1.25,{x:0,y:-.014,z:0},{x:.0022,y:.0019,z:.0022},{x:0,y:0,z:0,w:1}),b)
  w.createCollider(C.ball(.026).setTranslation(0,.059,0).setDensity(0).setFriction(.47),b)
  bodies.push(b)
 }
}
function scoop(row,k){
 for(let j=0;j<6;j++)for(let i=0;i<7;i++){
   const r=.0076+.003*rand(),x=.30*(k/23-.5)+.023*(j-2.5)+.001*rand()
   const z=(row-1)*.114+(i-3)*.023+.001*rand()
   const b=w.createRigidBody(B.dynamic().setTranslation(x,.322+.013*rand(),z).setLinvel((rand()-.5)*.12,-.86-rand()*.08,(rand()-.5)*.13)
    .setLinearDamping(.14).setAngularDamping(4.2).setCcdEnabled(true))
   w.createCollider(C.ball(r).setFriction(.39).setRestitution(.115).setDensity(917),b)
   pebbles.push({b,r})
 }
}
function snapshot(list,picks){
 const data=[picks.length,pebbles.length]
 for(const b of picks){
   const {x,y,z}=b.translation(),q=b.rotation()
   data.push(...[x,y,z].map(n=>Math.round(30000*n)),...[q.x,q.y,q.z,q.w].map(n=>Math.round(32760*n)))
 }
 for(const {b} of pebbles){
   const p=b.translation()
   data.push(Math.round(p.x*4000),Math.round(p.y*4000),Math.round(p.z*4000))
 }
 list.push(new Int16Array(data))
}
for(let row=0;row<3;row++){
 drop(row)
 for(let k=0;k<hz*period;k++){
   if(k>=75&&k<195&&k%5===0)scoop(row,(k-75)/5)
   if(k%5===0)snapshot(frames,bodies)
   w.step()
 }
 const highest=Math.max(...pebbles.map(({b,r})=>b.translation().y+r))
 console.log('row',row,'highest ice',highest,'centers',bodies.map(b=>Object.values(b.translation()).map(v=>Math.round(v*1000))))
 // Fork the world to let the ice slump into the openings as the first trio leaves.
 const copy=R.World.restoreSnapshot(w.takeSnapshot())
 const ice=pebbles.map(o=>o.b)
 for(const o of pebbles)o.b=copy.getRigidBody(o.b.handle)
 const loose=bodies.map(b=>copy.getRigidBody(b.handle))
 const initial=loose.slice(0,3).map(b=>b.translation())
 for(const b of loose.slice(0,3))b.setBodyType(R.RigidBodyType.KinematicPositionBased,true)
 for(let k=0;k<=hz*1.5;k++){
   if(k%5===0)snapshot(takeout,loose.slice(3))
   const f=Math.min(1,(k+1)/hz/1.07),lift=f**3*(10-15*f+6*f*f)
   initial.forEach((p,i)=>loose[i].setNextKinematicTranslation({x:p.x,y:p.y+(.423-p.y)*lift,z:p.z}))
   copy.step()
 }
 copy.free()
 pebbles.forEach((o,i)=>o.b=ice[i])
}
const data=[new Int16Array([fps,period*fps,frames.length,takeout.length/3,pebbles.length]),new Int16Array(pebbles.map(o=>Math.round(o.r*1e6))),...frames,...takeout]
const output=gzipSync(Buffer.concat(data.map(a=>Buffer.from(a.buffer))),{level:8})
fs.writeFileSync(process.argv[2]||'assets/pack.bin',output)
console.log('compressed bytes',output.length)
