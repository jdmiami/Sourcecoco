import {halfGallon,heightFor,lipHeight,bandDepth,barrel} from './glass.js'
import {random} from './scenery.js'
import {curbOrder} from './transfer.js'
import {flushCut} from './stroke.js'
import {buildEnding} from './destination.js'
import {cupScale,tasteMotion} from './tasting.js'
import {restPose,bottom,gravity,standTop} from './physics.js'
import * as T from 'three'

const {PI,sin,cos,sqrt}=Math
const V=(...p)=>new T.Vector3(...p)
const blend=(a,b,t)=>a+(b-a)*t
const ramp=(t,a,b)=>{let k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*k*(10+k*(-15+6*k))}
const arc=t=>16*t*t*(1-t)*(1-t)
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
// A loaded jug first clears the glass vertically. Translation and pitching
// are confined to the interval between the two vertical strokes.
export function pitcherPose(b,u){
 const left=u<0
 const height=left?.104*(ramp(b,0,.39)-ramp(b,2.5,2.79)):
    .308*(ramp(u,.10,.84)-ramp(u,5.18,6.01))
 const tilt=left?ramp(b,.39,.86)-ramp(b,2.09,2.5):ramp(u,1.10,1.78)-ramp(u,4.34,5.02)
 const yaw=PI*(1-ramp(u,.84,1.34)+ramp(u,4.70,5.18))
 const angle=tilt*(.71+.32*(left?ramp(b,.86,2.09):ramp(u,1.78,4.34)))
 return {tilt,height,yaw,angle}
}
// Inner radii sampled from the steel cup, including the rounded heel.
// Keep the free surface horizontal in world space as the pitcher tilts.
const cupProfile=[[3,14],[4.5,16],[12,17.2],[32,19],[52,20.6],[62.5,21.8],[65.4,22.2],[66.5,23.2]]
export function insideCup(y){
 const mm=Math.max(3,Math.min(y*1000,66.5))
 for(let i=1;i<cupProfile.length;i++){
   const [y0,r0]=cupProfile[i-1],[y1,r1]=cupProfile[i]
   if(mm<=y1)return .001*cupScale*blend(r0,r1,(mm-y0)/(y1-y0))
 }
}
export function cupLiquid(){
 const geo=new T.CylinderGeometry(1,1,1,48,14)
 const p=geo.attributes.position,unit=p.clone()
 function set(fill,roll){
   const slope=-Math.tan(roll),level=.0033+.052*fill
   for(let k=0;k<p.count;k++){
     const x=unit.getX(k),z=unit.getZ(k),t=unit.getY(k)+.5
     let y=level
     for(let j=0;j<4;j++) y=T.MathUtils.clamp(level+x*slope*(insideCup(y)-.00065),.0033,.064)
     y=blend(.0033,y,t)
     const radius=insideCup(y)-.00065
     p.setXYZ(k,x*radius,y,z*radius)
   }
   p.needsUpdate=true
   geo.computeVertexNormals()
   return level
 }
 return {geo,set}
}
// Choose the impulse once per object. Scrubbing or a missed frame never
// changes the trajectory. Interleave randomized lanes along the clear lip.
export function scatterMotion(id,cork,random=Math.random){
 const dz=random(),lane=id%3
 const x=(cork?-.16:-.333)+lane*(cork?.045:.078)+(random()-.5)*.012
 const z=(cork?.19:.233)+dz*(cork?.049:.042)
 const vy=(cork?.71:.89)+random()*.26
 const spin=V(random()-.5,random()-.5,random()-.5).normalize()
 const omega=(8+random()*6)*(random()<.5?1:-1)
 const end=new T.Quaternion().setFromEuler(new T.Euler(cork?PI/2:(random()<.47?PI:0),random()*6.28,0,'YXZ'))
 const restitution=(cork?.21:.26)+.075*random()
 return (obj,age)=>{
   if(age<=0)return
   const p=obj.position,q=obj.quaternion
   const contact=rot=>Math.max(...obj.children.filter(o=>o.visible).map(o=>bottom(o.geometry,rot,-o.position.y)))
   const hit=(vy+sqrt(vy*vy+2*gravity*(p.y-contact(end))))/gravity
   const speed=gravity*hit-vy,after=Math.max(0,age-hit)
   // Two ballistic rebounds followed by a small frictional scuff.
   let v=speed*restitution,bounce=after
   if(bounce>2*v/gravity){bounce-=2*v/gravity;v*=restitution}
   const h=Math.max(0,bounce*(v-.5*gravity*bounce))
   const slide=.07,run=(Math.min(age,hit)+slide*(1-Math.exp(-after/slide)))/(hit+slide)
   p.x=blend(p.x,x,run);p.z=blend(p.z,z,run)
   q.premultiply(new T.Quaternion().setFromAxisAngle(spin,omega*(Math.min(age,hit)+.08*(1-Math.exp(-after/.08)))))
   q.slerp(end,ramp(age,hit-.068,hit+.168))
   if(after>0)q.multiply(new T.Quaternion().setFromAxisAngle(spin,.21*sin(after*36)*Math.exp(-12*after)))
   const support=contact(q)
   p.y=age<hit?Math.max(support,p.y+age*(vy-.5*gravity*age)):support+h
 }
}
export function makeService(rig,tools){
 const {group,add,mat,box,rod,tor,shadow,wood,steel,coir,setup}=tools
 const root=setup('bench',.72,.29,.14)
 function load(file,parent,fn){
  const model=rig.props[file]
  model.traverse(o=>{if(o.isMesh)fn(o)})
  parent.add(model)
 }
 // Share the actual opened case's planks with the macro shots.
 const tabletop=rig.foldingTable
 const staging=group(rig.roots.unfold.root,0,standTop,0)
 const wet=new T.MeshStandardMaterial({color:0xbfe5e2,metalness:.45,roughness:.07,transparent:true,opacity:.7,depthWrite:false})
 const crystal=new T.MeshStandardMaterial({color:0x849e96,metalness:.58,roughness:.075,transparent:true,opacity:.39,depthWrite:true})
 crystal.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float strip=exp(-pow(abs(normal.x-.55)*21.,2.))+.68*exp(-pow(abs(normal.x+.66)*18.,2.));
   outgoingLight+=vec3(1.,.96,.8)*(strip*.88+rim*rim*.19);
   float edge=length(fwidth(normal));
   outgoingLight*=.58+.38*strip;
   outgoingLight+=vec3(.49,.52,.51)*smoothstep(.04,.33,edge)*max(0.,normal.y*4.);
   diffuseColor.a=clamp(.12+rim*.71+.40*strip+edge*.92,0.,.93);
   #include <opaque_fragment>`)
 }
 const J=.267,Z=.055,lip=lipHeight
 const jar=group(root,J,0,Z),lid=group(root)
 const {water,fillTo}=halfGallon(jar,lid,rig.props.terrain.relief,steel,crystal)
 rig.props.ball_jar=jar
 const surface=tor(jar,.056,.00083,wet);surface.rotation.x=PI/2
 const bubbles=new T.InstancedMesh(new T.SphereGeometry(.00086,7,5),wet,62)
 jar.add(bubbles);bubbles.frustumCulled=false;bubbles.renderOrder=3
 const dew=new T.InstancedMesh(new T.SphereGeometry(.0011,12,9),crystal,310)
 const tmp=new T.Object3D()
 for(let i=0;i<310;i++){
  const a=i*2.399+.39*sin(7.113*i)
  tmp.position.set(.00005*cos(a)+barrel*cos(a),.033+.134*((i*.3271)%1),(barrel+.00005)*sin(a))
  tmp.scale.setScalar((.28+1.26*(sin(i*2.17)**8)));tmp.updateMatrix();dew.setMatrixAt(i,tmp.matrix)
 }
 dew.renderOrder=6;jar.add(dew)
 const contact=(x,z,r)=>{let q=shadow(root,r,.0004);q.position.set(x,.0004,z);return q}
 const jarShadow=contact(J+.012,Z,.136)
 const sieve=group(root)
 for(let i=0;i<2;i++)tor(sieve,.066,.002,steel,0,i*.003+.002,0).rotation.x=PI/2
 for(let sign of [-1,1])rod(sieve,[.064,.003,.009*sign],[.201,.017,.009*sign],.0021,steel)
 add(sieve,new T.TorusGeometry(.009,.0021,8,24,PI),steel,.201,.017,0).rotation.set(PI/2,0,-PI/2)
 rod(sieve,[-.077,.002,0],[-.063,.002,0],.002,steel)
 const wires=[]
 for(let j=-26;j<=26;j++){
  const x=j*.00243,end=sqrt(.064**2-x*x)
  for(let n=0;n<26;n++){
   for(let swap=0;swap<2;swap++)for(let k=n;k<=n+1;k++){
    const z=end*(k/13-1),y=.003-.026*(1-(x*x+z*z)/.064**2)
    wires.push(swap?x:z,y,swap?z:x)
   }
  }
 }
 const wireGeom=new T.BufferGeometry()
 wireGeom.setAttribute('position',new T.Float32BufferAttribute(wires,3))
 sieve.add(new T.LineSegments(wireGeom,new T.LineBasicMaterial({color:0xa6a093,transparent:true,opacity:.74})))
 const pitcher=group(root),cup=group(root,-.012,0,.191)
 load('pitcher',pitcher,o=>o.material=steel)
 load('tasting_cup',cup,o=>o.material=steel)
 rig.props.tasting_cup.scale.set(cupScale,1,cupScale)
 const sample=cupLiquid(),tasteWater=add(cup,sample.geo,wet)
 tasteWater.frustumCulled=false
 const jugWater=add(pitcher,new T.CylinderGeometry(.038,.038,1,44),wet)
 const waterTop=Array.from({length:jugWater.geometry.attributes.position.count},(_,i)=>jugWater.geometry.attributes.position.getY(i)>0)
 jugWater.frustumCulled=false
 const jugShadow=contact(.099,Z,.104)
 const cupShadow=contact(-.012,.191,.047)
 const tool=group(root)
 load('furador_de_coco',tool,o=>o.material=steel)
 const pith=mat(0xd7bc89,0,.59)
 const toolShade=contact(.104,.225,.102)
 toolShade.rotation.order='YXZ'
 toolShade.rotation.y=-.48
 toolShade.scale.y=.16
 const nuts=[0,1,2].map(()=>{
  const g=rig.makeFruit(root,false)
  const cap=group(root)
  for(const piece of ['rosette','underside'])add(cap,rig.art[piece],piece==="rosette"?rig.bracts:coir)
  const plug=group(root)
  add(plug,new T.CylinderGeometry(.0093,.0074,.046,24),pith,0,.023,0)
  return {g,cap,plug,capShade:contact(0,0,.047),plugShade:contact(0,0,.034),shadow:contact(0,0,.119)}
 })
 const scatter=random(3154)
 for(const cork of [true,false]){
   const lanes=[0,1,2]
   for(const item of nuts){
     const i=lanes.splice(Math.floor(scatter()*lanes.length),1)[0]
     item[cork?'flick':'pop']=scatterMotion(i,cork,scatter)
   }
 }
 const origin=V(.079,0,.057)
 const temp=new T.Quaternion()
 function follow(obj,track,frame){
  const data=rig.tracks[track]
  const index=T.MathUtils.clamp(frame-44,0,data.length-1)
  const n=Math.floor(index),a=data[n],b=data[n+1]||a
  obj.position.set(...a.slice(0,3)).lerp(V(...b.slice(0,3)),index-n).add(origin)
  obj.quaternion.fromArray(a,3).slerp(temp.fromArray(b,3),index-n)
 }
 // Re-time the original 30 fps opening and extraction, stretching the pour.
 function filmFrame(t){
  if(t<.85)return 44
  if(t<4.85)return 44+116*(t-.85)/4
  if(t<7.34)return 160+54*(t-4.85)/2.49
  return Math.min(236,214+(t-7.34)*27)
 }
 const cupHome=cup.position.clone()
 // A single continuous surface along a ballistic streamline. The cross-section
 // follows the local velocity. The last packet detaches and travels to impact.
 function stream(){
  const count=34,sides=11
  const body=new T.BufferGeometry()
  const coords=new T.BufferAttribute(new Float32Array((count+1)*sides*3),3)
  coords.setUsage(T.DynamicDrawUsage)
  body.setAttribute('position',coords)
  const indices=[]
  for(let j=0;j<count;j++)for(let k=0;k<sides;k++){
    const a=j*sides+k,b=j*sides+(k+1)%sides
    indices.push(a,b,a+sides,b,b+sides,a+sides)
  }
  body.setIndex(indices)
  const mesh=add(root,body,jet)
  mesh.renderOrder=2;mesh.frustumCulled=false
  const bead=add(root,new T.SphereGeometry(1,12,9),jet)
  bead.renderOrder=2
  return (from,to,start,end,t,radius)=>{
   mesh.visible=bead.visible=false
   if(t<start||t>=end)return
   const vy=.19,fall=from.y-to.y
   const Tf=(sqrt(vy*vy+2*gravity*Math.max(.0001,fall))-vy)/gravity
   const vx=(to.x-from.x)/Tf,vz=(to.z-from.z)/Tf,v0=Math.hypot(vx,vz,vy)
   const lead=Math.min(t-start,Tf),tail=Math.max(0,t-end+Tf)
   const at=q=>V(from.x+vx*q,from.y-vy*q-.5*gravity*q*q,from.z+vz*q)
   const side=V(-vz,0,vx)
   if(side.lengthSq()<1e-8)side.set(1,0,0)
   side.normalize()
   mesh.visible=lead>tail+.0001
   if(!mesh.visible)return
   for(let j=0;j<=count;j++){
    const q=blend(tail,lead,j/count),center=at(q)
    const speed=Math.hypot(vx,vz,vy+gravity*q)
    const normal=V(vx,-vy-gravity*q,vz).normalize().cross(side)
    const emitted=t-q
    const thin=(.16+.84*ramp(emitted,start,start+.122))*(1-.92*ramp(emitted,end-Tf-.24,end-Tf))
    const r=radius*sqrt(v0/speed)*thin*(1+.043*sin(93*q-22*t)+.018*sin(177*q-32*t))
    for(let k=0;k<sides;k++){
      const angle=2*PI*k/sides,dx=r*cos(angle),dy=r*sin(angle)
      coords.setXYZ(j*sides+k,center.x+side.x*dx+normal.x*dy,center.y+normal.y*dy,center.z+side.z*dx+normal.z*dy)
    }
   }
   coords.needsUpdate=true
   body.computeVertexNormals()
   if(tail>0){
    bead.visible=true
    bead.position.copy(at(tail))
    const w=.00112*sin(PI*tail/Tf)**.39
    bead.scale.set(w,w*1.6,w)
   }
  }
 }
 const jet=mat(0xb3e9e8,.29,.073)
 jet.transparent=true;jet.opacity=.82;jet.depthWrite=false
 jet.side=T.DoubleSide
 jet.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
    float glint=exp(-pow(abs(normal.x+.34)*7.5,2.))+.58*exp(-pow(abs(normal.x-.74)*10.,2.));
    outgoingLight=outgoingLight*.38+vec3(.85,.94,1.)*(.57*edge+.8*glint);
    diffuseColor.a=.48+.35*edge+.14*glint;
    #include <opaque_fragment>`)
 }
 const pour=stream(),drain=stream()
 const rings=[0,1].map(()=>{
   const wave=tor(jar,1,.011,wet)
   wave.rotation.x=PI/2
   wave.renderOrder=3
   return wave
 })
 const droplets=new T.InstancedMesh(new T.SphereGeometry(.00115,7,6),wet,12)
 droplets.frustumCulled=false
 droplets.renderOrder=3
 jar.add(droplets)
 function aim(x,y,z,d,el,drift){
  const dist=d*Math.max(1,.54/rig.cam.aspect)
  rig.cam.position.set(x+.018*sin(drift*.61),y+dist*sin(el)+.004*cos(drift*.95),z+dist*cos(el))
  rig.cam.lookAt(x,y,z)
  rig.distance=dist
  rig.aperture=.014
 }
 const toolParts=[]
 tool.traverse(m=>{if(m.isMesh)toolParts.push(m)})
 function restTool(frame){
   follow(tool,'opener',frame)
   const rest=1-ramp(frame,46,53)+ramp(frame,121,135)
   tool.position.x+=.071*rest
   tool.position.z+=.003*rest
   // Keep the U-channel clear of the tasting cup. Find the lowest vertex of
   // the channel, weld, and handle, including their local transforms.
   if(rest>.97){
    let floor=0
    for(const part of toolParts){
     const q=tool.quaternion.clone().multiply(part.quaternion)
     floor=Math.max(floor,bottom(part.geometry,q)-part.position.clone().applyQuaternion(tool.quaternion).y)
    }
    tool.position.y=floor+Math.max(0,tool.position.y-.0056)
   }
   toolShade.material.opacity=1-ramp(tool.position.y,0,.054)
 }
 // Six pieces, six fixed tray pockets. Reuse the same objects and
 // tabletop positions through the hold, turn, pour and seal.
 const screenX=.238,screenZ=-.105,lidX=.307,lidZ=.219
 const meshShadow=contact(screenX,screenZ,.086)
 const lidShadow=contact(lidX,lidZ,.083)
 const places=[
   [jar,jarShadow,J,Z,5.43,.326,.077,.117],
   [pitcher,jugShadow,.087,Z,5.98,.101,.065,.085],
   [sieve,meshShadow,screenX,screenZ,6.53,-.148,.033,-.112],
   [lid,lidShadow,lidX,lidZ,7.08,-.071,.016,.108],
   [cup,cupShadow,-.012,.191,7.63,-.313,.016,-.086],
   [tool,toolShade,.068,.207,8.18,-.393,.023,.052]
 ]
 function restMesh(){
   sieve.scale.set(.684,.72,.684)
   sieve.rotation.set(0,.33,0)
   sieve.position.set(screenX,.023*.72,screenZ)
 }
 rig.stageService=(t,rise=0,hover=0)=>{
   staging.position.y=standTop+rise
   for(const [item,shade,x,z,start,bay,base,depth] of places){
     const age=t-start
     const across=ramp(age,.39,1.02),height=ramp(age,0,.59),down=ramp(age,.95,1.25)
     if(item.parent!==staging)staging.add(item,shade)
     item.visible=t>=0
     shade.visible=down>0
     if(item===tool)restTool(44)
     else if(item===sieve)restMesh()
     else {
       item.position.set(x,0,z)
       item.rotation.set(0,item===pitcher?PI:item===lid?3*PI:0,0)
       if(item===pitcher)jugWater.visible=false
       if(item===cup)tasteWater.visible=false
       if(item===jar){water.visible=surface.visible=bubbles.visible=droplets.visible=false;for(const ring of rings)ring.visible=false}
     }
     const origin=rig.gear.gear.position,point=item.position
     const deck=origin.y+base-standTop
     point.x=blend(origin.x+bay,point.x,across)
     point.z=blend(origin.z+depth,point.z,across)+.035*sin(PI*across)
     const above=item===jar?.207:.286
     point.y=blend(deck,above,height)+(point.y-above)*down+hover
     if(item===jar||item===pitcher)item.rotateX((item===jar?-1:1)*PI/2*(1-ramp(age,.31,.65)))
     if(item===sieve)item.rotation.y=blend(-PI/2,.33,ramp(age,.33,.73))
     shade.material.opacity=down*(1-.95*ramp(hover,0,.124))
   }
 }
 const ending=buildEnding(rig,root,tools,jar,lid,J,Z)
 rig.serviceProps={jar,pitcher,cup,lid,sieve,nuts,tool,top:tabletop,landing:ending.landing}
 rig.bench=(t,idle=0)=>{
  if(tabletop.parent!==root){
   root.add(tabletop)
   tabletop.position.set(0,-.0185,0)
   tabletop.visible=true
   rig.openTable()
  }
  if(staging.children.length>0){
   root.add(...staging.children.slice())
   for(const [piece,shade] of places)piece.visible=shade.visible=true
   jar.position.set(J,0,Z)
   cup.position.set(-.012,0,.191)
   jarShadow.material.opacity=cupShadow.material.opacity=1
  }
  const {n,a,b,u,e,jarFill,inCup,inPitcher}=portionAt(t)
  jar.position.set(J,0,Z)
  jarShadow.material.opacity=1
  const drift=t+idle,desk=-.133
  let outlet
  const frame=filmFrame(a)
  restTool(frame)
  for(const [j,item] of nuts.entries()){
   const {g,cap,plug,capShade,plugShade,shadow}=item
   const member=rig.rideCargo?.find(v=>v.id===curbOrder[j])?.member??rig.tree.members[j]
   if(item.identity!==member.n){
     item.identity=member.n
     if(item.stem)item.stem.removeFromParent()
     item.stem=add(cap,member.stub.geometry,member.stub.material,0,.004,0)
     item.stem.visible=!flushCut(member.n)
     cap.children[0].material=member.calyx.material
     cap.children[0].rotation.y=member.calyx.rotation.y
     const body=g.children[0]
     if(!body.userData.unique){
       const original=body.material
       body.material=original.clone()
       body.material.onBeforeCompile=original.onBeforeCompile
       body.userData.unique=true
     }
     const tone=member.surface.material.uniforms.tone.value
     body.material.color.setRGB(.8+.72*tone.r,.81+.61*tone.g,.74+7.1*tone.b)
   }
   const q=j===n?t:0
   const f=filmFrame(q)
   const pick=q<8.91?ramp(q,0,.85):0
   // Start at the true resting pose, then pick up around the mass centre.
   // The opened shell lands with its new mass distribution after the pour.
   const returning=q>=8.91
   const openedAge=q-8.91
   restPose(g,j,returning?openedAge:2,rig.art.fruit,returning)
   if(pick>0){
     const p=g.position.clone(),rot=g.quaternion.clone()
     follow(g,'fruit',f)
     g.position.lerp(p,1-pick)
     g.quaternion.slerp(rot,1-pick)
     g.position.y+=.133*arc(pick)
     if(g.position.y<.042){
       const floor=bottom(rig.art.fruit,g.quaternion)
       if(pick===1&&f<142)g.position.y=floor
       else g.position.y=Math.max(floor,g.position.y)
     }
   }
   if(n===j)outlet=g.localToWorld(V(0,.133,0))
   const sole=V(0,.048,0).applyQuaternion(g.quaternion).add(g.position)
   shadow.position.set(sole.x+.004,.00042,sole.z+.002)
   g.visible=true
   shadow.visible=true
   shadow.material.opacity=1-ramp(g.position.y,.031,.136)
   const opened=f>=102
   g.userData.closed.visible=!opened
   g.userData.bore.visible=g.userData.split.visible=opened
   if(f<=54){
     cap.position.copy(g.localToWorld(V(0,.133,0)))
     cap.quaternion.copy(g.quaternion)
   }else{
     follow(cap,'cap',Math.min(59,f))
     cap.position.y+=.008*ramp(f,54,58)
     item.pop(cap,(f-59)/30)
   }
   capShade.position.set(cap.position.x,.0005,cap.position.z)
   capShade.material.opacity=1-ramp(cap.position.y,.018,.089)
   plug.visible=opened
   plugShade.visible=opened
   if(opened){
     follow(plug,'plug',Math.min(117,f))
     item.flick(plug,(f-117)/30)
     plugShade.position.set(plug.position.x+.008,.0004,plug.position.z-.016)
     plugShade.material.opacity=1-ramp(plug.position.y,.009,.056)
   }
  }
  const sip=tasteMotion(a-sipStart,n)
  cup.position.set(cupHome.x+sip.x,cupHome.y+sip.y,cupHome.z+sip.z)
  cup.rotation.set(0,sip.twist,sip.roll,'YXZ')
  cupShadow.material.opacity=1-ramp(sip.y,0,.046)
  water.visible=surface.visible=bubbles.visible=jarFill>0
  const h=heightFor(jarFill)-.0081
  const ripple=jarFill>.01?.006*inPitcher*sin(5.4*t)*sin(PI*jarFill):0
  water.rotation.z=0
  surface.rotation.y=ripple
  water.renderOrder=1
  const rim=fillTo(.0081+h);surface.scale.set(rim/.056,rim/.056,1);surface.position.y=.0081+h
  for(let j=0;j<62;j++){
   const p=((j*.489+drift*(.29+.12*cos(j)))%1)
   tmp.position.set(.029*sin(j*8)+.003*cos(drift*3+j),.0081+p*h,.022*cos(17*j))
   tmp.scale.setScalar((.45+.9*sin(j)**2)*sin(PI*p));tmp.updateMatrix();bubbles.setMatrixAt(j,tmp.matrix)
  }
  bubbles.instanceMatrix.needsUpdate=true
  const impact=ramp(u,2.03,2.29)-ramp(u,4.41,4.92)
  rings.forEach((wave,i)=>{
    const age=(u*2.65+i*.5)%1
    wave.visible=impact>0
    wave.position.y=.0087+h
    wave.scale.setScalar(.006+.036*age)
  })
  droplets.visible=impact>0
  if(droplets.visible){
    for(let i=0;i<12;i++){
      const v=.41+.28*sin(i*39)**2
      const age=((t+i*.317)%(v*.42))
      const y=Math.max(0,v*age-4.905*age*age)
      tmp.position.set(age*.11*sin(i*26),.0081+h+y,age*.11*cos(i*26))
      tmp.scale.set(1,1+v*1.6,1).multiplyScalar(y>0?impact:0)
      tmp.updateMatrix()
      droplets.setMatrixAt(i,tmp.matrix)
    }
    droplets.instanceMatrix.needsUpdate=true
  }
  const seat=ramp(u,.08,1.12)*(1-ramp(u,4.88,5.98))
  restMesh()
  const across=ramp(seat,.28,.81)
  sieve.visible=true
  sieve.position.x=blend(screenX,J,across)
  sieve.position.z=blend(screenZ,Z,across)
  sieve.position.y=blend(sieve.position.y,lip+.068,ramp(seat,0,.48))-.068*ramp(seat,.77,1)
  sieve.rotation.y=.33-.64*across
  meshShadow.material.opacity=1-ramp(seat,0,.27)
  const thread=.54*ramp(e,1.3,1.9)+.024*ramp(e,1.9,2)+.436*ramp(e,2,2.567)
  const carry=ramp(e,.37,.93)
  lid.position.set(blend(lidX,J,carry),(lip+.074)*ramp(e,0,.57)-(.074+bandDepth-.012)*ramp(e,.93,1.30)-.012*thread,blend(lidZ,Z,carry))
  lid.rotation.y=3*PI*(1-thread);lid.visible=true
  lidShadow.material.opacity=1-ramp(e,0,.26)
  jar.rotation.y=-.015*ramp(e,2.48,2.57)*(1-ramp(e,2.57,3))
  const left=u<0
  const {tilt,height,yaw,angle}=pitcherPose(b,u)
  pitcher.rotation.set(0,yaw,-angle,'YXZ')
  const tip=V(.061,.1445,0).applyQuaternion(pitcher.quaternion)
  const spout=left?V(.015,.157,.191):V(J-.038,lip+.12,Z)
  pitcher.position.set(.087,height,Z).lerp(spout.sub(tip),tilt)
  jugShadow.material.opacity=1-ramp(pitcher.position.y,0,.085)
  // Intersect the open metal pitcher with a horizontal water plane. As
  // the pitcher tilts, the high side meets the lip and the low side recedes.
  jugWater.scale.y=Math.max(.001,.11*inPitcher)
  jugWater.position.y=.005+jugWater.scale.y*.5
  jugWater.visible=inPitcher>.001
  const wall=jugWater.geometry.attributes.position
  const tiltSlope=-Math.tan(pitcher.rotation.z)
  const liquidLevel=Math.min(.134-.037*tiltSlope,jugWater.scale.y)
  for(let k=0;k<wall.count;k++){
    const x=wall.getX(k),z=wall.getZ(k)
    const height=Math.max(0,liquidLevel+x*tiltSlope+tilt*.0018*sin(11*t+z*48))
    wall.setY(k,waterTop[k]?height/jugWater.scale.y-.5:-.5)
  }
  wall.needsUpdate=true
  jugWater.geometry.computeVertexNormals()
  const sampleLevel=inCup>.001?sample.set(inCup,cup.rotation.z):.0033
  tasteWater.visible=inCup>.001
  if(b<0)pour(outlet,V(.087,jugWater.scale.y+.005,Z),4.85,7.34,a,.00368)
  else if(left)pour(pitcher.position.clone().add(tip),V(-.012,sampleLevel,.191),.86,2.09,b,.003)
  else pour(pitcher.position.clone().add(tip),V(J,lip+.002,Z),1.78,4.34,u,.0032)
  drain(V(J,lip-.016,Z),V(J,.0081+h,Z),1.90,4.42,u,.0027)
  // Interpolate the camera's subject, elevation and working distance
  // together. The lens arrives at the cup before the first drop.
  const prep=ramp(a,0,1.22)-ramp(a,3.72,4.87)
  // Pull high enough to see the whole move into the left-hand rest area.
  const place=ramp(a,8.05,8.97)-ramp(a,10.19,10.92)
  const wide=1-ramp(a,0,1.21)+ramp(a,7.51,8.98)
  const peek=ramp(frame,89,111)-ramp(frame,118,135)
  const opening=[blend(.044,desk,prep)-.205*place,
    blend(.176,.14,prep)+.032*peek-.102*place,
    .055+.043*prep-.089*place,1.13-.62*prep+.5*wide+.49*(1-ramp(a,0,1.21))-.31*place,.21+.35*prep-.16*peek+.63*place]
  const closeup=ramp(b,2.1,2.95)
  const sampleAim=[-.01-.002*closeup,.103-.046*closeup,.151+.04*closeup,.74-.26*closeup,.56-.44*closeup]
  const close=ramp(u,4.4,6.04)
  const glass=[J-.049*(1-close),.207-.044*close-.077*ramp(e,0,2),Z,1.25-.32*close-.154*ramp(e,0,2),.16+.028*cos(drift*.66)]
  const frameAim=opening.map((v,i)=>{
    const sample=blend(v,sampleAim[i],ramp(b,-.1,.57))
    const jar=blend(sample,glass[i],ramp(u,-.37,.64))
    return jar
  })
  aim(...frameAim,drift)
  if(e>=3-1e-6)ending(rig.ending||0,drift,jarShadow,lip)
  else ending.reset()
 }
}
