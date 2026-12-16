// Run with Node and @dimforge/rapier3d-compat 0.19.3. Positions relative to
// the fruit base. The GLB uses metres and Y-up, just like the interactive rig.
const R=require('@dimforge/rapier3d-compat')
const fs=require('node:fs')
const bytes=fs.readFileSync(__dirname+'/assets/film.glb')
const n=bytes.readUInt32LE(12)
const doc=JSON.parse(bytes.subarray(20,20+n))
const prim=doc.meshes[doc.nodes.find(node=>node.name==='fruit').mesh].primitives[0]
const attr=doc.accessors[prim.attributes.POSITION]
const view=doc.bufferViews[attr.bufferView]
const xyz=new Float32Array(bytes.buffer,bytes.byteOffset+28+n+(view.byteOffset||0)+(attr.byteOffset||0),3*attr.count)
function base(q){
 const {x,y,z,w}=q
 let lo=Infinity
 for(let j=0;j<xyz.length;j+=3)lo=Math.min(lo,xyz[j]*2*(x*y+w*z)+xyz[j+1]*(1-2*(x*x+z*z))+xyz[j+2]*2*(y*z-w*x))
 return -lo
}
function simulate(data){
 const world=new R.World({x:0,y:-9.81,z:0})
 world.timestep=1/480
 world.lengthUnit=.13
 world.numSolverIterations=12
 const floor=world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(0,-.02,0))
 world.createCollider(R.ColliderDesc.cuboid(.409,.02,.316).setFriction(.56).setRestitution(.12),floor)
 const result=data.map(([X,Z,rx,ry,rz],i)=>{
  const len=Math.hypot(rx,ry,rz),s=Math.sin(len/2)/len
  const q={x:rx*s,y:ry*s,z:rz*s,w:Math.cos(len/2)}
  const b=world.createRigidBody(R.RigidBodyDesc.dynamic()
   .setTranslation(X,base(q)+[.039,.055,.046][i],Z).setRotation(q)
   .setAngularDamping(7).setCcdEnabled(true))
  const mass=1.25
  const shape=R.ColliderDesc.convexHull(xyz)
  if(!shape)throw Error('Husk hull failed')
  shape.setFriction(.52).setRestitution(.16)
  shape.setMassProperties(mass,{x:0,y:.044,z:0},
    {x:.00168*mass,y:.00151*mass,z:.00168*mass},{x:0,y:0,z:0,w:1})
  world.createCollider(shape,b)
  return {b,track:[]}
 })
 for(let f=0;f<=672;f++){
  if(f%6===0)for(const {b,track} of result){
   const p=b.translation(),q=b.rotation(),contact=base(q)
   const y=f<125?Math.max(contact,p.y):contact
   track.push([p.x,y,p.z,q.x,q.y,q.z,q.w].map(x=>+x.toFixed(7)))
  }
  if(f>288)for(const {b} of result)b.setAngularDamping(7+((f-288)/45)**3)
  world.step()
 }
 world.free()
 return result.map(({track})=>track)
}
R.init().then(()=>{
 const data={
   full:simulate([[-.165,-.139,.34,-.13,.57],[-.052,-.175,-.56,.39,-.48],[.065,-.175,.57,-.32,-.74]])
 }
 for(const shots of Object.values(data))for(const a of shots)console.log(a[0].slice(0,3),'->',a.at(-1), 'angle',Math.round(Math.acos(1-2*(a.at(-1)[3]**2+a.at(-1)[5]**2))*180/Math.PI))
 fs.writeFileSync(__dirname+'/rest.json',JSON.stringify(data))
})
