import * as T from 'three'
import {V,random,sin,cos,PI} from './scenery.js'

// Offset the bottom petal layer as a whole, maintaining thickness. In the
// cut GLB the skin flares upward along a narrow rim around the trimmed crown.
export function seatPetals(geometry,round=false){
 const g=geometry.clone(),p=g.attributes.position
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z)
   const band=Math.max(0,Math.min(1,(r-.014)/.006))
   const offset=round?(-.007*(r/.035)**2):.0004+.0006*band
   const floor=round?offset:offset+.0015*band
   p.setY(i,Math.max(floor,y+offset+(round?.004:.006)*band))
 }
 g.computeVertexNormals()
 return g
}
// Interlaced fibre bundles wound in opposite directions on the upper trunk.
export function sheath(curve,parts,sweep){
 const rng=random(412)
 for(const sign of [-1,1])for(let i=0;i<48;i++){
   const path=[],phase=2*PI*(i+.4*rng())/48
   const run=.71+.05*rng()
   for(let j=0;j<=27;j++){
     const f=j/27,center=curve.getPointAt(run+.236*f)
     const a=phase+sign*2.35*f
     const r=.093+.008*sin(f*PI)+.0017*sign*cos(48*a)+.0014*rng()
     path.push(center.add(V(cos(a)*r,0,sin(a)*r)))
   }
   sweep(parts,path,.0013+.0017*rng(),.0012,[0x98642e,0xc2914c,0x734220,0x986936][i%4],32,.56,4)
 }
}
// Axial deflection from the loss of each fruit. Superpose step responses
// using the mass remaining at release, with a lighter unladen branch.
export function unload(mass,lost,age){
 if(age<0)return 0
 const k=3000,damping=.23,w=Math.sqrt(k/(.48+Math.max(0,mass-lost)))
 const d=w*Math.sqrt(1-damping*damping)
 return lost*9.81/k*(1-Math.exp(-damping*w*age)*(cos(d*age)+damping*w/d*sin(d*age)))
}
// Living inner whorl, fading to dry tips at different rates on each sepal.
export function flowerMaterial(n=0,green=new T.Color(0x899637)){
 const m=new T.MeshStandardMaterial({roughness:.71,side:T.DoubleSide})
 m.onBeforeCompile=shader=>{
   shader.uniforms.husk={value:green}
   shader.uniforms.ripeness={value:[.27,.68,.19,.49,.91,.38,.56,.14,.77][n%9]}
   shader.vertexShader='varying vec3 bract;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nbract=position;')
   shader.fragmentShader='uniform float ripeness;uniform vec3 husk;varying vec3 bract;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
     float a=atan(bract.z,bract.x), r=length(bract.xz);
     float veins=.5+.27*sin(81.*a+390.*r)+.16*sin(177.*a-210.*r)+.07*sin(a*363.);
     float layer=sin(a*3.+bract.y*262.);
     float edge=r*27.-bract.y*10.+.115*layer+.07*sin(6.*a+3.*ripeness)+.11*veins;
     float dry=smoothstep(.62,1.09,edge+.72*ripeness);
     vec3 alive=mix(husk,vec3(.39,.31,.036),.43*smoothstep(.004,.031,r));
     vec3 old=mix(vec3(.23,.087,.022),vec3(.084,.025,.004),smoothstep(.71,1.1,edge));
     diffuseColor.rgb=mix(alive,old,dry)*(.68+.54*veins)*(.66+.34*smoothstep(.0,.006,bract.y));
   `)
 }
 return m
}
