import * as T from 'three'
import {mesh, V, PI, sin, cos, ramp} from './scenery.js'
import {nest,padTop,padLoad,trayFloor} from './physics.js'

// Fitted natural canvas over a compressible insert, edged with a welt.
export function cushion(tray,{box,mat}){
 const fabric=mat(0xb8a788,0,.93)
 fabric.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 flax;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nflax=position;')
  s.fragmentShader='varying vec3 flax;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    float coarse=sin(112.*flax.z+3.*sin(24.*flax.x));
    float hem=smoothstep(.00008,.00035,abs(abs(flax.x)-.139));
    float trim=smoothstep(.001,.00165,abs(abs(flax.x)-.14))*smoothstep(.0006,.0011,abs(abs(flax.x)-.145));
    diffuseColor.rgb*=mix(vec3(.18,.31,.22),vec3(1.),trim)*(.982+.024*coarse);
    vec2 thread=flax.xz*5220.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=1.+(.19*weave.x+.16*weave.y)*(1.-smoothstep(.65,3.,length(fwidth(thread))))+.037*sin(490.*flax.z);
  `)
 }
 box(tray,.316,.049,.35,.023,fabric,0,trayFloor+.0245,0)
 const side=90
 const top=new T.PlaneGeometry(.341,.375,side,side)
 top.rotateX(-PI/2)
 const p=top.attributes.position
 const base=[],weights=[]
 for(let k=0;k<p.count;k++){
   const x=p.getX(k),z=p.getZ(k)
   const edge=Math.max(Math.abs(x/.1705),Math.abs(z/.1875))
   const round=1-.125*Math.abs(x/.1705*z/.1875)**4
   p.setX(k,x*round);p.setZ(k,z*round)
   const crease=sin(137*x+21*z)*cos(109*z)+.61*sin(381*x+60*z)*cos(319*z)
   base.push(padTop-.041*edge**14-.002*crease*edge**4)

 }
 const cover=mesh(tray,top,fabric)
 cover.receiveShadow=true
 const points=[]
 for(let i=0;i<64;i++){
   const theta=i*PI/32
   const corner=u=>Math.sign(u)*Math.abs(u)**.34
   points.push(V(.169*corner(cos(theta)),padTop-.034,.186*corner(sin(theta))))
 }
 const welt=new T.CatmullRomCurve3(points,true)
 mesh(tray,new T.TubeGeometry(welt,112,.0019,6,true),mat(0xb88f54))
 const load=Array(9).fill(0)
 let dirty=true,slots=nest,large=null
 const tint=new T.BufferAttribute(new Float32Array(p.count*3).fill(1),3)
 fabric.vertexColors=true
 top.setAttribute('color',tint)
 const inset=tray.children.find(o=>o.material===fabric&&o!==cover)
 inset.material=mat(0xb8a788,0,.93)
 return {
   configure(points){slots=points},
   resize(extended){
    if(large===extended)return
    large=extended
    const sx=large?1.28:1,sz=large?1.55:1
    weights.length=0
    for(let k=0;k<p.count;k++){
      const x=p.getX(k)*sx,z=p.getZ(k)*sz
      weights.push(slots.slice(0,large?9:3).map(([a,b])=>Math.exp(-((x-a)**2+(z-b)**2)/.0028)))
    }
    dirty=true
   },
   press(i,dy){
     const amount=Math.min(.028,Math.max(0,padLoad-dy))
     if(Math.abs(load[i]-amount)>.00001)dirty=true
     load[i]=amount
   },
   update(){
    if(!dirty)return
    for(let k=0;k<p.count;k++){
      const w=weights[k]
      let depth=0
      for(let i=0;i<w.length;i++)depth=Math.max(depth,w[i]*load[i])
      p.setY(k,base[k]-depth)
      const value=Math.max(.093,1.-depth*74.)
      tint.setXYZ(k,value,value,value)
    }
    tint.needsUpdate=p.needsUpdate=true
    top.computeVertexNormals()
    dirty=false
   }
 }
}
