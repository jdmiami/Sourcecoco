import * as T from 'three'
import {mesh, V, PI, sin, cos, ramp} from './scenery.js'
import {nest,padTop,padLoad,trayFloor} from './physics.js'

// Fitted natural canvas over a compressible insert, edged with a welt.
export function cushion(tray,{box,mat}){
 const fabric=mat(0xc7ad7b,0,.93)
 fabric.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 flax;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nflax=position;')
  s.fragmentShader='varying vec3 flax;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    vec2 thread=flax.xz*5350.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=.98+.05*weave.x+.052*weave.y+.03*sin(490.*flax.z);
  `)
 }
 box(tray,.339,.049,.374,.011,fabric,0,trayFloor+.0245,0)
 const side=45
 const top=new T.PlaneGeometry(.341,.375,side,side)
 top.rotateX(-PI/2)
 const p=top.attributes.position
 const base=[],weights=[]
 for(let k=0;k<p.count;k++){
   const x=p.getX(k),z=p.getZ(k)
   const edge=Math.max(Math.abs(x/.1705),Math.abs(z/.1875))
   base.push(padTop-.038*edge**12-.002*sin(137*x+17*z)*cos(102*z)*edge**2)

 }
 const cover=mesh(tray,top,fabric)
 cover.receiveShadow=true
 const points=[]
 for(let i=0;i<64;i++){
   const theta=i*PI/32
   const corner=u=>Math.sign(u)*Math.abs(u)**.22
   points.push(V(.169*corner(cos(theta)),padTop-.028,.186*corner(sin(theta))))
 }
 const welt=new T.CatmullRomCurve3(points,true)
 mesh(tray,new T.TubeGeometry(welt,112,.0031,6,true),mat(0xb88f54))
 const load=Array(9).fill(0)
 let dirty=true,slots=nest,large=null
 const tint=new T.BufferAttribute(new Float32Array(p.count*3).fill(1),3)
 fabric.vertexColors=true
 top.setAttribute('color',tint)
 const inset=tray.children.find(o=>o.material===fabric&&o!==cover)
 inset.material=mat(0xc7ad7b,0,.93)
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
      const value=Math.max(.12,1.-depth*78.)
      tint.setXYZ(k,value,value,value)
    }
    tint.needsUpdate=p.needsUpdate=true
    top.computeVertexNormals()
    dirty=false
   }
 }
}
