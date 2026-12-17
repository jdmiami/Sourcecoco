import {streetscape} from './finishes.js'
import {waterfront} from './waterfront.js'
import {acty,wheelRadius} from './acty.js'
import {frameLoad,curbOrder,ontoTable} from './transfer.js'
import {farmStart,laneZ,departureTime,routePose,arrivalTime,atDistance} from './drive-path.js'
import {installCargo,sealAt,packIndex} from './packing.js'
import {packedAt,travelDelay,truckAxleHeight,standTop,caseTime} from './physics.js'
import * as T from 'three'
import {V,batch,random,group,mesh,instances,ramp,mix,sin,cos,PI,material} from './scenery.js'
import {palmRow} from './grove.js'

function car(parent,x,z,paint){
  const body=group(parent,x,-.89,z)
  const a=batch(body)
  a.block(paint,0,.35,0,1.67,.48,3.9)
  a.block(0x254046,0,.81,-.21,1.48,.55,2.25)
  a.block(paint,0,1.1,-.21,1.51,.084,2.26)
  for(const s of [-1,1]){
    a.shine(0xff7259,s*.57,.42,1.96,.42,.12,.036)
    a.shine(0xffebac,s*.57,.42,-1.96,.42,.12,.036)
    for(const u of [-1,1])a.cylinder(0x151f23,s*.769,.275,u*1.16,.27,.19,.27,0,0,PI/2)
  }
  a.finish()
  return body
}
export function buildAvenue(rig,tools){
  const {box,metal,wood,rod,steel}=tools
  const {cold,fruitGroup,chill,pack}=rig.carrier
  const drive=rig.roots.drive.root
  const truck=rig.truck=group(drive)
  const farm=rig.roots.orchard.root
  const boulevard=group(drive,44,farmStart.ground+.9,laneZ)
  boulevard.rotation.y=-PI/2
  const road=group(boulevard)
  // Continue the dirt lane under the tyres and out through the gate.
  // The paired verges follow the same curve as the rear axle.
  const gate=batch(farm)
  const verts=[],colors=[],indices=[]
  const dirt=new T.Color(0x918669),tarmac=new T.Color(0x5c5951)
  // From overhead the exit lane reaches the east headland. Carry the
  // shoulders across the entire field and stop at the real right of way.
  const end=1124
  for(let i=0;i<=end;i++){
    const p=atDistance(i*.235),s=ramp(i,37,122)

    for(const side of [-1,1]){
      const w=side*(1.61+1.6*s)
      verts.push(p.x+w*cos(p.yaw),farmStart.ground+.0015,p.z-w*sin(p.yaw))
      colors.push(...dirt.clone().lerp(tarmac,ramp(i,65,105)).multiplyScalar(1+.019*sin(i*57+side)).toArray())
      if(!globalThis.trace&&i>24&&i<=138)gate.block(i<89?0xc7a87b:0xf8dda5,p.x+w*cos(p.yaw),farmStart.ground+.003,p.z-w*sin(p.yaw),.074,.01,.43,p.yaw)
    }
  }
  for(let i=0;i<end*2;i+=2)indices.push(i,i+1,i+2,i+1,i+3,i+2)
  const lane=new T.BufferGeometry()
  lane.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  lane.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const uv=[]
  for(let i=0;i<verts.length;i+=3)uv.push(verts[i]/2.45+.5,-verts[i+2]/2.94+.5)
  lane.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const gravel=rig.props.terrain.soil.clone()
  gravel.repeat.set(1,1)
  gravel.needsUpdate=true
  lane.setIndex(indices);lane.computeVertexNormals()
  if(!globalThis.trace)mesh(farm,lane,new T.MeshLambertMaterial({map:gravel,color:new T.Color(2,2,2),vertexColors:true,side:T.DoubleSide})).receiveShadow=true
  for(const side of [-1,1]){
    for(let n=0;n<11;n++){
      const x=6.2+n*2.18,z=laneZ+side*3.61
      gate.block(0x856241,x,.14,z,.11,1.06,.11)
      for(const h of [.05,.45])gate.block(0xa27d54,x+1.09,h,z,2.19,.092,.06)
    }
  }
  gate.finish()
  const rand=random(8113)
  const b=batch(road)
  const palms=[]
  // Repeat the avenue in world space so address entry can last indefinitely.
  const length=24
  b.block(0x4e514c,0,-.975,-54,22,.15,150)
  for(let i=-2;i<23;i++){
    const z=-i*6
    b.block(0xffecbd,1.82,-.895,z,.093,.011,3.3)
    b.block(0xf8c886,-1.8,-.891,z,.095,.016,6.04)
    for(const s of [-1,1]){
      const j=(i+12)%4
      const h=6+21*(.5+.5*sin(j*641.1+s*3))
      const tint=[0xb37855,0xf6d8ac,0xbaadb0,0xb9c9c2,0xc9a270][(j+1+s)%5]
      b.block(0xd3b690,s*(s<0?10.7:7.3),-.84,z,4.2,.29,5.998)
      // Bayside gaps reveal water and a much more distant skyline between blocks.
      if(s<0){
        b.block(0x566767,-8.57,-.56,z,.32,.35,5.999)
        b.block(0xbbc6ba,-8.57,-.034,z,.064,.091,5.999)
        for(let k=-2;k<2;k++)b.block(0x656f63,-8.57,-.26,z+k*1.2,.042,.56,.059)
        if(j%2===0){
          b.cylinder(0x415352,-9.43,1.44,z,.05,4.29,.05)
          b.shine(0xffedc9,-9.43,3.61,z,.19,.32,.19)
        }
        if(j%3!==1)palms.push([-9.41,-.7,z,3.33+1.15*cos(j*3.71),1.12,j])
        continue
      }
      b.block(tint,s*12,h/2-.71,z,6.2,h,5.98)
      b.block(0x336063,s*8.84,h/2-.7,z,.18,h*.89,5.18)
      for(let k=1;k<h/2;k++){
        for(let q of [-1,0,1]){
          b.block(0x1b444b,s*8.71,2*k-.008,z+1.76*q,.086,1.37,1.63)
          b.block(0x739498,s*8.64,2*k-.14,z+1.76*q,.06,1.02,.68)
        }
        b.block(0x355155,s*8.29,2*k-.282,z,.057,.67,5.64)
        b.block(0xebd8ba,s*8.29,2*k+.066,z,.061,.044,5.77)
        b.block(0xedd4ae,s*8.77,2*k-.7,z,.87,.18,5.96)
        b.block(0x613922,s*8.85,2*k-.96,z,.43,.08,5.4)
      }
      b.block(0xd6a468,s*8.39,2.1,z,1.3,.17,5.99)
      b.block(0x773a22,s*8.66,.65,z+.37,.81,2.76,.28)
      for(let k=-2;k<=2;k++){
        b.block(0x183d43,s*8.51,1,z+k*1.05,.06,2.28,.97)
        b.block(0xeacba3,s*8.46,1,z+.52+k*1.05,.09,2.31,.078)
        if(k%2===0)b.shine(0xffda9f,s*8.419,1.79,z+k*1.05,.03,.026,.63)
      }
      b.block(0x557137,s*6.52,-.25,z,1.1,.92,5.8)
      for(let n=0;n<6;n++)b.ball(0x42633b,s*6.62,.16,z+n-2.5,.64,.45,.7)
      palms.push([s*5.97,-.69,z,4.4+1.54*sin(j*8+s),1.29,j+s])
      if(j%2===0){
        b.cylinder(0x333529,s*5.39,1.33,z+2,.052,4.15,.052)
        b.shine(0xffdda0,s*5.39,3.55,z+2,.26,.41,.26)
      }
    }
  }
  b.finish()
  streetscape(road,rig.props.terrain)
  palmRow(road,palms)
  // A distant skyline fixes the vanishing point while the foreground moves.
  const skyline=group(boulevard)
  const sail=waterfront(skyline,rig.weather.clock)
  const cars=[car(boulevard,2.7,-27,0xc8c6b3),car(boulevard,3.5,-8,0x753024),car(boulevard,3.65,-36,0xeec497)]
  const tyres=acty(truck,tools)
  const floor=-.03
  const tail=rig.tail=installCargo(rig,tools)
  rig.parkTruck=(root,x,y,z)=>{
    rig.configureCargo(rig.lot)
    if(truck.parent!==root)root.add(truck)
    truck.position.set(x,y,z)
    truck.rotation.set(0,0,0)
    if(cold.parent!==tail)tail.add(cold)
    cold.position.set(0,0,0)
  }
  // Carry the exact cut pivots, including their caps, scars and
  // individual materials. The transparent physics proxies stay in place.
  let cargo=[]
  rig.unloadTruck=()=>{
    for(const {member,node,id} of cargo){
      farm.add(member.pivot)
      if(id<3)node.children[0].visible=true
      else node.removeFromParent()
    }
    cargo=[]
    rig.loadReady=false
  }
  function latch(){
    if(cargo.length)return
    if(!rig.loadReady)rig.orchard(packedAt(rig.lot??{extra:0})+travelDelay)
    truck.updateWorldMatrix(true,true)
    tail.add(fruitGroup)
    fruitGroup.position.set(0,0,0)
    cargo=rig.loadManifest.map(({id,member})=>{
      const node=id<3?rig.crop[id]:group(tail)
      node.position.copy(tail.worldToLocal(member.pivot.getWorldPosition(V())))
      node.quaternion.copy(member.pivot.quaternion)
      if(id<3){
        node.visible=true
        node.children[0].visible=false
      }
      node.add(member.pivot)
      member.pivot.position.set(0,0,0)
      member.pivot.quaternion.identity()
      return {id,node,member,rest:node.position.clone(),rotation:node.quaternion.clone()}
    })
    rig.rideCargo=cargo
  }
  function load(unload=-1){
    latch()
    if(fruitGroup.parent!==tail)tail.add(fruitGroup)
    fruitGroup.position.set(0,0,0)
    const count=cargo.length
    const pose=pack.sample(sealAt(rig.lot),count,unload)
    const rest=pack.sample(sealAt(rig.lot),count)
    rig.packIce(pose)
    rig.packLid(unload>=0?0:1,unload>=0)
    chill(2)
    for(const {node,id} of cargo){
      const index=packIndex(id,count)
      if(unload>=0&&index>=3)pack.fruit(node,index-3,pose)
      else pack.fruit(node,index,rest)
      node.visible=true
    }
    for(const {member} of cargo){
      const near=member.surface.material.uniforms.nearFruit.value
      for(const v of near)v.w=0
      let k=0
      for(const item of cargo)if(item.member!==member&&k<near.length){
        const p=item.node.getWorldPosition(V())
        near[k++].set(p.x,p.y,p.z,.062*item.member.size)
      }
    }
  }
  const centers=()=>rig.carrier.nuts.map(nut=>nut.getWorldPosition(V()))
  function travel(t,arrival=0){
    latch()
    const p=routePose(t,arrival),time=t+arrival
    const phase=(time-12)*2*PI*30/100,u=ramp(t,1.2,6.7)
    const stop=ramp(arrival,.24,arrivalTime),quiet=ramp(arrival,3.7,arrivalTime)
    farm.visible=p.x<40
    if(globalThis.trace)for(const field of farm.children)if(field.userData.field){
      field.scale.x=222/460;field.position.x=-85
      field.material.map.repeat.x=55.5
      field.material.map.needsUpdate=true
    }
    drive.visible=true
    // Each successive 24 m of avenue repeats behind the lens. The actual
    // truck, camera and rigid bodies never wrap, even on long form entries.
    const offset=Math.max(0,p.x-44)
    road.position.z=-length*Math.floor(offset/length)
    skyline.position.z=-offset
    sail(offset,phase)
    cars.forEach((c,i)=>c.position.z=-offset+(-13-i*12+3.2*sin(phase+i)))
    rig.parkTruck(drive,p.x,farmStart.ground+truckAxleHeight,p.z)
    truck.rotation.y=p.yaw
    for(const {hub,swivel,front} of tyres){
      hub.rotation.x=-p.distance/wheelRadius
      swivel.rotation.y=front?-.56*sin(PI*ramp(p.distance,.26,8.1)):0
    }
    const moving=ramp(t,.03,.88)*(1-quiet)
    load()
    const reveal=ramp(t,.24,2.37)-ramp(t,4.02,6.79)
    const pull=ramp(arrival,2.62,arrivalTime)
    // The decision take ends on the two closed cases at pack frame 249.
    // Release that exact lens and focus mark into the initial truck move.
    const packWeight=1-ramp(t,0,.5)
    const loadedYaw=.665+.026*sin(22.57*.85)
    const yaw=p.yaw+mix(mix(rig.loadYaw??.665,loadedYaw,packWeight),1.073,u)+(.18+.69*sin(PI*ramp(t,1.8,4.65)))*reveal
      +u*(1-stop)*(.051*sin(phase)+.011*sin(2*phase+.9))-3.35*ramp(arrival,arrivalTime-3.4,arrivalTime+1.36)
    const pitch=mix(.75+.07*packWeight,.264,u)+.33*pull-.31*reveal*(1-u)
    rig.cam.fov=36+13*u*(1-pull)+(41-10*u)*reveal
    const vista=ramp(t,7.45,10)*(1-ramp(arrival,0,2.95))
    rig.cam.fov+=vista*5
    rig.cam.updateProjectionMatrix()

    // Briefly include the nose of the truck and the gate during the turn.
    // Return to exactly the same three chilled fruit on the boulevard.
    const cargoCenter=tail.getWorldPosition(V()).add(V(0,.151+.009*packWeight,0))
    const targets=[cargoCenter]

    const front=V(-sin(p.yaw),0,-cos(p.yaw))
    for(const v of targets)v.addScaledVector(front,(tail.position.z+.87)*reveal)
    const shake=moving*(.0026*sin(phase*9)+.0012*sin(phase*20))
    frameLoad(rig,targets,yaw,pitch-.084*vista,.824+.084*packWeight-.082*u+3.94*reveal+.14*pull+.153*vista,shake+.151*vista)
    rig.cam.rotateZ(moving*(.0069*sin(phase*2)+.031*reveal+.012*sin(phase-.46)))
    rig.aperture=mix(.006,.0031,u)+.0025*pull
    rig.scene.fog.density=mix(.018,.0071,u)+.0199*pull
  }
  rig.drive=t=>travel(t)
  const curb=rig.roots.arrival.root
  const plaza=batch(curb)
  // The truck and table occupy the same stretch of travertine in every close-up.
  plaza.block(0xb8a893,0,-.238,-1,24,.42,8.3)
  for(let i=-12;i<=12;i++){
    plaza.block(0x756657,i,-.025,-1,.009,.012,8.3)
    if(i>=-5&&i<=3)plaza.block(0x756657,0,-.025,i,24,.012,.009)
  }
  const glass=new T.MeshPhysicalMaterial({color:0x59838a,roughness:.143,metalness:.51,clearcoat:1,envMapIntensity:1.42})
  const warm=material(0xd29b67,.27,.52)
  const wall=material(0xeee0ce)
  wall.map=rig.props.terrain.concrete_floor_02;wall.bumpMap=wall.map;wall.bumpScale=.0025
  const tints=[0xe1bb8a,0x91b5b6,0xc67150,0xbca084,0x57413a]
  const facade=group(curb,0,0,-4.4)
  for(const sign of [-1,1]){
    box(facade,9,12,4,.019,wall,sign*6.4,5.95,-1.81)
    box(facade,1.94,3.94,.12,.012,glass,sign*.98,1.97,0)
    rod(facade,[.13*sign,1,.151],[.13*sign,2.05,.151],.02,warm)
    for(let j=0;j<6;j++){
      box(facade,.028,3.85,.045,.004,warm,sign*(.02+.38*j),1.91,.083)
    }
    for(let i=0;i<3;i++){
      const x=sign*(2.16+i*2.5)
      plaza.cylinder(0xa47749,x,2,-3.31,.278,4,.278)
      plaza.cylinder(0xf8ce89,x,.19,-3.31,.34,.4,.34)
      for(let j=0;j<16;j++){
        const a=2*PI*j/16
        plaza.cylinder(0xedc187,x+.282*cos(a),2,-3.31+.282*sin(a),.021,4,.021)
      }
      plaza.shine(0xffdfa1,x+.43*sign,1.8,-4.13,.089,1.3,.072)
    }
    for(let j=0;j<6;j++)plaza.block(0x466066,sign*4.89,4.9+j*1.63,-4.14,5.7,1.33,.112)
    for(let j=0;j<9;j++)plaza.block(0xf2d2a6,sign*(2.3+.74*j),7.62,-4.08,.069,7.3,.158)
    for(const [x,z] of [[1.48,-3.08],[3,-2.6],[4.1,-2.34]]){
      plaza.cylinder(0xbb8150,x*sign,.33,z,.311,.7,.311)
      for(let j=0;j<28;j++){
        const a=2.4*j
        plaza.ball(j%3?0x314727:0x6a8033,x*sign+.201*cos(a),.91+rand()*.28,z+.201*sin(a),.114,.37+rand()*.36,.053,a,0,-.77*rand())
      }
    }
  }
  box(facade,5.6,.32,2.8,.033,warm,0,3.86,.77)
  box(facade,4.1,9,2,.03,wall,0,8.34,-.89)
  plaza.shine(0xffd38a,0,3.684,-2.56,5.24,.022,.073)
  for(let j=0;j<9;j++)plaza.shine(0xffeac0,j*.59-2.36,3.674,-3.52,.12,.036,.12)
  for(let j=0;j<5;j++)plaza.block(0xf8d59e,0,4.65+j*.35,-4.17,3.7,.037,.18)
  // The reverse angle looks across the service lane while the worktop
  // unfolds. Carry the streetscape around the far side of the forecourt.
  plaza.block(0x695f50,0,-.045,6.3,68,.058,6.6)
  for(const z of [3.14,9.52])plaza.block(0xdbc4a1,0,.012,z,62,.104,.18)
  for(let i=-7;i<=7;i++){
    const x=3.6*i,z=12.4+.56*cos(2.2*i)
    plaza.block(0x465557,x,5.02,z,3.595,10.1,1.7)
    for(let k=0;k<4;k++){
      plaza.block(0xe2c9a3,x,2.85*k+.11,z-.9,3.595,.22,1.14)
      plaza.block(0xb08560,x-1.63,2.85*k+1.47,z-.95,.19,2.82,.57)
      plaza.block(0x829895,x,2.85*k+1.55,z-.89,3,2.56,.03)
      plaza.block(0x53615d,x,2.85*k+1.55,z-.94,.045,2.6,.06)
    }
    plaza.block(0xae8661,x,.22,10.27,3.52,.50,1.18)
    for(let j=0;j<12;j++){
      plaza.ball(j%3?0x4b6335:0x839548,x+(j-5.5)*.29,.61+rand()*.27,10.25+rand()*.17,.4,.49,.45,0,0,rand())
    }
  }
  plaza.finish()
  streetscape(curb,rig.props.terrain)
  for(const side of [-1,1]){
    for(const [x,z,r] of [[1.48,-3.08,.52],[3,-2.6,.54],[4.1,-2.34,.58],[2.16,-3.31,.74]]){
      const shade=tools.shadow(curb,r,-.028)
      shade.position.set(x*side,-.028,z)
    }
  }
  palmRow(curb,[[-3.42,0,-2.61,4.37,1.1,1],[3.51,0,-2.64,5,1.1,2],[6.1,0,-2,6,1.5,1],[-7.2,0,-2.53,4.4,1.1,1],[-6.8,0,5.73,6.2,1.41,2],[2.38,0,2.7,4.3,1.21,2],[-12,0,9.9,6.4,1.44,1]])
  // A shallow lit vestibule framed in bronze.
  const interior=batch(facade)
  for(const s of [-1,1]){
    for(let k=0;k<9;k++){
      interior.block(0xb77c48,s*(1.98+k*.087),1.87,.19,.041,3.72,.12)
    }
    for(let k=0;k<5;k++){
      interior.shine(0xffdea2,s*(.4+.265*k),3.31-.13*k,.081,.045,.045,.01)
    }
    interior.shine(0xfde3b5,s*1.907,1.81,.197,.028,3.53,.023)
    interior.block(0xbf9155,s*.974,.148,.091,1.915,.211,.048)
    interior.block(0x886d4a,s*.973,3.01,.103,1.896,.065,.08)
    interior.block(0xc8a668,s*.972,3.65,.125,1.91,.072,.08)
  }
  interior.finish()
  // Continue the colonnade around both exposed ends of the facade.
  // The camera travels along this return before it sees the main doors.
  const bronze=material(0xb98f60,.24,.72)
  const graphite=material(0x25322e,.38,.38)
  const lobbyGlass=new T.MeshPhysicalMaterial({color:0x416669,metalness:.55,roughness:.137,clearcoat:1,envMapIntensity:1.35})
  for(const s of [-1,1]){
    const wing=group(facade,s*10.91,0,.18)
    wing.rotation.y=s*PI/2
    for(const obj of [wing,group(facade,s*6.43,0,.208)]){
      const w=obj===wing?3.95:8.81
      const mid=obj===wing?2:0,count=obj===wing?5:11
      box(obj,w,.32,.09,.009,graphite,mid,.158,.068)
      box(obj,w,2.92,.066,.009,lobbyGlass,mid,1.8,.059)
      for(let k=0;k<=count;k++){
        const x=mid+w*(k/count-.5)
        box(obj,.054,3.28,.166,.009,bronze,x,1.64,.119)
        box(obj,.012,3.22,.009,.001,graphite,x,1.64,.205)
      }
      for(const y of [.32,2.65,3.25])box(obj,w,.048,.028,.005,bronze,mid,y,.122)
      box(obj,w,.179,.53,.023,graphite,mid,3.383,.276)
      box(obj,w,.025,.018,.004,bronze,mid,3.36,.549)
    }
  }
  const styles=Array.from({length:5},()=>group(facade))
  mesh(styles[0],new T.TorusGeometry(1.96,.13,10,54,PI),wall,0,1.79,.18)
  for(let i=0;i<11;i++)box(styles[1],5.4,.053,.07,.004,steel,0,4.19+.22*i,.29)
  for(let i=0;i<12;i++)box(styles[2],.33,.33,.28,.004,material([0xb53d24,0xf4a346,0x355045][i%3]),.39*(i-5.5),4.65+.41*sin(i),.39).rotation.z=PI/4
  for(let i=0;i<4;i++)box(styles[3],4.8-i*.79,.27,.24,.01,warm,0,4.23+i*.42,.44)
  for(let i=-9;i<10;i++)box(styles[4],.061,6.08,.22,.005,warm,i*.23,7.03,.34)
  rig.dressCurb=()=>{
    wall.color.set(tints[rig.zone])
    glass.color.set([0x395855,0x427183,0x833f29,0x465b56,0x1c3431][rig.zone])
    styles.forEach((o,i)=>o.visible=i===rig.zone)
  }
  // The truck stops beside the table position. Keep the lobby
  // fixed to the paving rather than translating the doors through the walls.
  const parkX=.88, parkZ=-.963, bedY=floor+truckAxleHeight
  const parked=()=>{tail.rotation.z=0;tail.position.y=0}
  rig.arrival=t=>{
    const start=rig.approachAt??departureTime
    const end=routePose(start,arrivalTime)
    curb.position.set(end.x-parkX-.48,farmStart.ground-floor,end.z-parkZ)
    travel(start,t)
  }
  const contacts=[0,1,2].map(()=>tools.shadow(rig.roots.unfold.root,.119,standTop+.00065))
  rig.setTable=(t,rise=0,hover=0)=>{
    latch()
    parked()
    rig.parkTruck(curb,parkX+.48,bedY,parkZ)
    truck.rotation.y=-PI/2
    load(t-3.02)
    rig.packLid(1-(t-.74)/1.67,true)
    // The box is turned across the curb. Order the three by their
    // destination on the board to keep their paths from crossing.
    rig.roots.unfold.root.add(fruitGroup)
    fruitGroup.position.y=rise+hover
    for(const [i,slot] of curbOrder.entries()){
      const nut=rig.carrier.nuts[slot]
      nut.position.applyQuaternion(truck.quaternion).add(tail.position.clone().applyQuaternion(truck.quaternion)).add(truck.position)
      nut.quaternion.premultiply(truck.quaternion)
      const weight=ontoTable(nut,i,t-3.02,rig.art.fruit)
      const contact=contacts[i]
      contact.position.x=nut.position.x+.018;contact.position.z=nut.position.z+.009
      contact.visible=weight>0
      contact.position.y=standTop+.00065+rise
      contact.material.opacity=weight*(1-.95*ramp(hover,0,.124))
    }
    const move=ramp(t,3.06,6.47)
    const setup=ramp(t,-caseTime,-caseTime+.78)*(1-ramp(t,.89,2.89))
    const focusAt=tail.getWorldPosition(V()).add(V(0,.151,0))
    const carried=ramp(t,-.23,1.28)
    const target=rig.gear.gear.localToWorld(V(0,.225,0))
    target.lerp(V(0,.91,0),carried)
    target.y+=.306*sin(PI*carried)
    const points=centers().map(p=>p.lerp(focusAt,1-ramp(t,2.0,3.21)).lerp(target,setup))
    const start=1.073-PI/2-3.35*ramp(3.4,0,4.76)
    const turn=ramp(t,-caseTime,-.99)
    const yaw=mix(start,-1.02,turn)+.93*move
    const center=frameLoad(rig,points,yaw,.594+.43*turn-.55*move+.115*sin(move*PI),
      .882+.68*setup-.279*move)
    // Match the initial preparation camera once the coconuts have settled.
    // Look down the long axis from the open case to the table, holding
    // both in the portrait safe area until the last implement clears.
    const unpack=ramp(t,4.02,5.40)
    const vantage=V(.686,.892,-.469)
    const arm=4.57*Math.max(1,.542/rig.cam.aspect)
    rig.cam.position.lerp(vantage.clone().addScaledVector(V(-.637,.691,.344),arm),unpack)
    center.lerp(vantage,unpack)
    const prep=ramp(t,8.42,9.43)
    const focus=V(.044,standTop+.176,.055)
    const wait=Math.max(0,t-9.43)
    focus.x+=.004*sin(.81*wait);focus.y+=.002*sin(1.13*wait)
    focus.y+=rise+hover*.39
    const pitch=.21-.066*rig.turn.lift
    const distance=(2.12+.109*rig.turn.lift)*Math.max(1,.54/rig.cam.aspect)
    rig.cam.position.lerp(focus.clone().add(V(0,sin(pitch)*distance,cos(pitch)*distance)),prep)
    center.lerp(focus,prep)
    rig.cam.lookAt(center)
    rig.distance=rig.cam.position.distanceTo(center)
  }
  rig.park=()=>{
    if(rig.mode==="unfold")latch()
    parked()
    rig.parkTruck(curb,parkX+.48,bedY,parkZ)
    truck.rotation.y=-PI/2
    rig.packLid(1)
  }
}
