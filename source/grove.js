import {terrainMesh} from './ground.js'
import {acreage} from './acreage.js'
import {wheelPose} from './barrow.js'
import {farmStart,laneZ} from './drive-path.js'
import {loadingAt,intoCooler,frameLoad,releaseAt} from './transfer.js'
import {sealAt,waveOf,wave} from "./packing.js"
import {axis,focus,makeCrown,pose,schedule} from './crown.js'
import {sawStroke} from './pruner.js'
import {lidSeconds,walkingDistance,walkDuration,lotsFor,cutTimes,lastCut,travelDelay,packedAt,gravity,bottom,padTop,padLoad,softLanding,traySlots,harvestAt,truckAxleHeight} from './physics.js'
import * as T from 'three'
import {group,batch,material,mesh,random,instances,V,sin,cos,PI,mix,ramp} from './scenery.js'

// A feather palm grows in spirals. The oldest, lowest leaves arch downward.
// Each pair of pinnae folds along a vein and tapers into a narrow hanging tip.
function crown(detail,seed){
  const rand=random(seed),xyz=[],rgb=[],uv=[]
  function tri(a,b,c,col,A=[0,0],B=A,C=A){
    if(detail)uv.push(...A,...B,...C)
    xyz.push(...a,...b,...c)
    rgb.push(...col,...col,...col)
  }
  const count=detail?25:20
  for(let f=0;f<count;f++){
    const age=f/(count-1),az=f*2.39996+.16*rand()+.96+(detail&&f===0?-.52:0)+(detail&&f===8?.43:0)
    const length=(2.64-1.48*age**4)*(.94+.18*rand())
    const lift=.51+age*1.31+.18*rand()
    const bow=1.037-age*.43+rand()*.15
    const crook=.075*(rand()-.5)
    function point(t,w=0,sag=0){
      const x=t*length*(1-.26*t*t*(1-age))
      const y=length*t*(lift-bow*t**1.52)-sag
      const z=w+crook*length*t*t
      return [x*cos(az)-z*sin(az),y,x*sin(az)+z*cos(az)]
    }
    const n=detail?65:26
    const c=new T.Color([0x728735,0x9a9b44,0x597832,0x608432,0x849533,0x506e23][f%6])
    if(f<2)c.set(f===0?0x8f6834:0x967c35)
    const mid=new T.Color(f<=2?0xb68746:0xa7ad54)
    for(let k=0;k<n;k++){
      const t=k/n,u=(k+1)/n
      const a=point(t,.047*(1-t)**2+.002),b=point(t,-.047*(1-t)**2-.002)
      const e=point(u,.047*(1-u)**2+.002),g=point(u,-.047*(1-u)**2-.002)
      const rib=mid.clone().multiplyScalar(.53+t*.4).toArray()
      tri(a,b,e,rib);tri(b,g,e,rib)
      if(detail){
        const m=point(t,0,.031*(1-t)),h=point(u,0,.031*(1-u))
        tri(a,m,e,rib);tri(m,h,e,rib);tri(m,b,h,rib);tri(h,b,g,rib)
      }
      if(t<.126+.016*(f%3))continue
      for(const side of [-1,1]){
        if(rand()<.03)continue
        const w=side*(.024+.49*sin(PI*t)**.64)*(.81+.26*rand())
        const end=t+(.024+.084*rand()+.063*t)*(.93-.64*t*t)
        const sag=(.37+.63*rand()+.28*(1-age))*Math.abs(w)
        const width=(.57+.4*rand())/n
        const col=c.clone().multiplyScalar((.54+.42*t)*(.76+.44*rand()))
        const tip=point(end,w,sag)
        const l=point(t),r=point(t+width)
        if(!detail){
          const ridge=point(mix(t,end,.62),w*.64,sag*.22)
          tri(l,r,ridge,col.toArray());tri(l,ridge,tip,col.multiplyScalar(.8).toArray())
          continue
        }
        let L=l,R=r,M=point(t+width*.49,0,-.005)
        let prev=0
        const curl=rand()*.12
        for(const h of [.37,.72,1]){
          const at=mix(t,end,h)+h*(1-h)*curl
          const mid=sag*h*h-.044*sin(h*PI)
          const dx=width*(1-h*h)
          const l2=point(at,w*h,mid),r2=point(at+dx,w*h,mid)
          const m2=point(at+dx*.46,w*h,mid-.006*(1-h))
          const light=col.clone().multiplyScalar(.63+.58*h).toArray()
          const dark=light.map(x=>x*.61)
          tri(L,M,l2,light,[0,prev],[.5,prev],[0,h]);tri(M,m2,l2,light,[.5,prev],[.5,h],[0,h])
          tri(M,R,m2,dark,[.5,prev],[1,prev],[.5,h]);tri(R,r2,m2,dark,[1,prev],[1,h],[.5,h])
          prev=h
          L=l2;R=r2;M=m2
        }
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  if(detail)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.computeVertexNormals()
  return geo
}
const leaves=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
leaves.userData.stock='foliage'
const canopy=crown(!!globalThis.trace,45)
export function palmRow(root,layout){
  const stems=batch(root)
  const tops=[]
  for(const [x,y,z,h,scale,angle] of layout){
    const bend=h*.065*sin(angle)
    stems.cylinder(0x725130,x+bend/2,y+h/2,z,h*.024,h,h*.024,0,0,-bend/h)
    stems.cylinder(0x716521,x+bend,y+h-.11*scale,z,.137*scale,.41*scale,.137*scale)
    tops.push([0xffffff,x+bend,y+h,z,scale,scale,scale,angle])
  }
  stems.finish()
  return instances(root,canopy,leaves,tops)
}
export function buildGrove(rig,tools){
  const {rod,mat}=tools
  const farm=rig.roots.orchard.root
  const rand=random(701)
  const floor=farmStart.ground
  const b=batch(farm)
  const rows=[],shrubs=[]
  // Low clumps of arching blades in the shade between trees.
  const blades=[],shade=[]
  for(let i=0;i<24;i++){
    const a=i*2.39996,d=.22+i*.023,h=.97-i*.028
    const pt=(r,w,y)=>[r*cos(a)-w*sin(a),y,r*sin(a)+w*cos(a)]
    const base=pt(.04,0,0),l=pt(.48*d,-.073,h*.74),r=pt(.48*d,.073,h*.74)
    const mid=pt(.48*d,0,h*.8),end=pt(d,0,h*.88)
    blades.push(...base,...l,...mid,...base,...mid,...r,...l,...end,...mid,...mid,...end,...r)
    for(let k of [.22,.81,.98,.22,.98,.6,.81,1.15,.98,.98,1.15,.6])shade.push(k,k,k)
  }
  const clump=new T.BufferGeometry()
  clump.setAttribute('position',new T.Float32BufferAttribute(blades,3))
  clump.setAttribute('color',new T.Float32BufferAttribute(shade,3))
  clump.computeVertexNormals()
  const terrain=rig.props.terrain
  function surface(key,x,y){
    const map=terrain[key]
    map.wrapS=map.wrapT=T.RepeatWrapping
    map.repeat.set(x,y)
    map.anisotropy=Math.min(4,rig.r.capabilities.getMaxAnisotropy())
    if(key!=='trunk-n')map.colorSpace=T.SRGBColorSpace
    return map
  }
  const soil=surface('soil',1,46),grass=surface('meadow',globalThis.trace?115:48,globalThis.trace?58:82)
  const soilPatches=[]
  for(const [map,w,d,x,y,tint] of [globalThis.trace?[grass,460,232,34,-.005,0xfffee5]:[grass,192,330,-67,-.005,0xfffee5],[soil,2.21,135,0,0,0x9da883]]){
    const patch=mesh(farm,new T.PlaneGeometry(w,d),new T.MeshLambertMaterial({map,color:tint,emissive:map===soil?0x262a16:0x393f26,emissiveMap:map,emissiveIntensity:3.6}),x,floor+y,0)
    patch.rotation.x=-PI/2
    if(map===grass&&globalThis.trace){
      // The plantation stops before the harbour, even in reflections.
      // Keep a matching UV origin as the lens crosses the fence.
      patch.userData.field=true
    }
    if(globalThis.trace)patch.material.visible=false
    soilPatches.push(patch)
    patch.receiveShadow=true
  }
  if(globalThis.trace)terrainMesh(farm)
  for(let i=0;i<850;i++){
    const x=rand()*5-2.5,z=rand()*30-12
    const w=.01+rand()*.03,l=.02+rand()*.07,a=rand()*PI
    if(!globalThis.trace)b.ball(i%4?0x916334:0xefcea0,x,floor+.005,z,w,.005,l,a)
  }
  for(let j=-8;j<=8;j++)for(let i=-5;i<=5;i++){
    if(!i&&(!j||j===2||j===3))continue
    const x=i*5.15-1.21+(rand()-.5)*.32,z=j*5-.72+(rand()-.5)*.36
    if(i>0&&Math.abs(z-laneZ)<3.7||i>0&&i<3&&j===2)continue
    const h=2.32+rand()*1.06
    const flightLane=j===1&&(i===0||i===1)
    rows.push([x,floor,z,flightLane?2.43:h,(1.06+rand()*.16)*(flightLane?.96:1),rand()*PI*2])
    for(let k=0;k<7;k++){
      const size=.45+rand()*.58
      const px=x+rand()*2-1,pz=z+rand()*4-2
      if(Math.abs(px)<1.05+size*.78&&pz>-.7&&pz<10.2)continue
      shrubs.push([[0x495f27,0x687925,0x29441c,0x46632d][k%4],px,floor,pz,size,size*.8,size,px*7])
    }
  }
  for(let i=0;i<460;i++){
    const x=(i%2?1:-1)*(1.23+rand()*1.3),z=rand()*24-10
    if(x>0&&z>laneZ-2.1&&z<8.8)continue
    const height=.15+rand()*.32,az=rand()*6,el=rand()*.87,tilt=rand()*1.25
    if(!globalThis.trace)b.ball(i%5?0x536a24:0x8eac2c,x,floor+.08,z,.078,height,.088,az,el,tilt)
  }
  for(const s of [-1,1]){
    // Open the east fence all the way back to the loading bay.
    for(const [z,span] of s<0?[[0,48]]:[[-12,24],[17,14]]){
      b.block(0x886236,1.97*s,.02,z,.065,.075,span)
      b.block(0xa57946,1.97*s,.4,z,.065,.072,span)
    }
    for(let j=-10;j<=10;j++)if(s<0||j<=0||j>=5)b.block(0x805b36,1.97*s,.1,j*2,.094,1.02,.094)
  }
  // Open-sided packing shed by the track.
  for(let j=0;j<5;j++)for(const sign of [-1,1]) b.block(0x61391d,sign*1.86,1.24,11.2+j*1.25,.12,3.3,.12)
  for(const sign of [-1,1]) b.block(0x875729,sign*1.1,3.03,13.5,2.4,.15,6,0,0,-.32*sign)
  for(let j=0;j<40;j++)b.block(0x91612d,0,2.64,10.5+j*.15,4.16,.08,.047)
  b.finish()
  instances(farm,clump,leaves,shrubs)
  if(globalThis.trace){
    // Each tuft is an instance of bent blades, with clear lanes at the gate.
    const field=[],turf=random(470)
    for(let j=0;j<3600;j++){
      const x=(turf()>.5?1:-1)*(1.09+2.9*turf()),z=15*turf()-4
      if(x>0&&z>.06&&z<8.94)continue
      const h=.07+.16*turf()
      field.push([[0x607329,0x658137,0x928444,0x45611d][j%4],x,floor-.006,z,h*1.37,h,h*1.37,turf()*6.28])
    }
    instances(farm,clump,leaves,field)
  }
  const trees=palmRow(farm,rows)
  // Put a canopy footprint under every palm, beyond the near shadow cascade.
  const shadeMap=new T.CanvasTexture((()=>{
    const t=document.createElement('canvas');t.width=t.height=128
    const ctx=t.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
    g.addColorStop(0,'rgba(16,27,10,.72)');g.addColorStop(.63,'rgba(20,27,10,.46)');g.addColorStop(1,'rgba(20,27,10,0)')
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return t
  })())
  const outer=acreage(farm,floor,terrain,shadeMap,rows,canopy,leaves)
  const groundShade=new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
  const footprint=new T.PlaneGeometry(5.25,5.25)
  for(const [x,y,z,h,k] of [...rows,[-1.21,floor,-.72,2.3,1]]){
    const patch=mesh(farm,footprint,groundShade,x+h*.39,y+.013,z+h*.27)
    patch.rotation.x=-PI/2;patch.scale.setScalar(k)
  }
  const curve=new T.CatmullRomCurve3([V(-1.21,floor,-.72),V(-.89,.23,-.655),V(-.39,.85,-.59),V(-.028,1.34,-.49),V(.035,1.766,-.438)])
  const bark=new T.TubeGeometry(curve,210,.080,32,false)
  const barkPos=bark.attributes.position
  const barkTint=[]
  for(let i=0;i<barkPos.count;i++){
    const h=Math.floor(i/33)/210
    const a=i%33*2*PI/32
    const ring=h*37+sin(h*14)*.22+.12*sin(a*3+h*67)+.03*sin(a*5)
    const joint=Math.pow(.5+.5*cos(ring*PI*2),3)
    const noise=.8+.13*rand()+.07*sin(a*4+ring)
    const normal=V().fromBufferAttribute(bark.attributes.normal,i)
    const v=V().fromBufferAttribute(barkPos,i).addScaledVector(normal,.009*joint+.004*noise)
    barkPos.setXYZ(i,v.x,v.y,v.z)
    barkTint.push(...new T.Color(0xffecd6).multiplyScalar(noise*(.90+.23*joint)).toArray())
  }
  bark.setAttribute('color',new T.Float32BufferAttribute(barkTint,3))
  bark.computeVertexNormals()
  // TubeGeometry runs U up the trunk. Swap to follow the photographed rings.
  const tex=bark.attributes.uv
  for(let i=0;i<tex.count;i++)tex.setXY(i,tex.getY(i),tex.getX(i))
  const trunk=mesh(farm,bark,new T.MeshStandardMaterial({vertexColors:true,roughness:.9,
    map:surface('trunk',1,2.45),normalMap:surface('trunk-n',1,2.45),normalScale:new T.Vector2(.7,.7)}))
  trunk.receiveShadow=true
  const leaf=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.57})
  leaf.userData.stock='foliage'
  leaf.defines={USE_UV:''}
  leaf.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      if(vUv.y>.0){
        float vein=vUv.x+.004*sin(27.*vUv.y);
        float strength=1.-smoothstep(.008,.05,fwidth(vein));
        float fibres=.06*sin(vein*145.)+.05*sin(vein*227.+vUv.y*3.);
        float rib=1.-smoothstep(.0,.047,abs(vein-.5));
        diffuseColor.rgb*=1.+strength*(fibres+.42*rib);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,.83,.62),smoothstep(.79,1.,vUv.y));
      }`)
  }
  const fronds=mesh(farm,crown(true,6),leaf,.032,1.768,-.447)
  fronds.receiveShadow=true
  fronds.castShadow=true
  const crownModel=makeCrown(rig,farm,tools,curve)
  rig.tree={...crownModel,curve}
  const positions=[],heights=[]
  const crop=rig.carrier.nuts.slice()
  for(let i=3;i<9;i++){
    const nut=group(rig.carrier.tray)
    rig.makeFruit(nut).position.y=-.066
    crop.push(nut)
  }
  const carrier=rig.carrier
  rig.crop=crop
  const {tray,fruitGroup,tyre,pad}=carrier
  pad.configure(traySlots)
  const cart=group(farm)
  cart.add(tray,fruitGroup)
  const contact=tools.shadow(farm,.32,floor+.009)
  contact.scale.set(1.28,1.66,1)
  const wheelShadow=tools.shadow(farm,.105,floor+.01)
  wheelShadow.scale.set(.57,1.4,1)
  const cartEnd=farmStart.cart,truckX=farmStart.x
  const shadows=crop.map(()=>{
    const shadow=tools.shadow(tray,.104,padTop+.0013)
    shadow.scale.y=1.28
    return shadow
  })
  const support=(m,q)=>bottom(m.surface.geometry,q)*m.size
  const contactPoses=traySlots.map(slot=>new T.Quaternion().setFromEuler(new T.Euler(...slot.slice(2),'ZXY')))
  const floorAt=[],slots=[]
  let cuts=[]
  const moveAlong=t=>walkingDistance((t-travelDelay-2.61)*walkDuration/(6.5-2.61))/cartEnd
  function trackFruit(t,wind){
    crop.forEach((fruit,i)=>{
      fruit.visible=false
      shadows[i].visible=Number.isFinite(cuts[i])
      if(!shadows[i].visible)return
      const delta=t-cuts[i], h=heights[i], y0=floorAt[i]
      const [x,,z]=positions[i]
      const [tx,tz,pitch,yaw,roll]=traySlots[i]
      const swing=0
      const f=softLanding(delta,h,y0)
      const q=ramp(delta,0,.55)
      const hit=Math.max(0,delta-Math.sqrt(2*(h-y0)/gravity))
      const rock=.19*sin(hit*24)*Math.exp(-7*hit)*(1-ramp(hit,.29,.59))
          +.026*sin(PI*moveAlong(t))*sin(7.7*moveAlong(t)*cartEnd+2*i)
      const along=Math.min(1,Math.max(0,delta)/Math.sqrt(2*(h-y0)/gravity))
      fruit.position.set(mix(x+swing,tx,along),f.y,mix(z,tz,along))
      // Take the short rotation into the hollow in the pad. Interpolating
      // three Euler angles could spin nearly a full turn at the yaw seam.
      fruit.quaternion.copy(slots[i].release).slerp(contactPoses[i],q)
      fruit.rotateX(rock)
      fruit.rotateZ(rock*cos(i*2))
      if(f.contact){
        fruit.position.y+=support(slots[i],fruit.quaternion)+padTop-padLoad-y0
      }
      intoCooler(fruit,i,t-travelDelay-loadingAt,truckX,floor,rig.tail.position,carrier.pack,3+rig.lot.extra)
      pad.press(i,fruit.position.y-y0)
      const shade=shadows[i]
      shade.position.x=fruit.position.x+.024;shade.position.z=fruit.position.z+.012
      shade.material.opacity=1-ramp(fruit.position.y,y0,.154)
    })
  }
  rig.orchard=(t)=>{
    const wind=rig.weather.clock.value
    const plan=t===0&&!rig.cutting,flight=t<0&&!rig.cutting
    const lot=rig.lot??=lotsFor(1)[0]
    const picks=cutTimes(lot.extra)
    cuts=[]
    const sequence=schedule(lot,picks)
    for(const {time,id,fruit} of sequence){
      cuts[id]=time
      const m=crownModel.members[fruit]
      heights[id]=m.center.y+crownModel.displacement(lot,sequence,time)[m.family]
      if(slots[id]!==crownModel.members[fruit]){
        slots[id]=crownModel.members[fruit]
        positions[id]=pose(fruit)
        floorAt[id]=padTop-padLoad+support(slots[id],contactPoses[id])
      }
    }
    if(plan||flight)t=Math.min(t,-lot.offset)
    const travelTime=t-travelDelay
    const travel=walkingDistance((travelTime-2.61)*walkDuration/(6.5-2.61))
    const move=travel/cartEnd
    const vibration=.0037*sin(PI*move)*sin(145*move)
    const wheel=wheelPose(travel,(travelTime-2.61)*walkDuration/(6.5-2.61),walkDuration)
    cart.position.set(0,wheel.y,wheel.z)
    cart.rotation.x=wheel.pitch
    contact.position.z=travel
    wheelShadow.position.z=travel+wheel.axleZ
    cart.add(fruitGroup,tray)
    carrier.trough.scale.set(lot.extra?1.28:1,1,lot.extra?1.55:1)
    pad.resize(lot.extra>0)
    tray.position.set(0,0,0)
    const impulse=cuts.reduce((s,cut)=>{
      const impact=t-cut-.50
      return s+(impact>0?.011*sin(30*impact)*Math.exp(-10*impact):0)
    },0)
    tray.rotation.z=impulse+vibration
    fruitGroup.rotation.z=tray.rotation.z
    // Rotate the axle about world X with the hub on the dirt.
    tyre.rotation.set(wheel.spin,PI/2,0,'XYZ')
    rig.parkTruck(farm,truckX,floor+truckAxleHeight,cartEnd-.72)
    fruitGroup.position.set(0,0,0)
    trackFruit(t,wind)
    pad.update()
    const filling=travelTime-loadingAt-releaseAt
    const done=sealAt(lot)
    const lidTime=(filling-done)/lidSeconds,shut=ramp(lidTime,.17,1.1)
    rig.packIce(filling>=0?carrier.pack.sample(filling,3+lot.extra):null)
    rig.packLid(lidTime)
    rig.scoop(filling,done)
    carrier.chill(filling)
    for(const member of crownModel.members)member.surface.material.uniforms.chill.value=0
    for(const {id,fruit} of sequence){
      crownModel.members[fruit].surface.material.uniforms.chill.value=ramp(filling-waveOf(id,3+lot.extra)*wave,.49,1.75)
    }
    const snap=Math.max(0,t-harvestAt)
    fronds.rotation.x=.016*sin(wind*2)+.006*sin(wind*5)+.042*sin(snap*16)*Math.exp(-3*snap)
    fronds.rotation.y=.024*sin(wind*.71)
    trees.position.x=.013*sin(wind*1.5)
    const {endpoints:ends,events}=crownModel.update(lot,picks,crop,t,wind)
    rig.loadManifest=events.map(({id,fruit})=>({id,member:crownModel.members[fruit]}))
    rig.loadReady=travelTime>=packedAt(lot)-.01
    const tool=rig.pruner
    farm.add(tool)
    const elapsed=t+lot.offset
    const orbitProgress=ramp(elapsed,0,lot.offset+lastCut+.02)
    const sign=lot.start%2?-1:1
    // Move out to the side of the tucked second stem before the pole
    // enters, then return for the final fruit and its drop.
    const second=events.find(e=>e.fruit===0)
    const phase=second?t-second.time:0
    const peek=second?ramp(phase,-1.37,-.50)-ramp(phase,.24,1.19):0
    const azimuth=mix(-.44-.16*sin(PI*orbitProgress)+sign*.13*cos(PI*orbitProgress),-1.24,peek)
    if(!flight&&!plan&&t<lastCut+.77){
      sawStroke(tool,crownModel.members,events,t)
    }else tool.visible=false
    const cam=rig.cam
    rig.aperture=t>lastCut+.3?.006:.008
    const narrow=Math.max(1,.535/cam.aspect)
    const detail=plan?rig.focus:flight?0:1
    const zoom=(1.92-.24*detail)*Math.max(1,.45/cam.aspect)
    const x=.038*sin(wind*.53)*(flight?ramp(t,-.42,0):1),y=.018*cos(wind*.71)
    const target=focus.clone().add(V(.035,-.056+.019*detail,-.036))
    cam.position.copy(target).addScaledVector(V(.70628687,-.258,.65902569).normalize(),zoom).add(V(x,y,0))
    rig.parcel.visible=flight&&t< -1.35
    rig.scene.fog.density=flight?.018-.01745*ramp(-t,.85,1.9):.018
    if(flight){
      // Interpolate angle independently of distance. The aerial stays
      // north-up until the survey has resolved to real geometry.
      const u=(t+2.72)/2.72
      const end=cam.position.clone().sub(target)
      const blend=ramp(u,0,.97)
      const d=145.9*(end.length()/145.9)**blend*Math.exp(-.94*Math.max(0,u)*(1-blend))
      const pitch=(PI/2-Math.asin(end.y/end.length()))*ramp(u,.30,.93)
      const bearing=Math.atan2(end.x,end.z)*ramp(u,.34,.84)
      const reach=d*Math.sin(pitch)+.000001
      target.multiplyScalar(ramp(u,.20,.59))
      cam.position.copy(target).add(V(reach*sin(bearing),d*cos(pitch),reach*cos(bearing)))
      if(rig.approach!=null){
        rig.bay(rig.approach)
        cam.position.sub(V(-28.119971,0,31.850009)).multiplyScalar(1000)
      }
    }else if(!plan){
      // Stay with the crown for every earlier cut. Interpolate the focal
      // point on the stalks, never toward a fruit already falling below.
      const enter=ramp(elapsed,0,.89)
      let focal=ends[picks[0].id].clone()
      for(let j=1;j<picks.length;j++){
        const next=picks[j]
        focal.lerp(ends[next.id],ramp(t,next.time-1.33,next.time-.49))
      }
      const close=.923*narrow
      focal.y-=.042
      target.lerp(focal,enter)
      const eye=V(close*sin(azimuth),-.309+.065*peek+.026*sin(wind*1.17),close*cos(azimuth)).add(focal)
      cam.position.lerp(eye,enter)
      cam.position.z+=.166*sin(PI*enter)
      if(t>lastCut){
        // Follow just the last fruit at the acceleration of its actual centre.
        // The lens brakes slightly ahead of the cushion, then arcs overhead.
        const age=t-lastCut
        const descend=ramp(age,0,.49),brake=ramp(age,.318,.67)
        const impact=crop[picks.at(-1).id].position.clone()
        const travelFocus=V(0,.062,0)
        const lock=impact.clone().lerp(travelFocus,brake)
        target.lerp(lock,ramp(age,0,.15))
        const tilt=V(-.54,.89,1.27*narrow)
        const endEye=V(.18,1.179+(lot.extra?.31:0),(1.046+(lot.extra?.23:0))*narrow)
        cam.position.lerp(tilt,descend).lerp(endEye,brake)
        const out=ramp(age,.91,2.19)
        const orbit=sin(PI*move)
        // The cart, cooler and truck move through the frame behind one load.
        const load=ramp(travelTime,6.19,9.27)
        const lockBin=ramp(travelTime,8.45,9.34)
        const here=rig.tail.getWorldPosition(V())
        const iceFocus=here.add(V(0,.055+.105*shut+.046*ramp(filling,-.55,.45)*(1-shut),0))
        const centers=crop.slice(0,3+lot.extra).map(nut=>nut.getWorldPosition(V()).lerp(iceFocus,lockBin))
        // Track later lifts without pulling back to the empty cart between waves.
        if(filling>0&&lot.extra){
          const now=Math.floor(filling/wave)+1
          if(now<=lot.extra/3){
            const f=ramp(filling%wave,0,.58)*(1-ramp(filling%wave,1.04,2.14))
            centers.length=0
            for(let i=0;i<crop.length;i++)if(waveOf(i,3+lot.extra)===now)
              centers.push(iceFocus.clone().lerp(crop[i].position.clone().add(V(0,0,travel)),f))
          }
        }
        const saved=cam.position.clone()
        const yaw=-.94*orbit+.665*load+.026*sin(wind*.85)-.38*load*(1-shut)
        const pitch=.51-.17*orbit+.12*sin(PI*load)+.669*load-.359*shut
        // Show the equipment chest and the receiving rim together during the carry.
        const wide=ramp(lidTime,-.32,.11)*(1-ramp(lidTime,.52,1.14))
        if(wide){
          const middle=rig.truck.localToWorld(V(rig.tail.position.x*.48,.167,(rig.tail.position.z-.49)*.5))
          middle.lerp(carrier.lid.getWorldPosition(V()),.35)
          for(const c of centers)c.lerp(middle,wide)
        }
        const focus=frameLoad(rig,centers,yaw,pitch-.17*wide,.538+.126*orbit+.32*load+.05*shut+.44*wide)
        const eye=cam.position.clone()
        cam.position.copy(saved).lerp(eye,out)
        target.lerp(focus,out)
        rig.loadYaw=yaw
        const h=Math.max(0,age-.50)
        cam.position.y+=.005*sin(h*53)*Math.exp(-14*h)
      }
    }
    const air=ramp(cam.position.y,7,52)
    outer.visible=flight&&cam.position.y>13
    outer.userData.aerial.opacity=ramp(cam.position.y,24,81)
    // Identical high-canopy detail across the entire parcel until the
    // descending camera can resolve individual pinnae and leaf veins.
    const detailWeight=flight&&!globalThis.trace?1-ramp(cam.position.y,39,109):1
    for(const material of [leaves,leaf]){
      const fading=detailWeight<1
      if(material.transparent!==fading){
        material.transparent=fading;material.depthWrite=!fading;material.needsUpdate=true
      }
      material.opacity=detailWeight
    }
    trees.visible=fronds.visible=detailWeight>0
    soilPatches[0].visible=globalThis.trace||cam.position.y<55
    if(flight){
      rig.scene.fog.density*=1-.91*ramp(cam.position.y,60,320)
      if(cam.position.y>15){
        cam.near=Math.max(.22,cam.position.y*.012)
        cam.updateProjectionMatrix()
      }
    }else if(cam.near!==.025){cam.near=.025;cam.updateProjectionMatrix()}
    for(const patch of soilPatches){
      const m=patch.material
      m.emissive.setRGB(.017+.045*air,.022+.064*air,.008+.041*air)
      if(m===soilPatches[0].material){
        m.transparent=!globalThis.trace;m.opacity=globalThis.trace?1:1-ramp(cam.position.y,21,54);m.depthWrite=cam.position.y<=21
      }
      m.emissiveMap=null
      m.emissiveIntensity=1
    }
    leaf.color.setScalar(globalThis.trace?1:1-.19*air)
    leaves.color.setRGB(1-.49*air,1-.39*air,1-.14*air)
    if(rig.approach==null)cam.lookAt(target)
    rig.distance=cam.position.distanceTo(target)
    if(flight)rig.aperture*=ramp(t,-2.2,-.2)
  }
}
