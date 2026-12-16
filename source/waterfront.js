import {palmRow} from './grove.js'
import * as T from 'three'
import {group,mesh,batch,random,material,PI,sin,cos} from './scenery.js'

// One filtered glazing surface per facade. Mullions, blinds and reflected
// sky live in the same texel, so a distant frame cannot fight its glass.
function glazing(index){
 const c=document.createElement('canvas')
 c.width=512;c.height=1024
 const g=c.getContext('2d'),rand=random(145+index)
 const panel=['#467983','#649495','#788d9a','#508086'][index]
 const sky=g.createLinearGradient(0,0,115,1024)
 sky.addColorStop(0,'#aacdd0');sky.addColorStop(.31,panel)
 sky.addColorStop(.79,'#385762');sky.addColorStop(1,'#c79f79')
 g.fillStyle=sky;g.fillRect(0,0,512,1024)
 for(let i=0;i<12;i++){
   g.fillStyle='rgba(24,49,55,.18)'
   g.fillRect(rand()*512,280+rand()*520,rand()*87+28,755)
 }
 for(let row=0;row<16;row++){
   const y=row*64
   for(let j=0;j<8;j++){
     const x=j*64,r=rand()
     g.fillStyle=r<.13?'rgba(255,216,153,.55)':r<.42?'rgba(33,60,66,.29)':'rgba(225,254,252,.09)'
     g.fillRect(x,y,64,64)
     if(rand()<.38){
       g.fillStyle='rgba(244,237,217,.35)'
       g.fillRect(x,y,64,rand()*31+9)
     }
     g.fillStyle='rgba(23,48,50,.8)';g.fillRect(x,y,4,64)
     g.fillStyle='rgba(223,255,247,.42)';g.fillRect(x+4,y,2,64)
   }
   g.fillStyle='#274955';g.fillRect(0,y,512,6)
   g.fillStyle='rgba(249,242,214,.71)';g.fillRect(0,y+59,512,5)
   if(index!==2){
     g.fillStyle='rgba(33,83,96,.57)';g.fillRect(0,y+40,512,19)
     g.fillStyle='#cae0d7';g.fillRect(0,y+39,512,2)
   }
 }
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshStandardMaterial({map,roughness:.19,metalness:.44,envMapIntensity:1.23})
}
// A chine hull with a raked bow and a cabin built in alternating solid
// and glazed bands. Adjacent rings meet at their edges, never overlap.
function launch(parent,style){
 const boat=group(parent),trim=batch(boat)
 const ivory=material(0xfff8e5,.31,.11),navy=material(style?0x163749:0x245355,.24,.19)
 const smoked=material(0x305866,.165,.29)
 function band(a,b,mat){
   const pos=[],idx=[]
   for(const [y,w,front,back] of [a,b]){
     for(let i=0;i<32;i++){
       const t=i*PI/16,k=cos(t)
       pos.push(w*sin(t)*(1+.28*k),y,k>0?back*k:front*k)
     }
   }
   for(let j=0;j<32;j++){
     const next=(j+1)%32
     idx.push(j,next,j+32,j+32,next,next+32)
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
   mesh(boat,geo,mat)
 }
 const rings=[[-.31,1.16,4.43,4.3],[.21,1.36,5.17,4.65],[.28,1.387,5.28,4.69],[.89,1.49,5.72,4.78],[.96,1.502,5.8,4.8],[1.02,1.48,5.72,4.75],[1.08,0,0,0]]
 rings.slice(1).forEach((r,i)=>band(rings[i],r,[navy,ivory,ivory,navy,ivory,ivory][i]))
 const cabin=[[1.025,1.27,3.39,3.13],[1.35,1.237,2.87,2.87],[2.09,1.053,1.49,2.18],[2.18,1.16,1.63,2.34],[2.24,0,0,0]]
 cabin.slice(1).forEach((r,i)=>band(cabin[i],r,i===1?smoked:ivory))
 for(const side of [-1,1]){
   for(const z of [-.88,.83])trim.block(0xece7d7,side*(1.08+.14*z),1.717,z,.11,.78,.101,0,.24,side*.28)
   for(let j=-2;j<=2;j++)trim.cylinder(0xd2dfd7,side*1.39,1.26,j*.89,.022,.466,.022)
   trim.block(0xf7eacd,side*1.39,1.49,0,.046,.038,3.68)
   for(let j=-1;j<=1;j++)trim.ball(0x162732,side*(1.436+j*.053),.63,j*.61,.069,.097,.157)
 }
 // Flying bridge, stainless rails, rub strakes and a teak swim platform.
 for(const s of [-1,1]){
   for(let j=0;j<9;j++){
     const z=(j-4)*.93
     const x=1.49*Math.sqrt(1-(z/5.15)**2)*(1+.28*z/5.15)
     trim.cylinder(0xacc3c5,s*x,1.272,z,.017,.49,.017)
     if(j>0){
       const prev=z-.93,px=1.49*Math.sqrt(1-(prev/5.15)**2)*(1+.28*prev/5.15)
       trim.block(0xe8ebe2,s*(x+px)*.5,1.516,z-.465,.032,.032,Math.hypot(x-px,.93)+.03,s*Math.atan2(x-px,.93))
     }
   }
   trim.block(0xfcf4e0,.69*s,2.41,.86,.081,.6,.173,0,.36)
   trim.cylinder(0x94b1b0,.67*s,2.412,-.85,.026,.51,.026)
   trim.block(0x192e36,.58*s,2.36,-1.15,.4,.242,.061,0,-.33)
 }
 trim.block(0xfff6e7,0,2.67,.12,1.87,.087,2.49)
 trim.block(0x9c6646,0,.20,4.83,1.68,.11,.49)
 trim.cylinder(0xf7eed9,0,2.55,.46,.066,.78,.11)
 trim.cylinder(0xe6eae1,0,2.96,.46,.319,.19,.319)
 trim.cylinder(0x506868,0,3.25,1.18,.012,2.15,.036)
 trim.shine(0xffdfad,0,4.33,1.18,.064,.09,.064)
 trim.finish()
 return boat
}
export function waterfront(skyline,clock){
 const rng=random(473)
 const mats=[0,1,2,3].map(glazing)
 for(const mat of mats)mat.userData.stock='tower'
 const city=batch(skyline)
 // Space the blocks by their actual parcel widths. Near and far rows are
 // disjoint in both the travel direction and at the corner of the bay.
 const blocks=group(skyline),ledges=batch(blocks)
 const towers=mats.map(()=>[]),trees=[]
 for(let i=-12;i<=12;i++){
   const parcel=(i+20)%10
   if(parcel===5||parcel===9)continue
   const w=6.3+1.52*sin(parcel*4.3),d=6.35+.97*cos(1.71*parcel)
   const x=-37-3.3*cos(4.12*parcel),z=i*8.4,h=9.4+18*(.52+.46*cos(parcel*7))
   const trim=parcel%2?0xffefd7:0xcbd4ca
   // Real fins, slab returns and balcony glass break the tower reflections.
   for(let level=1;level<16;level++){
     const y=-1+h*level/16,facex=x+w*.5
     ledges.block(trim,facex+.11,y,z,.24,.051,d+.13)
     if((level+parcel)%3===0){
       ledges.block(trim,facex+.36,y,z,.78,.088,d*.93)
       ledges.block(0x416575,facex+.736,y+.292,z,.038,.491,d*.93)
       ledges.block(0xc3cebd,facex+.736,y+.547,z,.052,.031,d*.93)
     }
   }
   for(let n=1;n<8;n++)ledges.block(0x445659,x+w*.5+.023,h/2-1,z+d*(n/8-.5),.057,h,.037)
   towers[parcel%4].push([x,h/2-1,z,w,h,d])
   ledges.block(trim,x,h-.9,z,w+.56,.20,d+.56)
   ledges.block(0x869398,x,h-.41,z,w*.62,.78,d*.49)
   for(let k=1;k<16;k+=parcel%4===2?4:2)ledges.block(trim,x,h*k/16-1,z,w+.43,.118,d+.43)
   for(const s of [-1,1])ledges.block(trim,x+w*.5+.066,h*.5-1,z+s*(d*.5-.28),.13,h,.25)
   ledges.block(0x30484b,x,.12,z,w+.85,2.24,d+.86)
   ledges.block(trim,x,1.26,z,w+1.24,.19,d+1.05)
   for(let j=-2;j<=2;j++)ledges.block(trim,x+w/2+.51,.25,z+j*d*.222,.18,2.1,.18)
   if(parcel%2)trees.push([-29.88,-.62,z+1.77,3.8+.51*cos(parcel),.84,parcel])
 }
 for(let i=-7;i<8;i++){
   const h=4+rng()**1.6*32
   city.block(0x72918c,i*7.1,h*.5-.98,-86,6.3,h,6.47)
 }
 for(const [i,items] of towers.entries()){
   const obj=new T.InstancedMesh(new T.BoxGeometry(),mats[i],items.length)
   items.forEach(([x,y,z,w,h,d],j)=>obj.setMatrixAt(j,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)))
   blocks.add(obj)
 }
 ledges.finish();palmRow(blocks,trees)
 city.block(0xab926d,-29,-.83,-12,.77,.45,153)
 for(let j=-18;j<=12;j++){
   city.cylinder(0x78553f,-28.14,-.44,4*j,.113,1.37,.14)
   city.cylinder(0xffebd4,-28.14,.31,4*j,.129,.14,.129)
 }
 city.finish()
 const bay=mesh(skyline,new T.PlaneGeometry(89,195),new T.ShaderMaterial({
   uniforms:{clock,shift:{value:0}},
   vertexShader:`varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 p; uniform float clock,shift;
   void main(){
     vec2 v=p+vec2(0.,shift);
     float swell=sin(dot(v,vec2(.72,.42))+clock*.69)+.51*sin(dot(v,vec2(-1.21,.17))-clock*.84);
     float wake=sin(v.x*6.1+v.y*1.48+clock*1.66+swell)+.41*sin(13.*v.x-2.4*v.y-clock*1.24+swell);
     float flutter=sin(v.x*27.14+3.4*v.y+.57*clock+3.*wake);
     float ripple=.19*swell+.38*wake+.17*flutter;
     float band=smoothstep(.23,.94,sin(v.y*.592+swell*.44+ripple)*.7+.39);
     vec3 water=mix(vec3(.015,.103,.133),vec3(.149,.352,.38),clamp(.6+ripple*.66-.35*band,0.,1.));
     vec3 reflected=mix(vec3(.16,.24,.253),vec3(.88,.724,.543),smoothstep(.06,.87,ripple+.27*swell));
     float glint=smoothstep(.63,.94,ripple)*(.68+.32*sin(v.y*6.));
     gl_FragColor=vec4(mix(water,reflected,.29)+vec3(1.,.82,.56)*glint,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`
 }),-56,-1.004,-19)
 bay.userData.stock='lagoon'
 bay.rotation.x=-PI*.5
 const boats=[]
 for(let k=-3;k<=3;k++){
   const j=(k+4)%2
   const boat=launch(skyline,j)
   boats.push({boat,j,k})
 }
 return (offset,phase)=>{
   // A fixed shore, with floating craft spaced a block apart. Exactly
   // one physical wave cycle per 100 camera samples.
   blocks.position.z=1.14*sin(phase-.17)
   bay.material.uniforms.shift.value=offset
   for(const {boat,j,k} of boats){
     boat.position.set(-17.25-j*6.22,-1.004+.056*sin(phase+j),offset%24+k*12-11)
     boat.rotation.set(.016*cos(phase*2+j),j?PI-.19:.16,.025*sin(phase))
   }
 }
}
