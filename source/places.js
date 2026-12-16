import * as T from 'three'
import {group,batch,mesh,ramp,sin,cos,PI,random} from './scenery.js'

const sector=2*PI/3
// Three faces of one set. Keep the angle unwrapped so a second selection
// takes the shorter turn, even when it crosses the back of the circle.
export function createTurn(){
 let angle, lift, target, motion, time
 function reset(index=0){
   target=index
   angle=index===2?sector:-index*sector
   time=lift=0
   motion=null
 }
 reset()
 function choose(index){
   if(target===index)return
   target=index
   const offset=-index*sector-angle
   const arc=Math.atan2(sin(offset),cos(offset))
   if(Math.abs(arc)<1e-7&&!lift)return reset(index)
   const up=.64*(1-lift)
   const sweep=Math.abs(arc)<1e-7?0:1.68*Math.sqrt(Math.abs(arc)/sector)
   motion={start:angle,arc,from:lift,up,sweep,end:up+sweep+.61}
   time=0
 }
 function advance(dt){
   if(!motion)return
   time+=dt
   const {start,arc,from,up,sweep,end}=motion
   if(time>=end)return reset(target)
   const turn=sweep?ramp(time,up,up+sweep):1
   angle=start+arc*turn
   lift=(up?from+(1-from)*ramp(time,0,up):1)*(1-ramp(time,up+sweep,end))
 }
 return {choose,advance,reset,get angle(){return angle},get lift(){return lift},
   get busy(){return !!motion},get place(){return target}}
}

function training(wall,{box,rod,tor,mat,steel}){
 const room=group(wall)
 const back=batch(wall), b=batch(room)
 const iron=0x25312e, gold=0xb08b57
 const rubber=mat(0x171f1e,.06,.55),brass=mat(0xc79a57,.64,.34)
 back.block(0x21312e,0,1.76,-2.77,9.6,3.6,.1)
 back.block(0x313637,0,-.035,-2.04,6,.025,2.2)
 for(let j=-10;j<=10;j++){
   const x=.425*j
   back.block(0x435550,x,1.44,-2.71,.412,2.82,.023)
   back.block(0x263332,x,1.09,-2.68,.42,.011,.025)
   if(j%4===0)back.shine(0xffdfad,x+.201,1.4,-2.68,.016,2.8,.031)
 }
 for(let side of [-1,1]){
   for(let j=0;j<14;j++)back.block(j%3?0x836247:0x976b46,side*(1.04+j*.058),1.51,-2.57,.037,3.02,.22)
   for(let z of [-1.49,-2.25]){
     const x=side*.541
     b.block(iron,x,1.085,z,.065,2.21,.065)
     for(let k=0;k<26;k++)b.cylinder(0x0b1615,x,.26+k*.069,z+.033,.009,.004,.009,0,PI/2)
     b.block(gold,x,2.11,z,.069,.025,.069)
   }
   b.block(iron,side*.541,2.16,-1.87,.064,.07,.84)
   b.block(iron,side*.541,.022,-1.78,.081,.085,1.28)
   b.block(iron,side*.541,1.045,-1.406,.056,.032,.17)
   for(let k=0;k<2;k++){
     const x=side*(.69+k*.077)
     rod(room,[x-.036,1.08,-1.39],[x+.036,1.08,-1.39],.222,rubber)
     rod(room,[x-.038,1.08,-1.39],[x+.038,1.08,-1.39],.054,brass)
     for(let r of [.16,.208])tor(room,r,.004,brass,x-side*.037,1.08,-1.39).rotation.y=PI/2
   }
   // Dumbbells in two long tiers on either side of the rack.
   for(let level of [.53,.85]){
     back.block(iron,side*2.22,level,-1.91,2.21,.065,.41)
     for(let k=0;k<7;k++){
       let x=side*(1.34+k*.3)
       back.cylinder(0xb8aca0,x,level+.11,-1.91,.019,.34,.019,0,PI/2)
       for(let z of [-1.78,-2.04])back.cylinder(0x161d1a,x,level+.11,z,.095,.096,.095,0,PI/2)
     }
   }
   for(let x of [1.32,3.17])back.block(iron,side*x,.41,-1.91,.082,.86,.13)
 }
 b.block(iron,0,2.16,-1.49,1.08,.061,.061)
 b.shine(0xffedc2,0,2.12,-1.49,1.04,.01,.038)
 rod(room,[-1.07,1.08,-1.39],[1.07,1.08,-1.39],.017,steel)
 for(let s of [-1,1]){
   rod(room,[s*.641,1.08,-1.39],[s*1.07,1.08,-1.39],.025,steel)
   for(let x of [.17,.41,.825])b.cylinder(gold,s*x,1.08,-1.39,.027,.016,.027,0,0,PI/2)
 }
 // Inclined leather bench, with a pivot and support underneath.
 box(room,.317,.767,.082,.035,rubber,.015,.772,-1.683).rotation.x=-.41
 box(room,.331,.071,.372,.031,rubber,.015,.417,-1.303)
 b.block(iron,.015,.17,-1.5,.083,.385,.09)
 b.block(iron,.015,.023,-1.5,.63,.09,.1)
 rod(room,[.015,.12,-1.52],[.015,.848,-1.794],.028,steel)
 back.finish()
 b.finish()
 // Present the plate faces in portrait as well as landscape.
 room.rotation.y=-.61
 room.position.set(.45+1.58*sin(room.rotation.y),0,-1.44+1.58*cos(room.rotation.y))
}

function yoga(room,{box,rod,tor,mat}){
 const b=batch(room), oak=0xb78a5e
 b.block(0xdfbd93,0,1.74,-2.77,9.6,3.55,.1)
 for(let k=-28;k<=28;k++)b.block(k%3?0xc89662:oak,.13*k,-.034,-2,.128,.026,2.42)
 for(let side of [-1,1]){
   for(let j=0;j<24;j++)b.block(j%2?0xb27a4b:0xc69258,side*(1.07+j*.061),1.48,-2.676,.038,3,.09)
   b.shine(0xffde9f,side*1.025,1.48,-2.66,.019,3,.025)
 }
 // Recessed round mirror, brass edge, and a warm cove light.
 const brass=mat(0xbb8752,.58,.34), jade=mat(0x538177,0,.8), cork=mat(0xc28953,0,.81)
 const light=new T.MeshBasicMaterial({color:0xffe7b4})
 tor(room,.825,.018,light,0,1.41,-2.677)
 tor(room,.793,.021,brass,0,1.41,-2.662)
 mesh(room,new T.CircleGeometry(.788,96),mat(0xb4cabe,.47,.22),0,1.41,-2.66)
 for(let side of [-1,1]){
   const x=side*.901,y=side>0?1.66:1.96
   b.cylinder(0x543d27,x,(3.6+y)/2,-1.85,.006,3.6-y,.006)
   b.cylinder(0xa57847,x,y+.118,-1.85,.044,.054,.044)
   mesh(room,new T.SphereGeometry(.124,24,16),light,x,y,-1.85)
 }
 // Rolled mats in the open cubbies, with each spiral facing the viewer.
 const colors=[jade,mat(0xd2b792),mat(0x89a998)]
 for(let y of [.02,.295,.57,.845,1.12])b.block(oak,.493,y,-2.012,.697,.033,.694)
 for(let x of [.16,.826])b.block(0x90613e,x,.57,-2.012,.032,1.14,.694)
 for(let k=0;k<12;k++){
   const x=.284+k%3*.209,y=.133+Math.floor(k/3)*.275
   rod(room,[x,y,-2.311],[x,y,-1.635],.096,colors[(k+Math.floor(k/3))%3])
   for(let r of [.018,.043,.066,.089])tor(room,r,.003,cork,x,y,-1.632)
   b.cylinder(0x493b32,x,y,-1.632,.018,.004,.018,0,PI/2)
 }
 for(let k=0;k<2;k++)box(room,.24,.082,.146,.012,cork,.465,1.178+k*.083,-1.795).rotation.y=.14-k*.25
 for(let j=-2;j<3;j++){
   box(room,.61,.006,1.76,.003,jade,-.24+j*1.24,-.018,-1.643)
   rod(room,[-.544+j*1.24,.043,-.869],[.064+j*1.24,.043,-.869],.063,jade)
 }
 const rand=random(159)
 rod(room,[-.76,-.018,-1.92],[-.76,.475,-1.92],.16,mat(0xc17748),.21)
 for(let k=0;k<23;k++){
   const yaw=rand()*PI*2, tilt=.25+rand()*.84
   const x=-.76+.56*sin(yaw)*sin(tilt),z=-1.92+.56*cos(yaw)*sin(tilt),y=1.49-.56*tilt+rand()*.29
   rod(room,[-.76,.44,-1.92],[x,y,z],.006,jade)
   b.ball(k%2?0x426243:0x648358,x,y,z,.095,.38,.035,yaw+.66,tilt)
 }
 b.finish()
}

function office(room){
 const b=batch(room)
 const ash=0x372e2a, bronze=0xb98a4d
 b.block(0x39524f,0,1.6,-2.77,9.6,3.4,.1)
 for(let i=-24;i<=24;i++){
   b.block(Math.abs(i)<6?0x95755c:ash,i*.094,1.44,-2.68,.085,2.9,.063)
   if(i%6===0)b.shine(0xffdfa0,i*.094,1.44,-2.61,.014,2.9,.032)
 }
 b.block(0x987150,0,.48,-1.78,2.14,.96,.66)
 for(let k=0;k<58;k++)b.block(ash,k*.036-1.026,.48,-1.432,.023,.95,.045)
 b.block(0xe5d6bc,0,.982,-1.78,2.22,.056,.72)
 b.shine(0xffdd9c,0,.94,-1.4,2.14,.012,.01)
 for(let x of [-.552,.552]){
   b.block(bronze,x,1.09,-1.8,.04,.162,.046)
   b.block(0x242729,x,1.246,-1.8,.464,.267,.027)
   b.cylinder(bronze,x,2.52,-1.84,.006,1.22,.006)
   b.cylinder(0x343833,x,1.91,-1.84,.088,.14,.13)
   b.shine(0xffdfa4,x,1.833,-1.84,.19,.014,.19)
 }
 b.finish()
}
// All alternate stops face the same outdoor paving as the apartment.
// Everything used for tasting stays in front of the closed storefront.
function storefront(face,studio,tools,work=false){
 const {mat,rod,box}=tools
 const indoor=group(face,0,.049,-3.10)
 if(work)office(indoor)
 else if(studio)yoga(indoor,tools)
 else training(indoor,tools)
 const trim=work?0x805931:studio?0x94683e:0x202d2e
 const stone=work?0xc6b99d:studio?0xe1c6a5:0x55625e
 const bronze=mat(studio?0xbc814b:0xd3af75,.78,.28)
 const front=group(face,.365,0,-3.18)
 const b=batch(front)
 b.block(stone,0,1.17,-.049,.036,2.39,.12)
 b.block(trim,0,2.4,-.05,6.88,.15,.16)
 b.block(stone,0,2.72,-.16,10.65,.53,.4)
 b.block(trim,0,2.45,.285,4.82,.073,.72)
 b.shine(0xffda94,0,2.405,.55,4.7,.009,.023)
 b.block(0xb8a997,0,-.02,-1.37,7.2,.075,2.8)
 b.block(0xcdbca6,0,-.005,.091,2.06,.047,.143)
 b.block(0x433e31,0,-.023,.49,1.52,.012,.62)
 for(let i=-17;i<=17;i++)b.block(0x6c5d44,i*.042,-.016,.49,.005,.003,.606)
 for(let i=0;i<4;i++){
   // Sunlit approach slabs between the public walk and the door sill.
   b.block(i%2?0xceb58c:0xd3bb94,-.365,-.034,1.058+i*.392,4.29,.032,.384)
 }
 for(const side of [-1,1]){
   const edge=side>0?5.13:5.86
   b.block(stone,side*(3.34+edge)*.5,1.232,-.085,edge-3.34,2.53,.21)
 }
 const pane=new T.MeshStandardMaterial({color:studio?0x619595:0x598496,transparent:true,opacity:.61,
   metalness:.56,roughness:.09,depthWrite:false,envMapIntensity:1.32})
 const glazing=mesh(front,new T.PlaneGeometry(6.8,2.34),pane,0,1.18,-.046)
 glazing.userData.stock="portal"
 glazing.renderOrder=1
 const rand=random(studio?1546:422)
 for(const side of [-1,1]){
   const x=side*.126
   b.block(trim,side*.447,.091,-.035,.884,.16,.092)
   b.block(trim,side*.028,1.18,-.024,.044,2.34,.067)
   for(const j of [.891,1.84,2.69,3.32]){
     b.block(trim,side*j,1.18,-.033,.071,2.34,.13)
     b.block(0xb89e73,side*j,1.18,.035,.013,2.34,.008)
   }
   rod(front,[x,.458,.062],[x,1.199,.062],.019,bronze)
   for(let y of [.542,1.115])rod(front,[x,y,-.046],[x,y,.062],.012,bronze)
   for(let j of [.215,1.1,2.09])b.block(0xbda083,.84*side,j,.012,.096,.15,.03)
   b.block(stone,side*2.65,1.19,.02,.811,2.46,.335)
   for(let j=-4;j<5;j++)b.block(trim,side*2.65+j*.088,1.18,.196,.019,2.39,.023)
   // Street planters, tall leaf blades and a low hedge outside the doors.
   const px=side*1.422
   box(front,1.015,.496,.47,.021,mat(stone),px,.22,.344)
   b.block(0x473a25,px,.469,.344,.98,.009,.435)
   for(let j=0;j<29;j++){
     b.ball(j%3?0x617737:0x364c29,px+rand()*.87-.435,.54+rand()*.132,.33+rand()*.23-.118,.111,.16,.099,0,.13,j*.91)
   }
   for(let j=0;j<25;j++){
     const x=px+.35*(rand()-.5),dy=.47+rand()*.52
     const a=rand()*PI*2, lean=.18+rand()*.83
     b.ball([0x2f5936,0x719047,0x536e34][j%3],x+sin(a)*lean*.37,.49+dy*.49,.371+cos(a)*.132,.062,dy*.59,.021,a+.72,lean)
   }
 }
 b.finish()
 // Raised lettering on each entrance, drawn into a texture to keep the
 // sign in perspective as the entire facade turns.
 const c=document.createElement('canvas')
 c.width=1536;c.height=272
 const ctx=c.getContext('2d')
 ctx.fillStyle=studio?'#274b40':'#152722'
 ctx.fillRect(0,0,c.width,c.height)
 ctx.strokeStyle='#c8a678';ctx.lineWidth=5;ctx.strokeRect(16,16,1504,240)
 ctx.fillStyle='#fff3d3';ctx.textBaseline='middle';ctx.textAlign='center'
 ctx.font=studio?'142px Georgia,serif':'bold 134px Arial,sans-serif'
 ctx.fillText(work?'O F F I C E':studio?'Y O G A   S T U D I O':'G Y M',768,146)
 const sign=new T.CanvasTexture(c)
 sign.colorSpace=T.SRGBColorSpace
 sign.anisotropy=4
 const width=work?.564:studio?.607:.447
 box(front,width+.009,width*.177+.009,.031,.003,bronze,-.492,.903,.029)
 mesh(front,new T.PlaneGeometry(width,width*.177),new T.MeshBasicMaterial({map:sign}),-.492,.903,.045)
}

export function buildPlaces(rig,tools){
 const curb=rig.roots.arrival.root
 const set=group(curb)
 set.add(...curb.children.filter(o=>o!==set))
 const rooms=[group(set),group(set)]
 rooms[0].rotation.y=sector
 rooms[1].rotation.y=-sector
 rooms.forEach((face,i)=>storefront(face,i===1&&!location.search.includes("gym-office"),tools,location.search.includes("office")&&i===(location.search.includes("gym-office")?1:0)))
 const turn=rig.turn=createTurn()
 rig.placeScene=active=>{
   const angle=active?turn.angle:0
   set.rotation.y=angle
   rooms.forEach(room=>room.visible=active&&cos(angle+room.rotation.y)>-.5+1e-6)
   // The truck belongs to the street. Clear it along the curb before
   // the indoor walls travel past the worktop, never across the lens.
   if(active)rig.truck.position.x+=6*ramp(1-cos(angle),0,.22)
 }
 rig.placeScene(false)
}
