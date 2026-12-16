import {axes,motion,bendShape} from './stroke.js'
import * as T from 'three'
import {group,mesh,material,PI,V,sin,ramp} from './scenery.js'

// Curved, fixed pull saw. The origin is a central tooth and local X is the
// tangent at that tooth. The pole and ferrule swing with the saw, not the tree.
export function poleSaw({rod,steel,wood}){
 const head=new T.Group()
 const plateSteel=material(0x778281,.47,.84)
 const socket=material(0x919a99,.32,.92)
 const edge=material(0xc9d2cf,.28,.93)
 const profile=new T.Shape()
 profile.moveTo(-.14,-.013)
 profile.bezierCurveTo(-.153,.013,-.012,.04,.115,.028)
 profile.lineTo(.153,.019);profile.lineTo(.154,-.031)
 profile.lineTo(.128,-.026);profile.lineTo(.118,-.01)
 const tooth=(x)=>.004-.011*(x/.13)**2
 for(let i=0;i<46;i++){
  const x=.118-i*.0054
  profile.lineTo(x,tooth(x))
  profile.lineTo(x-.0046,tooth(x)-.004)
 }
 profile.lineTo(-.137,-.021);profile.closePath()
 const plate=mesh(head,new T.ExtrudeGeometry(profile,{depth:.0015,bevelEnabled:false}),plateSteel)
 plate.position.z=-.00075
 const teeth=[]
 for(let i=0;i<46;i++){
  const x=.118-i*.0054
  teeth.push(x,tooth(x),.00079,x-.0046,tooth(x)-.004,.00079,x+.001,tooth(x)+.001,.00079)
 }
 const face=new T.BufferGeometry()
 face.setAttribute('position',new T.Float32BufferAttribute(teeth,3))
 face.computeVertexNormals()
 edge.side=T.DoubleSide
 const teethMesh=mesh(head,face,edge)
 const axis=V(.80,-.6,0), heel=V(.138,.002,0)
 const handle=group(head)
 const segment=(l,h,r,m,r2=r)=>rod(handle,heel.clone().addScaledVector(axis,l).toArray(),heel.clone().addScaledVector(axis,h).toArray(),r,m,r2)
 // Single ash pole. The first few centimetres are constrained by the
 // ferrule. Longitudinal subdivisions let the wood take a gentler bow.
 const pole=mesh(handle,new T.CylinderGeometry(.017,.0146,1.847,20,24),wood)
 pole.position.copy(heel).addScaledVector(axis,.9765)
 pole.quaternion.setFromUnitVectors(V(0,1,0),axis)
 const ring=pole.geometry.attributes.position
 const restZ=Float32Array.from({length:ring.count},(_,i)=>ring.getZ(i))
 const bow=Float32Array.from({length:ring.count},(_,i)=>{
   const u=Math.max(0,(ring.getY(i)+.907)/1.83)
   return 16*u*u*(1-u)*(1-u)
 })
 ring.setUsage(T.DynamicDrawUsage)
 segment(-.011,.056,.020,socket,.016)
 segment(.048,.068,.017,steel,.016)
 segment(.003,.009,.0205,steel)

 for(const [x,y] of [[.129,.011],[.147,-.003]])rod(head,[x,y,-.017],[x,y,.017],.0044,steel)
 // Bend the actual triangulated surface and both edges, including shadows.
 const strips=[plate,teethMesh].map(({geometry:g})=>{
   const a=g.attributes.position
   const rest=a.array.slice(),weight=Float32Array.from({length:a.count},(_,i)=>bendShape(a.getX(i)))
   a.setUsage(T.DynamicDrawUsage)
   g.computeBoundingSphere()
   g.boundingSphere.radius+=.014
   return {g,a,rest,weight}
 })
 let last=NaN
 head.userData.flex=value=>{
   if(value===last)return
   last=value
   for(let i=0;i<ring.count;i++)ring.setZ(i,restZ[i]-.52*value*bow[i])
   ring.needsUpdate=true
   pole.geometry.computeVertexNormals()
   for(const {g,a,rest,weight} of strips){
     for(let i=0;i<a.count;i++)a.setZ(i,rest[3*i+2]+weight[i]*value)
     a.needsUpdate=true
     g.computeVertexNormals()
   }
 }
 return head
}

function place(member,t){
 const basis=axes[member.n],f=motion(t)
 const p=member.socket.clone().addScaledVector(basis.X,f.x).addScaledVector(basis.Y,f.y).addScaledVector(basis.Z,f.z)
 return {p,q:basis.rotation,bend:f.bend}
}
// Retract through the same open channel. Keep the tool in the scene during
// the traverse so it never blinks out between stems or follows a falling nut.
export function sawStroke(tool,members,events,t){
 const i=events.findIndex(e=>t-e.time<.427)
 const last=i<0, index=last?events.length-1:i
 const e=events[index],dt=t-e.time
 const m=members[e.fruit]
 const now=place(m,dt)
 tool.visible=true
 tool.position.copy(now.p)
 tool.quaternion.copy(now.q)
 if(index===0&&dt<-.849){
   tool.position.z+=.48*(1-ramp(dt,-1.18,-.849))
 }else if(index>0&&dt<-.849){
   const prev=events[index-1]
   const u=ramp(t,prev.time+.427,e.time-.849)
   const start=place(members[prev.fruit],.427)
   tool.position.lerpVectors(start.p,now.p,u)
   tool.position.z+=.07*sin(PI*u)
   tool.quaternion.slerpQuaternions(start.q,now.q,u)
 }else if(last){
   tool.position.z+=.48*ramp(dt,.427,.77)
 }
 tool.userData.flex(now.bend)
}
