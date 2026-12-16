import * as T from 'three'
import {V,sin} from './scenery.js'

// Live kinematic proxies for the moving props. The coupled husk and
// pebble simulation is computed separately by pack-bake.mjs.
export async function loadDynamics(){
 const url=new URL('assets/rapier.mjs',document.baseURI)
 const {default:R}=await import(url.href)
 await R.init()
 return R
}
const Y=V(0,1,0)
function points(geo,scale=V(1,1,1),offset=V()){
 const p=geo.attributes.position,a=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++){
   a[3*i]=p.getX(i)*scale.x+offset.x
   a[3*i+1]=p.getY(i)*scale.y+offset.y
   a[3*i+2]=p.getZ(i)*scale.z+offset.z
 }
 return a
}
export function bindDynamics(R,rig){
 const w=new R.World({x:0,y:-9.81,z:0}),C=R.ColliderDesc,B=R.RigidBodyDesc
 w.lengthUnit=.13;w.timestep=1/120;w.numSolverIterations=7;w.maxCcdSubsteps=5
 const {tray,trough,nuts}=rig.carrier
 const {curve,groups,members}=rig.tree,table=rig.serviceProps
 const paths=[],counts={}
 const hull=(geo,scale,offset)=>C.convexHull(points(geo,scale,offset))
 function bind(label,body,desc,friction=.54,restitution=.08){
   counts[label]=(counts[label]||0)+1
   return w.createCollider(desc.setFriction(friction).setRestitution(restitution),body)
 }
 function track(node,mode,locate=null){
   const body=w.createRigidBody(B.kinematicPositionBased().setCcdEnabled(true))
   body.setEnabled(false)
   const entry={body,node,mode,locate,p:V(),q:new T.Quaternion(),active:false}
   paths.push(entry)
   return body
 }
 function line(key,body,a,b,r){
   const axis=b.clone().sub(a)
   if(axis.length()<.0001)return
   const mid=a.clone().lerp(b,.5)
   bind(key,body,C.capsule(axis.length()*.5,r).setTranslation(...mid.toArray())
    .setRotation(new T.Quaternion().setFromUnitVectors(Y,axis.normalize())))
 }
 const palm=track(rig.roots.orchard.root,'orchard')
 for(let j=0;j<16;j++){
   const a=curve.getPointAt(j/16),b=curve.getPointAt((j+1)/16)
   line('trunk',palm,a,b,.089)
   if(j>10)line('sheath',palm,a,b,.104)
 }
 for(const {branch,segments,spikes,path} of groups){
   const body=track(branch,'orchard')
   // Fixed axil and flexible shoulder lead into the moving bunch.
   for(let j=0;j<60;j+=4)
     line('rachis',j<12?palm:body,path[j],path[j+4],.024*(1-(j+2)/60)+.001)
   for(const spike of spikes){
     for(let j=1;j<spike.length;j+=5)
       line('spike',body,spike[j-1],spike[Math.min(j+4,spike.length-1)],j===1?.0038:.0019)
   }
   for(const linePoints of segments){
     for(let i=1;i<linePoints.length;i+=2)
       line('branch',body,linePoints[i-1],linePoints[Math.min(i+1,linePoints.length-1)],.007)
   }
 }
 for(const m of members){
   const b=track(m.pivot,'orchard')
   const scale=V(1,1,1).multiplyScalar(m.size)
   bind('husk',b,hull(m.surface.geometry,scale))
   bind('calyx',b,hull(m.calyx.geometry,m.calyx.scale.clone().multiplyScalar(m.size),m.calyx.position.clone().multiplyScalar(m.size)))
   line('pedicel',b,V(0,.067*m.size,0),m.local.clone().multiplyScalar(m.size),.003)
   bind('pedicel',track(m.tie,'orchard'),C.cylinder(m.length*.5,.0035))
 }
 const saw=track(rig.pruner,'orchard')
 for(const o of rig.pruner.children)if(o.isMesh&&o.geometry.type!=='BufferGeometry')
   bind('pruner',saw,hull(o.geometry.clone().applyQuaternion(o.quaternion),o.scale,o.position))
 // Use the open pan itself. A single convex hull would seal its mouth.
 const pan=trough.getObjectByName('pressed basin').geometry
 const pads=[false,true].map(large=>{
   const x=large?1.28:1,z=large?1.55:1
   const body=track(tray,'orchard')
   const shell=bind('basin',body,C.trimesh(points(pan,V(x,1,z)),new Uint32Array(pan.index.array)),.60,.1)
   const pad=bind('cushion',body,C.cuboid(.16*x,.04,.185*z).setTranslation(0,-.022,0),.71,.05)
   return {shell,pad,large}
 })
 const surface=track(table.top,'bench unfold')
 bind('table',surface,C.cuboid(.407,.0185,.314),.56,.1)
 for(const [key,model,prop] of [['jar','ball_jar',table.jar],['pitcher','pitcher',table.pitcher],['cup','tasting_cup',table.cup],['opener','furador_de_coco',table.tool]]){
   const b=track(prop,'bench unfold')
   rig.props[model].traverse(o=>{
     if(!o.isMesh||key==='jar'&&o.name!=='jar_glass')return
     const scale=key==='jar'?V(1,1,1):rig.props[model].scale
     bind(key,b,hull(o.geometry.clone().applyQuaternion(o.quaternion),scale,o.position),.46,.065)
   })
 }
 // Open annular wall. A solid lid cylinder would collide with the neck
 // throughout the threaded section even when the band fits properly.
 const band=track(table.lid,'bench')
 bind('lid',band,C.cylinder(.00075,.043).setTranslation(0,.01635,0))
 for(let i=0;i<32;i++){
    const a=i*Math.PI/16
    bind('lid',band,C.cuboid(.0043,.00875,.00094)
      .setRotation(new T.Quaternion().setFromAxisAngle(Y,a))
      .setTranslation(.0444*sin(a),.00875,.0444*Math.cos(a)))
 }
 bind('sieve',track(table.sieve,'bench'),C.cylinder(.002,.0444).setTranslation(0,.002,0))
 for(const {g,cap,plug} of table.nuts){
   bind('husk',track(g,'bench'),hull(rig.art.fruit))
   bind('calyx',track(cap,'bench'),hull(rig.art.rosette))
   bind('plug',track(plug,'bench'),C.cylinder(.023,.0094).setTranslation(0,.023,0))
 }
 const support=track(table.landing,'bench')
 bind('destination',support,C.cuboid(.73,.014,.35).setTranslation(0,-.014,-.14))
 for(const nut of nuts){
   const carried=track(nut,'drive arrival unfold')
   bind('husk',carried,hull(rig.art.fruit,undefined,V(0,-.066,0)))
   bind('calyx',carried,hull(rig.art.rosette,undefined,V(0,.067,0)))
 }
 // Resolve contact of the moving calyx against its convex shoulder in
 // the parent normal, including the changing rotation during levering.
 const skinFor=node=>paths.find(p=>p.node===node).body.collider(0).shape
 const obstacles=[table.cup,table.pitcher,table.jar].map(node=>({
   node,shell:skinFor(node)
 }))
 const opener=skinFor(table.tool)
 const still=V()
 let lastTip=null
 function guardTool(cut){
   const tool=table.tool
   for(const {node,shell} of obstacles){
     if(node.position.distanceTo(tool.position)>.35)continue
     // Sweep in relative space for the approach, then project any overlap
     // caused by rotation or an abrupt seek back onto the free side.
     if(!cut&&lastTip&&tool.position.distanceToSquared(lastTip)<.04){
       const v=tool.position.clone().sub(lastTip)
       if(v.lengthSq()>1e-8){
         const hit=opener.castShape(lastTip,tool.quaternion,v,shell,node.position,node.quaternion,still,.0003,1,false)
         if(hit&&hit.time_of_impact>0)tool.position.copy(lastTip).addScaledVector(v,hit.time_of_impact)
       }
     }
     const contact=opener.contactShape(tool.position,tool.quaternion,shell,node.position,node.quaternion,.0003)
     if(contact&&contact.distance<0){
       tool.position.addScaledVector(contact.normal1,contact.distance-.0003)
     }
   }
   lastTip=tool.position.clone()
 }
 const pairs=table.nuts.map(({g,cap})=>({g,cap,hull:skinFor(g),petal:skinFor(cap)}))
 function seat(){
   for(const {g,cap,hull,petal} of pairs){
     if(g.position.distanceTo(cap.position)>.176)continue
     const up=Y.clone().applyQuaternion(g.quaternion)
     if(up.dot(cap.position.clone().sub(g.position))<.099)continue
     for(let k=0;k<4;k++){
       const c=hull.contactShape(g.position,g.quaternion,petal,cap.position,cap.quaternion,.00012)
       if(!c||c.distance>=.00008)break
       cap.position.addScaledVector(up,(.00012-c.distance)/Math.max(.4,up.dot(c.normal1)))
     }
   }
 }
 const dt=w.timestep
 let elapsed=0,previous='',time=0
 function step(mode,t,delta){
   const cut=mode!==previous||t<time||Math.abs(t-time)>.45
   if(mode==='bench'){seat();guardTool(cut)}
   previous=mode;time=t
   const inTruck=mode==='arrival'||mode==='drive'
   const inBox=inTruck||mode==='unfold'||mode==='orchard'&&t>8.6
   if(!inBox&&mode!=='orchard'&&mode!=='bench')return
   if(mode==='orchard')for(const {shell,pad,large} of pads){
     const selected=large===(trough.scale.x>1)
     shell.setEnabled(selected);pad.setEnabled(selected)
   }
   for(const entry of paths){
     const {node,body,p,q,locate}=entry
     const on=entry.mode.includes(mode)&&(node.visible||locate&&mode==="orchard")&&(!locate||inBox)
     if(on!==entry.active)body.setEnabled(on)
     if(on){
       node.getWorldPosition(p);node.getWorldQuaternion(q)
       if(locate)locate(p,q)
       if(cut||!entry.active){
         body.setTranslation(p,true);body.setRotation(q,true)
       }
     }
     entry.active=on
   }
   elapsed+=Math.min(.083,Math.max(0,delta))
   const steps=Math.max(cut?1:0,Math.floor(elapsed/dt))
   elapsed=Math.max(0,elapsed-steps*dt)
   for(let n=0;n<steps;n++){
     for(const {body,p,q,active} of paths)if(active){
       const f=1/(steps-n)
       const a=body.translation(),r=body.rotation()
       body.setNextKinematicTranslation(V(a.x,a.y,a.z).lerp(p,f))
       body.setNextKinematicRotation(new T.Quaternion(r.x,r.y,r.z,r.w).slerp(q,f))
     }
     w.step()
   }
 }
 return {step,counts,world:w,paths}
}
