// Outer planting block in the same local Mercator metres as the inner grove.
// The moving lens sees these crowns from above. Use folded, tapered blades
// with tooth-like ends and the same phyllotaxis as the detailed orchard.
import * as T from 'three'
import {instances,group,mesh,random,PI,sin,cos} from './scenery.js'

export function acreage(farm,floor,terrain,shadeMap,rows,canopy,leaves){
 const outer=group(farm)
 const seeded=random(6902)
 const blade=[],tints=[]
 function tri(a,b,c,tone,lum){
   blade.push(...a,...b,...c)
   for(const m of [.74,1,.82])tints.push(...tone.clone().multiplyScalar(lum*m).toArray())
 }
 for(let i=0;i<22;i++){
   const a=2.39996*i,age=i/22
   const span=(2.23-1.8*age**3)*(.83+.34*seeded())
   const tint=new T.Color([0x515939,0x323d22,0x5d6739,0x414929][i%4])
   const pt=(t,w)=>[span*t*cos(a)-w*sin(a),span*t*(.68+age*.99-1.06*t),span*t*sin(a)+w*cos(a)]
   for(let j=0;j<4;j++){
     const l=j/4,r=l+.25
     for(const sign of [-1,1]){
       const p=pt(l,sign*(.16+.31*sin(l*PI))),q=pt(r,sign*(.21+.23*sin(r*PI)))
       p[1]-=.19;q[1]-=.26
       tri(pt(l,0),pt(r,0),p,tint,sign===1?.66:1.07)
       tri(pt(r,0),q,p,tint,.79)
     }
   }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(blade,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 const crowns=[],shades=[],inner=[]
 const gaps=Array.from({length:86},(_,i)=>(i-36)*5.15-1.21)
 for(const base of gaps)for(let j=-20;j<=22;j++){
   const x=base+.4*(seeded()-.5)+j*.016,z=j*5-.72+.54*(seeded()-.5)
   if(Math.abs(base)<29&&j>=-8&&j<=8)continue
   if(x>0&&Math.abs(z-2.3)<3.7)continue
   if(z>103&&x>154||seeded()<.012)continue
   const h=2.32+seeded()*1.06,s=1.02+seeded()*.21
   const tone=new T.Color(0xfff6e8).multiplyScalar(.88+seeded()*.32)
   crowns.push([tone,x,h+floor,z,s,s,s,seeded()*2*PI])
   shades.push([0xffffff,x+1.14,floor+.025,z+.82,5.25*s,5.25*s,1,0,-PI/2])
 }
 if(globalThis.trace)instances(outer,canopy,leaves,crowns)
 else instances(outer,geo,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}),crowns)
 instances(outer,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:shadeMap,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-7}),shades)
 // Use the registered ground tile at a broad mip level. The low frequencies
 // retain photographed changes in soil, light and irrigation across the lot.
 for(const [x,y,z,h,k,angle] of [...rows,[-1.21,floor,-.72,2.3,1,0]]){
   const s=k*(.91+seeded()*.17)
   inner.push([0xdde6df,x,y+h+.03,z,s,s,s,angle])
 }
 const innerMat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false})
 outer.userData.aerial=innerMat
 if(!globalThis.trace)instances(outer,geo,innerMat,inner)
 const mat=new T.ShaderMaterial({
   uniforms:{aerial:{value:terrain.groves},grass:{value:terrain.meadow}},
   vertexShader:`varying vec2 metres;
    void main(){vec4 p=modelMatrix*vec4(position,1.);metres=p.xz;
    gl_Position=projectionMatrix*viewMatrix*p;}`,
   fragmentShader:`varying vec2 metres;
    uniform sampler2D aerial,grass;
    void main(){
     vec2 p=metres;
     vec3 survey=textureLod(aerial,.5+p*vec2(1.,-1.)/480.,4.2).rgb;
     vec3 noise=texture2D(grass,p*.18).rgb;
     float ridges=cos(6.283*(p.x-1.1)/8.57);
     vec3 soil=vec3(.152,.148,.098)+vec3(.32,.36,.18)*(survey.g-.23);
     soil*=.81+noise.g*1.43+.11*ridges;
     vec3 verge=vec3(.077,.054,.034)*(.87+noise.g*1.21);
     float roadY=2.21+.66*sin(p.x*.036);
     soil=mix(soil,verge,smoothstep(23.,28.,p.x)*(1.-smoothstep(1.6,2.63,abs(p.y-roadY))));
     gl_FragColor=vec4(soil,1.);
     #include <colorspace_fragment>
    }`
 })
 const earth=mesh(outer,new T.PlaneGeometry(460,232),mat,34,floor-.016,4)
 earth.userData.stock='acreage'
 earth.visible=!globalThis.trace
 earth.rotation.x=-PI/2
 return outer
}
