import * as T from 'three'
import {group,mesh,random,ramp,PI,sin,cos} from './scenery.js'
import {boxFloor} from './physics.js'

// Tightest bed envelope is 1.061 by 1.39 m. One bay per group of 9,
// filled from the bulkhead back. The final bay is nearest the tailgate.
export const caseZ=-.012,caseHeight=.325,caseDepth=.387,binZ=.458
export function bays(lot){
 const count=Math.ceil((lot?.total||3)/9)
 return count===1?[[0,binZ]]:[[.259,-.018],[-.259,-.018],[.259,binZ],[-.259,binZ]].slice(4-count)
}
export const wave=2.4
export const slotOrder=[0,2,1,8,7,6,3,4,5]
export const packIndex=(id,count)=>count===6&&id>=3?id:slotOrder.indexOf(id)
export const waveOf=(id,count)=>Math.floor(packIndex(id,count)/3)
export const sealAt=lot=>wave*(1+(lot?.extra||0)/3)
export async function fetchPack(){
 const response=await fetch('assets/pack.bin')
 if(!response.ok)throw Error('Packing tracks unavailable')
 const raw=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 return tracks(new Int16Array(raw))
}
export function tracks(data){
 const [fps,span,n,unload,length]=data,radii=data.subarray(5,5+length)
 const frames=[]
 // Remove the contact solver's residual compression at the inner steel
 // walls and floor before interpolation, including densely buried chips.
 let off=length+5
 for(let i=0;i<n+unload*3;i++){
   const count=data[off++],chips=data[off++],xyz=off+count*7
   for(let j=0;j<chips;j++){
     const radius=Math.ceil(radii[j]*.00432)
     const k=xyz+j*3
     data[k]=Math.max(-956+radius,Math.min(956-radius,data[k]))
     data[k+1]=Math.max(-472+radius,data[k+1])
     data[k+2]=Math.max(-868+radius,Math.min(868-radius,data[k+2]))
   }
   frames.push({count,chips,fruit:off,xyz})
   off=xyz+chips*3
 }
 if(off!==data.length||span!==fps*wave)throw Error('Invalid packing track')
 const sample=(t,count,out=-1)=>{
   const start=out<0?0:n+(count/3-1)*unload
   const last=out<0?span*count/3-1:unload-1
   const f=Math.max(0,Math.min(last,(out<0?t:out)*fps))
   const a=frames[start+Math.floor(f)],b=frames[start+Math.ceil(f)]
   return {a,b,u:f%1}
 }
 const q=new T.Quaternion()
 function fruit(node,index,{a,b,u}){
   const i=a.fruit+index*7,j=b.fruit+index*7
   const v=k=>(data[i+k]+u*(data[j+k]-data[i+k]))/30000
   node.position.set(v(0),v(1),v(2))
   const quat=(q,i)=>q.set(data[i+3],data[i+4],data[i+5],data[i+6]).normalize()
   quat(node.quaternion,i).slerp(quat(q,j),u)
 }
 return {sample,fruit,radii,data}
}
function frost(parent,pack){
 // Small worn, faceted pellets share a draw call. Translation and birth
 // order come from the granular simulation, with independent facets.
 const random01=random(3872)
 const ice=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),
   new T.MeshStandardMaterial({roughness:.335,metalness:.045,flatShading:false,envMapIntensity:1.02}),pack.radii.length)
 ice.userData.stock='ice'
 ice.frustumCulled=false
 ice.receiveShadow=true
 // Cool contact tint through the bed fades near the exposed surface.
 ice.material.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <color_vertex>',`
     #include <color_vertex>
     vColor.xyz*=mix(vec3(.41,.6,.70),vec3(1.),smoothstep(-.118,.035,instanceMatrix[3].y));
   `)
 }
 ice.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const obj=new T.Object3D()
 for(let j=0;j<pack.radii.length;j++){
   obj.scale.setScalar(pack.radii[j]*.00000108)
   obj.rotation.set(random01()*6,random01()*6,random01()*6)
   obj.updateMatrix();ice.setMatrixAt(j,obj.matrix)
   ice.setColorAt(j,new T.Color([0x98b7bd,0x8baeb6,0xbbd2d3,0xd7e5e4,0xb1cfd2][Math.floor(random01()*5)]))
 }
 ice.count=0
 parent.add(ice)
 let prev=null
 return pose=>{
   if(!pose){ice.count=0;prev=null;return}
   const {a,b,u}=pose
   if(prev===a&&!u)return
   prev=u?null:a
   const {data}=pack,arr=ice.instanceMatrix.array
   ice.count=a.chips
   for(let j=0;j<ice.count;j++){
     const i=a.xyz+j*3,k=b.xyz+j*3
     for(let n=0;n<3;n++)arr[j*16+12+n]=(data[i+n]+(data[k+n]-data[i+n])*u)*.00025
   }
   ice.instanceMatrix.needsUpdate=true
 }
}
function mark(parent,text,w,z){
 const c=document.createElement('canvas');c.width=1024;c.height=192
 const g=c.getContext('2d')
 g.fillStyle='#15352c';g.fillRect(0,0,1024,192)
 g.strokeStyle='#d1b687';g.lineWidth=5;g.strokeRect(12,12,1000,168)
 g.fillStyle='#fff0d5';g.textAlign='center';g.textBaseline='middle'
 g.font=text==='Source Coco'?'italic 140px Georgia,serif':'bold 71px Arial,sans-serif'
 g.fillText(text,512,103)
 const map=new T.CanvasTexture(c)
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 mesh(parent,new T.PlaneGeometry(w,w*192/1024),new T.MeshStandardMaterial({map,roughness:.46,metalness:.32}),0,.0235,z).rotation.x=-PI/2
}
import {satin as satinFinish} from './finishes.js'
export function makeBox(pack,{box,rod,metal,steel,mat,shadow}){
 const cold=new T.Group(),lid=group(cold)
 const satin=mat(0xc3cdcc,.79,.285), gunmetal=mat(0x435354,.86,.34)
 satinFinish(satin);satinFinish(gunmetal)
 box(cold,.502,.016,.458,.005,metal,0,boxFloor+.008,0)
 box(cold,.478,.002,.434,.0008,satin,0,-.119,0)
 const contacts=Array.from({length:9},()=>shadow(cold,.083,-.1176))
 const draw=frost(cold,pack)
 const temp=new T.Object3D()
 const ice=pose=>{
   draw(pose)
   for(let i=0;i<contacts.length;i++){
     const o=contacts[i]
     o.visible=!!pose&&i<pose.a.count
     if(o.visible){
       pack.fruit(temp,i,pose)
       o.position.x=temp.position.x;o.position.z=temp.position.z
       o.material.opacity=.84*(1-ramp(temp.position.y,-.049,.123))
     }
   }
 }

 for(const s of [-1,1]){
   satinFinish(satin);satinFinish(gunmetal)
 box(cold,.502,.317,.012,.004,satin,0,.0355,s*.223)
   box(cold,.012,.317,.434,.004,satin,s*.245,.0355,0)
   rod(cold,[-.245,.19,s*.223],[.245,.19,s*.223],.0055,steel)
   rod(cold,[s*.245,.19,-.221],[s*.245,.19,.221],.0055,steel)
   box(cold,.492,.019,.006,.002,gunmetal,0,-.102,s*.231)
   box(cold,.008,.014,.422,.002,gunmetal,s*.253,-.102,0)
   // Captive steel feet dock in pairs of recessed tracks on the bed.
   for(const z of [-.156,.156]){
     box(cold,.046,.026,.058,.003,gunmetal,s*.232,-.123,z)
     box(cold,.012,.037,.036,.002,steel,s*.25,-.105,z)
     rod(cold,[s*.244,-.103,z],[s*.258,-.103,z],.007,metal)
   }
   for(const x of [-.162,.162]){
     box(cold,.036,.067,.006,.002,metal,x,.16,.232*s)
     box(cold,.022,.043,.005,.002,steel,x,.155,.237*s)
     rod(cold,[x-.017,.171,s*.239],[x+.017,.171,s*.239],.004,gunmetal)
     box(lid,.027,.023,.005,.002,steel,x,-.009,.234*s)
   }
   for(let j=-2;j<=2;j++)box(cold,.007,.176,.005,.002,steel,j*.055,.009,s*.231)
   for(const side of [-1,1])box(cold,.019,.304,.018,.005,metal,side*.241,.032,s*.222)
 }
 box(lid,.506,.021,.462,.008,satin,0,.0105,0)
 box(lid,.487,.002,.442,.001,metal,0,.022,0)
 mark(lid,'Source Coco',.241,.007)
 for(const s of [-1,1]){
   for(let j=0;j<3;j++)box(lid,.408,.006,.014,.003,satin,0,.024,s*(.132+j*.027))
   box(lid,.042,.004,.149,.002,gunmetal,s*.19,.024,0)
   for(const z of [-.054,.054])rod(lid,[s*.19,.025,z],[s*.19,.044,z],.006,steel)
   rod(lid,[s*.19,.044,-.054],[s*.19,.044,.054],.007,steel)
 }
 lid.position.y=.196
 return {cold,lid,ice}
}
export function installCargo(rig,tools){
 const {box,metal,steel,rod,mat}=tools
 const {cold,lid,ice}=rig.carrier
 const truck=rig.truck,tail=group(truck)
 tail.add(cold)
 const rack=[],ties=group(truck)
 const chute=group(tail)
 chute.visible=false
 const trough=group(chute)
 trough.rotation.x=.705
 box(trough,.164,.006,.365,.003,steel,0,-.003,-.182)
 for(const side of [-1,1]){
   box(trough,.005,.072,.37,.002,metal,side*.081,.034,-.182)
   rod(trough,[side*.081,.068,.001],[side*.081,.068,-.367],.004,steel)
 }
 box(trough,.16,.073,.005,.002,metal,0,.035,-.365)
 rod(trough,[0,.027,-.365],[0,.027,-.704],.015,steel)
 const head=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),mat(0xc0e1eb,.19,.21),420)
 trough.add(head)
 const piece=new T.Object3D(),rng=random(114)
 for(let i=0;i<420;i++){
   const level=Math.floor(i/136)
   piece.position.set((i%8-3.5)*.018+.005*(rng()-.5),.01+level*.017+.008*rng(),
     -.009-Math.floor((i%136)/8)*.019+.006*(rng()-.5))
   head.setColorAt(i,new T.Color().setScalar(.58+.42*rng()))
   piece.rotation.set(rng()*6,rng()*6,rng()*6)
   piece.scale.setScalar(.009+rng()*.002)
   piece.updateMatrix();head.setMatrixAt(i,piece.matrix)
 }
 rig.scoop=(elapsed,done)=>{
   const row=Math.floor(elapsed/wave),age=elapsed-row*wave
   chute.visible=elapsed>=0&&elapsed<done&&age>.07&&age<1.78
   if(!chute.visible)return
   const enter=ramp(age,.07,.51),exit=ramp(age,1.27,1.78)
   chute.position.set(-.15+.3*Math.min(1,Math.max(0,(age-.5)/.767)),.333+.69*(1-enter+exit),
       (row-1)*.114-.034-.53*(1-enter+exit))
   trough.rotation.x=.68*enter+.091*ramp(age,.52,1.26)-.68*exit
   head.count=Math.floor(410*(1-ramp(age,.57,1.29)))
   head.position.z=(age*1.13%.019)
   head.rotation.z=.024*sin(age*34)
 }

 const steelGreen=mat(0x344943,.68,.4)
 for(const s of [-1,1]){
   box(ties,.032,.022,.423,.004,steelGreen,s*.478,-.125,caseZ)
   box(ties,.024,.048,.088,.005,steel,s*.479,-.094,caseZ)
 }
 // A dedicated latched equipment chest directly beside the cooler. The folded
 // table fits the upper tray, over a separate utensil compartment.
 const gear=group(truck,0,boxFloor,caseZ),cover=group(gear,0,caseHeight,-caseDepth/2)
 box(gear,.918,.016,caseDepth,.005,metal,0,.008,0)
 const toolBed=group(gear)
 for(const s of [-1,1]){
   box(gear,.918,caseHeight,.013,.004,metal,0,caseHeight/2,s*(caseDepth/2-.0065))
   box(gear,.017,caseHeight,caseDepth-.026,.004,metal,.45*s,caseHeight/2,0)
   box(gear,.91,.012,.006,.002,steel,0,caseHeight-.008,s*.195)
   for(const x of [-.317,.317]){
     box(gear,.04,.063,.008,.002,steel,x,.293,s*.197)
     box(gear,.023,.037,.006,.002,steelGreen,x,.291,s*.203)
   }
   rod(gear,[s*.451,.162,-.063],[s*.451,.162,.063],.008,steel)
   for(let i=0;i<3;i++)box(cover,.77,.007,.012,.003,steel,0,.025,caseDepth/2+s*(.107+i*.024))
   box(toolBed,.008,.121,.343,.003,steel,s*.217,.077,0)
   box(gear,.019,.012,.347,.002,steel,s*.423,.144,0)
 }
 box(cover,.916,.022,caseDepth,.006,satinCase(),0,.011,caseDepth/2)
 function satinCase(){return mat(0xa1afaa,.76,.27)}
 mark(cover,'TABLE   /   TOOLS',.315,caseDepth/2)
 // Captive steel corner stops and recessed transverse deck channels.
 let layout=''
 rig.configureCargo=lot=>{
   chute.visible=false
   const slots=bays(lot),index=(lot?.start||0)/9
   const [x,z]=slots[index]
   tail.position.set(x,0,z)
   if(layout!==slots.length){
     layout=slots.length
     while(rack.length<slots.length-1){
       const parked=group(truck)
       // Only the shell of a previously packed, opaque sealed cooler is visible.
       for(const node of cold.children)if(!node.isInstancedMesh&&!node.material?.transparent){
         const copy=node.clone(true)
         if(node===lid){copy.position.set(0,.196,0);copy.rotation.set(0,0,0)}
         parked.add(copy)
       }
       rack.push(parked)
     }
   }
   rack.forEach((g,i)=>{
     g.visible=i<index
     if(g.visible)g.position.set(slots[i][0],0,slots[i][1])
   })
   if(gear.parent!==truck)truck.add(gear)
   gear.position.set(0,boxFloor,caseZ);gear.rotation.set(0,0,0);cover.rotation.x=0
 }
 rig.packLid=(amount,stowed=false)=>{
   // A linear clock, one minimum-jerk ramp per gesture. Never ease the
   // whole shot twice, which compresses the entire traverse into a blink.
   const carry=ramp(amount,.28,.73),up=ramp(amount,0,.32),down=ramp(amount,.68,.965)
   // The cover rides on the forward deck, then goes edge-on into the
   // side slot at the curb, clear of the open utensil chest.
   const base=stowed?boxFloor+.253:boxFloor+.002
   const h=base+(.479-base)*up-(.479-.196)*down
   const tap=.0016*sin(PI*ramp(amount,.965,1))
   const dock=1-carry
   lid.position.set(((stowed?-.362:0)-tail.position.x)*dock,h+tap,stowed?0:(-.457-tail.position.z)*dock)
   lid.rotation.set(.035*sin(PI*carry),.023*sin(PI*carry),stowed?-PI/2*(1-ramp(amount,.29,.58)):-.035*sin(PI*carry))
 }
 rig.packIce=ice
 rig.gear={gear,cover,toolBed}
 return tail
}
