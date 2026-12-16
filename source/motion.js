import {oak,brushed,plank} from './finishes.js'
import {loadDynamics,bindDynamics} from './dynamics.js'
import {seatPetals,flowerMaterial} from './botany.js'
import {poleSaw} from './pruner.js'
import {cushion} from "./cushion.js"
import {makeBox,fetchPack,caseZ,caseHeight} from './packing.js'
import {bottom,standTop,caseTime,boxFloor,truckAxleHeight} from './physics.js'
import {makeLens} from './lens.js'
import {daylight,createBay,instances,random} from './scenery.js'
import {buildGrove} from './grove.js'
import {buildAvenue} from './avenue.js'
import {buildPlaces} from './places.js'
import {makeService} from './service.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const pi=Math.PI,V=(...p)=>new T.Vector3(...p),Q=()=>new T.Quaternion()
const ease=x=>x<=0?0:x>=1?1:x*x*x*(10+x*(-15+6*x))
const ramp=(t,a,b)=>ease((t-a)/(b-a))
const mat=(color,metalness=0,roughness=.6)=>new T.MeshStandardMaterial({color,metalness,roughness})
function group(parent,...p){let g=new T.Group;parent.add(g);if(p.length)g.position.set(...p);return g}
function add(g,geo,m,...p){const o=new T.Mesh(geo,m);g.add(o);if(p.length)o.position.set(...p);return o}
function box(g,w,h,d,r,m,...p){return add(g,new RoundedBoxGeometry(w,h,d,2,r),m,...p)}
function rod(g,p1,p2,r,m,r2=r){
 const a=V(...p1),b=V(...p2),o=add(g,new T.CylinderGeometry(r2,r,a.distanceTo(b),24),m)
 o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());return o
}
function tor(g,R,r,m,...p){return add(g,new T.TorusGeometry(R,r,10,64),m,...p)}
function texture(kind){
 const c=document.createElement('canvas');c.width=c.height=768
 const ctx=c.getContext('2d')
 let seed=137
 const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 ctx.fillStyle=kind==='wood'?'#925631':kind==='fruit'?'#759122':'#f6e1d4';ctx.fillRect(0,0,768,768)
 for(let i=0;i<30000;i++){
  let x=rand()*768,y=rand()*768
  ctx.fillStyle=rand()>.48?'#542b13':'#fffccb';ctx.globalAlpha=rand()*.22
  if(kind==='wood')ctx.fillRect(x,y,rand()*166,1)
  if(kind==='fruit')ctx.fillRect(x,y,rand()*47,1)
  if(kind==='skin')ctx.fillRect(x,y,2,2)
 }
 if(kind==='fruit')for(let i=0;i<1700;i++){
  let x=rand()*768,y=rand()*768,r=.3+2.4*rand()**5
  ctx.fillStyle='#42210c';ctx.globalAlpha=rand()*.85
  ctx.beginPath();ctx.ellipse(x,y,r*.86,r*1.05,rand()*2,0,pi*2);ctx.fill()
 }
 if(kind==='fruit'){
  for(let i=0;i<59;i++){
    const x=rand()*768,y=rand()*768
    ctx.strokeStyle=i%2?'#461d0b':'#5d3517'
    ctx.globalAlpha=.14+rand()*.51
    ctx.lineWidth=.48+rand()*1.63
    ctx.beginPath()
    ctx.moveTo(x,y)
    for(let k=1;k<16;k++)ctx.lineTo(x+k*rand()*.44,y+k*(1+rand()*.24))
    ctx.stroke()
  }
 }
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
function shadow(g,r,y){
 const c=document.createElement('canvas');c.width=c.height=128;let k=c.getContext('2d')
 let a=k.createRadialGradient(64,64,10,64,64,64)
 a.addColorStop(0,'#160e0af2');a.addColorStop(.43,'#26140390');a.addColorStop(1,'#150f0800');k.fillStyle=a;k.fillRect(0,0,128,128)
 const o=add(g,new T.PlaneGeometry(r*2,r*1.3),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),0,y,0)
 o.rotation.x=-pi/2;return o
}
export class Rig{
 static async load(canvas,game){
  const physics=loadDynamics()
  const loader=new GLTFLoader()
  const files=['film','pitcher','furador_de_coco','tasting_cup']
  const [pack,tracks,aerial,route,terrain,walnut,grain,...models]=await Promise.all([fetchPack(),
    fetch('assets/motion.json').then(response=>response.json()),
    ...['miami-aerial','route'].map(name=>new T.TextureLoader().loadAsync('assets/'+name+'.jpg')),
    Promise.all(['relief','dadeland','redland','nursery','orchard','field','groves','close','trunk','trunk-n','soil','meadow',...Array.from({length:5},(_,i)=>['skin'+i,'pore'+i]).flat()].map(async name=>{
      const tex=await new T.TextureLoader().loadAsync('assets/'+name+(name==='relief'?'.png':'.webp'))
      return [name,tex]
    })).then(Object.fromEntries),
    ...['table','pores'].map(n=>new T.TextureLoader().loadAsync('assets/'+n+'.webp')),
    ...files.map(file=>loader.loadAsync('assets/'+file+'.glb'))
  ])
  const art={}
  models[0].scene.traverse(o=>{if(o.isMesh)art[o.name]=o.geometry})
  art.originalCap=art.rosette;art.rosette=seatPetals(art.rosette);art.underside=seatPetals(art.underside)
  const props=Object.fromEntries(files.map((name,index)=>[name,models[index].scene]))
  const rig=new Rig(canvas,game,art,tracks,{...props,aerial,route,terrain,walnut,grain,pack})
  rig.dynamics=bindDynamics(await physics,rig)
  return rig
 }
 constructor(canvas,game,art,tracks,props){
 this.art=art
 this.tracks=tracks
 this.props=props
 this.zone=0
 this.focus=0
 this.game=game
 this.canvas=canvas
 this.r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'})
 const gl=this.r.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info')
 this.soft=!!(dbg&&/swiftshader|llvmpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)))
 this.r.toneMapping=T.ACESFilmicToneMapping
 this.r.toneMappingExposure=.925
 this.expose=makeLens(this.r)
 this.r.shadowMap.enabled=!this.soft
 this.r.shadowMap.type=T.PCFSoftShadowMap
 this.cam=new T.PerspectiveCamera(36,.56,.01,300)
 this.scene=new T.Scene()
 this.weather=daylight(this)
 const env=new T.PMREMGenerator(this.r)
 const studio=new RoomEnvironment()
 this.scene.environment=env.fromScene(studio,.028).texture
 studio.dispose()
 env.dispose()
 this.scene.environmentIntensity=.54
 const key=new T.DirectionalLight(0xffe6b6,3.35),rim=new T.DirectionalLight(0xffcd92,1.82)
 this.sun=key
 key.position.set(-3,4,-2)
 rim.position.set(3,1,-4)
 key.castShadow=true
 key.shadow.mapSize.set(1024,1024)
 key.shadow.bias=-.00036
 key.shadow.normalBias=.001
 this.scene.add(key,key.target,rim,new T.HemisphereLight(0xf3faff,0xd3b59d,.92))
 this.roots={}
 const steel=mat(0xc6c6bd,.97,.16),gold=mat(0xbd8442,.88,.28),metal=mat(0x79786d,.77,.42)
 let wood=mat(0xffffff,.02,.41);oak(wood,props.walnut,props.grain);brushed(steel)
 let skin=mat(0xffffff,.015,.37);skin.map=texture('fruit');skin.bumpMap=skin.map;skin.bumpScale=.00032
 // Husk colour varies along the vascular fibres, with rubbed ochre patches,
 // lenticels, a paler shoulder and a dark contact ring under the calyx.
 skin.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 huskPos;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nhuskPos=position;')
   shader.fragmentShader='varying vec3 huskPos;\n'+shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
    vec3 h=huskPos*100.;
    float theta=atan(h.x,h.z);
    float stripe=sin(319.*theta+.8*sin(17.*theta)+.49*h.y)+.6*sin(641.*theta+.71*h.y);
    stripe*=1.-smoothstep(.004,.019,fwidth(theta));
    float f=.47*stripe+sin(47.*theta+.32*h.y)+.76*sin(155.*theta+.51*h.y)+.36*cos(342.*theta+h.y*.73);
    float mottling=sin(h.x*1.71+sin(h.z*2.1))*cos(h.y*1.26-h.z)*sin(.81*h.y+h.x*1.337);
    float soot=smoothstep(.63,.98,mottling+.08*f);
    diffuseColor.rgb*=vec3(.82,.915,.71)*(.96+.058*f+.14*mottling);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.089,.041,.008),soot*.88);
    diffuseColor.rgb*=1.+vec3(.49,.105,.05)*smoothstep(8.,14.,h.y);
    float edge=h.y+.17*f+.2*mottling+.16*sin(11.*theta+.72*h.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.59,.16)*(.9+.08*f),smoothstep(11.6,13.3,edge));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.54,.34),smoothstep(12.96,13.74,edge));
   `)
 }
 const setup=(name,distance,height,aim)=>{let root=group(this.scene);root.visible=false;this.roots[name]={root,distance,height,aim};return root}
 setup('bay',1,1,0)
 setup('orchard',1,1,0)
 setup('drive',1,1,0)
 setup('arrival',1,1,0)
 createBay(this)
 const tool=this.pruner=poleSaw({rod,wood,steel})
 this.bracts=flowerMaterial()
 const coir=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.87})
 const flesh=new T.MeshStandardMaterial({roughness:.73,side:T.DoubleSide})
 flesh.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 cut;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncut=position;')
   shader.fragmentShader='varying vec3 cut;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    float a=atan(cut.z,cut.x), r=length(cut.xz)*1000.;
    float fibre=sin(43.*a+.22*r)+.65*sin(131.*a+.18*r)+.44*cos(351.*a+.09*r);
    float band=r+1.8*fibre+1.9*cos(9.*a)+1.2*sin(a*16.+r*.13);
    vec3 meat=mix(vec3(.56,.515,.364),vec3(.46,.57,.166),smoothstep(16.,31.,band));
    meat=mix(meat,vec3(.24,.34,.044),smoothstep(28.,42.,band));
    float scar=(1.-smoothstep(9.5,13.5,r+.77*fibre+.67*cos(11.*a)))*smoothstep(6.,10.,r)*(.5+.23*sin(7.*a));
    diffuseColor.rgb=mix(meat,vec3(.138,.052,.016),scar)*(.95+.066*fibre);
   `)
 }
 this.makeFruit=(parent,sealed=true)=>{
   const fruit=group(parent)
   const body=add(fruit,art.fruit,skin)
   body.castShadow=true
   body.receiveShadow=true
   const parts={}
   for(const piece of ['fibres','husk','closed','bore','split']){
     const detail=add(fruit,art[piece],["husk","fibres","closed"].includes(piece)?flesh:coir)
     detail.visible=!['bore','split'].includes(piece)
     if(sealed)detail.visible=false
    parts[piece]=detail
   }
   if(sealed){
     for(const piece of ['rosette','underside'])add(fruit,art[piece],piece==="rosette"?this.bracts:coir,0,.133,0)
   }
   fruit.userData=parts
   return fruit
 }
 const fruitGroup=new T.Group(),tray=new T.Group()
 const nuts=[0,1,2].map(()=>{
   const pivot=group(fruitGroup)
   this.makeFruit(pivot).position.y=-.066
   return pivot
 })
 const tyre=tor(tray,.101,.026,mat(0x332b21),0,-.28,.02);tyre.rotation.y=pi/2
 rod(tray,[-.09,-.28,.02],[.09,-.28,.02],.025,metal)
 for(let j=0;j<12;j++){
  const angle=j*pi/6
  rod(tyre,[0,0,0],[.09*Math.cos(angle),.09*Math.sin(angle),0],.0035,metal)
 }
 const trough=group(tray)
 box(trough,.325,.022,.36,.011,metal,0,-.075,0)
 for(let sign of [-1,1]){
  rod(tray,[sign*.068,-.279,.02],[sign*.107,-.085,-.101],.012,metal)
  box(trough,.013,.136,.48,.006,metal,.188*sign,-.008,0).rotation.z=-sign*.38
  box(trough,.378,.121,.011,.005,metal,0,-.011,.205*sign).rotation.x=sign*.44
  rod(trough,[sign*.216,.058,-.243],[sign*.216,.058,.243],.007,steel)
  rod(trough,[-.218,.058,sign*.24],[.218,.058,sign*.24],.007,steel)
  rod(tray,[sign*.072,-.28,.03],[sign*.208,.07,-.71],.017,wood)
  rod(tray,[sign*.073,-.277,.03],[sign*.13,-.078,.165],.012,metal)
 }
 const {cold,lid:coolerLid,ice}=makeBox(props.pack,{box,rod,metal,steel,mat,shadow})
 // Moisture belongs to the fruit shader. Detached beads on a generic
 // sphere made a bright halo around smaller and more oval husks.
 const chill=age=>{
   skin.roughness=.47-.112*ramp(age,.11,.92)
 }
 this.carrier={pack:props.pack,lid:coolerLid,ice,trough,pad:cushion(trough,{box,mat}),tray,tyre,cold,nuts,fruitGroup,chill}
 buildGrove(this,{rod,wood,mat,shadow,skin})
 const table=setup('unfold',3.5,.93,.42)
 buildAvenue(this,{box,metal,wood,rod,steel,shadow,mat})
 buildPlaces(this,{box,rod,tor,mat,steel})
 const folds=group(table)
 this.foldingTable=folds
 const tableShadow=shadow(table,.582,-.0281)
 tableShadow.scale.set(1.23,1.16,1)
 const feet=[]
 const {gear:caseTray,cover:lid}=this.gear
 const leaves=[],legs=[]
 for(let sign of [-1,1]){
   let leaf=group(folds)
   leaves.push(leaf)
   for(let i=0;i<8;i++)plank(box(leaf,.099,.037,.31,.003,wood,(i-3.5)*.102,0,.158*sign),i,sign)
   for(let x of [-.28,.28])rod(leaf,[x-.025,0,0],[x+.025,0,0],.013,gold)
   for(let z of [-.23,.23]){
    let g=group(folds,0,-.361,z+sign*.019)
    box(g,.048,.838,.036,.004,wood)
    rod(g,[0,0,-.027],[0,0,.027],.012,gold)
    legs.push([g,sign])
    feet.push(shadow(table,.078,-.028))
   }
 }
 // Solve against the actual bevel instead of the rectangular bounding box.
 const mid=(standTop-.037-.03)/2
 let low=.25,high=.79
 for(let i=0;i<30;i++){
   const a=(low+high)*.5
   if(bottom(legs[0][0].children[0].geometry,Q().setFromAxisAngle(V(0,0,1),a))>mid+.03)low=a
   else high=a
 }
 const angle=(low+high)/2
 this.openTable=()=>{
   leaves[1].rotation.x=0
   leaves[1].position.y=0
   legs.forEach(([g,sign])=>{
     g.rotation.z=sign*angle
     g.position.y=mid-.743
     g.position.z=Math.sign(g.position.z)*.22+sign*.019
   })
 }
 this.unfold=clock=>{
   const t=clock-caseTime
   if(folds.parent!==table)table.add(folds)
   const open=ramp(t,1.36,2.36),lower=ramp(t,2.34,3.01),carry=ramp(t,.42,1.53)
   const lift=this.turn.lift,rise=.126*lift,hover=.161*lift
   this.aperture=.00135
   this.setTable(t,rise,hover)
   // Same case throughout the ride, extraction, and unfolding.
   table.add(caseTray)
   const mount=V(0,boxFloor,caseZ).applyQuaternion(this.truck.quaternion).add(this.truck.position)
   const out=ramp(clock,.42,1.42),away=ramp(t,1.34,2.24)
   const clearance=1.231
   caseTray.position.set(mount.x*(1-out)-1.17*away,
      mount.y+(clearance-mount.y)*ramp(clock,0,.52)-(clearance+.028)*ramp(clock,1.33,caseTime),
      mount.z*(1-out)+.075*Math.sin(pi*out))
   caseTray.rotation.y=-pi/2*(1-ramp(clock,.62,1.53))
   lid.rotation.x=-1.79*ramp(t,0,.63)
   folds.position.y=.234+.809*carry-.30*lower+rise
   folds.position.z=.154*(1-open)
   folds.visible=t>=0
   this.stageService(t,rise,hover)
   this.placeScene(true)
   leaves[1].rotation.x=-pi*(1-open)
   leaves[1].position.y=.038*(1-open)
   tableShadow.material.opacity=(.54+.38*lower)*(1-.7*lift)
   const half=.419,edge=.024
   legs.forEach(([g,sign],i)=>{
    const extend=ramp(t,1.57,2.45)
    g.rotation.z=sign*(pi/2+(angle-pi/2)*extend)
    g.position.y=-.051+(mid-.743+.051)*extend
    g.position.z=Math.sign(g.position.z)*(.048+.172*extend)+sign*.019
    feet[i].position.set(sign*(half*Math.sin(angle)-edge*Math.cos(angle)),-.028,g.position.z)
    feet[i].material.opacity=lower*(1-lift)
   })
 }
 makeService(this,{group,add,mat,box,rod,tor,shadow,wood,steel,skin,setup,coir})
 for(const root of [tray,cold,folds,caseTray,tool,this.roots.bench.root]){
   root.traverse(o=>{
     if(!o.isMesh||o.material?.transparent)return
     o.castShadow=true
     o.receiveShadow=true
   })
 }
 this.now=performance.now()
 this.resize()
 }
 resize(){
   const w=this.canvas.clientWidth,h=this.canvas.clientHeight
   if(!w||!h)return
   const limit=this.soft?146000:2250000
   this.r.setPixelRatio(Math.min(2.5,devicePixelRatio,Math.sqrt(limit/(w*h))))
   this.r.setSize(w,h,false)
   this.cam.aspect=w/h
   this.cam.updateProjectionMatrix()
 }
 prepare(name){
   const city=name==='bay',farm=name==='orchard',drive=name==='drive'
   const tabletop=name==='bench'
   this.roots.arrival.root.position.set(0,0,0)
   if(name==='orchard')this.unloadTruck()
   // A direct handoff link primes the farm load inside park(), before the first shot.
   this.scene.fog??=new T.FogExp2(0xffe8c5,.018)
   this.mode=name
   for(const [key,value] of Object.entries(this.roots))value.root.visible=key===name

   if(!city&&!farm&&!drive){
     this.dressCurb()
     const curb=this.roots.arrival.root
     curb.visible=true
     curb.position.y=tabletop?-standTop:0
     if(name!=='arrival')this.park()
   }
   if(name==='bench')this.turn.reset(this.destination||0)
   this.placeScene(name==='bench')
   this.cam.fov=36
   this.cam.near=city?.007:farm?.025:drive||name==="arrival"?.125:tabletop?.013:.045
   this.cam.far=city?308:farm?295:drive?115:49
   this.cam.updateProjectionMatrix()
   this.scene.fog=new T.FogExp2(0xffe8c5,city?.008:farm?.018:drive?.0071:.027)
   const radius=city?16:farm?2.5:tabletop?.57:2.2
   const key=this.sun
   Object.assign(key.shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:.1,far:radius*6+10})
   key.shadow.camera.updateProjectionMatrix()
   key.shadow.normalBias=radius*.00135
   key.position.set(-radius*1.3,radius*2.1,-radius*.92)
   key.intensity=city?3:3.28
   if(tabletop)key.position.set(-1.04,1.35,.46)
   this.weather.sky.scale.setScalar(this.cam.far*.79)
 }
 show(name,t,idle=0){
   this.time=t
   const now=performance.now()
   const delta=this.frameClock==null?(now-this.now)*.001:1/30
   this.weather.clock.value=this.frameClock??(this.weather.clock.value+Math.min(.15,delta))
   this.now=now
   const {height,distance,aim}=this.roots[name]
   this.cam.position.set(0,height,distance*Math.max(1,.56/this.cam.aspect))
   this.cam.lookAt(0,aim,0)
   this.distance=distance
   this.aperture=name==='bay'?0:.0025
   this[name](t,idle)
   this.dynamics.step(name,t,delta)
   if(name==='orchard'){
     const z=this.carrier.tray.parent.position.z
     this.sun.target.position.set(0,.64,z)
     this.sun.position.set(-3.25,5.25,z-2.3)
   }else if(name==='drive'||name==='arrival'||name==='unfold'){
     const p=this.truck.position
     this.sun.target.position.set(p.x,p.y,p.z)
     this.sun.position.copy(p).add(new T.Vector3(-3.25,4.61,-2.3))
     if(name==='unfold'){
       const open=ramp(t,1,4)
       this.sun.target.position.multiplyScalar(1-open)
       this.sun.position.lerp(new T.Vector3(-2.86,4.62,-2.024),open)
     }
   }else this.sun.target.position.set(0,0,0)
   this.weather.sky.position.copy(this.cam.position)
   if(this.expose)this.expose(this)
   else this.r.render(this.scene,this.cam)
 }
}
