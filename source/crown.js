import crowns from './calyx.json'
import {sheath,unload} from './botany.js'
// Positions fitted under a single-view size prior, from the central,
// lateral and immature clusters in JfBohol7038naturefvf_39.JPG.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {axes,neck,stubLength,flushCut,socket,depth,releaseRotation} from './stroke.js'
import measured from './crown-layout.json'
import {V,mesh,material,group,random,sin,cos,PI,ramp,mix} from './scenery.js'
const points=measured.map(([x,y,z,s],id)=>[x,y,z,s*(1-.15*ramp(y,1.335,1.58))])
export const picking=[1,0,2,3,4,5,6,7,8,10,11,14,13,12,9,40,37,38,18,15,16,17,21,19,20,22,39,34,35,32,30,33,31,23,26,24]
export const inventory=points
export const axis=V(0,-.47,Math.sqrt(1-.47**2))
export const focus=V(0,1.352,-.06)
export function photo(x,y,z){
 const k=(1.75-z)/1200
 return V((x-572)*k,axis.z*(381-y)*k,.47*(381-y)*k).addScaledVector(axis,z).add(focus)
}
// Aim the abscission end back into the axil. The exposed end is the
// three-ridged blossom scar. Each nut has its own direction in the fan.
export function pose(n){
 const p=V(...points[n])
 const d=axes[n].d
 const rx=Math.asin(d.z),rz=Math.atan2(-d.x,d.y)
 return [p.x,p.y,p.z,rx,(n*2.399+PI)%(2*PI)-PI,rz]
}

// A tapered elliptical sweep for a petiole or the thin, dry branchlets.
// Broad petioles have pale raised edges and longitudinal fluting.
function sweep(parts,path,w,h,hex,steps=12,end=.06,edges=7){
 const spline=new T.CatmullRomCurve3(path)
 const frames=spline.computeFrenetFrames(steps,false)
 const pts=[],cols=[],idx=[],base=new T.Color(hex)
 for(let k=0;k<=steps;k++){
   const p=spline.getPointAt(k/steps),t=k/steps
   const radius=mix(1,end,t)*(.98+.05*sin(t*17))
   for(let j=0;j<edges;j++){
     const a=j*2*PI/edges
     pts.push(...p.clone().addScaledVector(frames.normals[k],w*cos(a)*radius).addScaledVector(frames.binormals[k],h*sin(a)*radius).toArray())
     const lum=(.52+.55*Math.sqrt(t))*(.74+.27*cos(a*2)+.05*sin(j*7.6))
     cols.push(...base.clone().multiplyScalar(lum).toArray())
     if(k>0){
       const i=(k-1)*edges+j,q=(k-1)*edges+(j+1)%edges
       idx.push(i,q,i+edges,i+edges,q,q+edges)
     }
   }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
 g.setIndex(idx);g.computeVertexNormals();parts.push(g)
 return spline
}
function palmBase(root){
 const parts=[],rng=random(6031)
 const axil=V(.025,1.601,-.464)
 const center=V(.035,1.363,-.439)
 // Fan of interlocking sheaths and the two yellow ribs below the fruit.
 const petioles=[
  [[555,474,-.26],[429,621,-.21],[323,835,-.13],[202,1161,-.08]],
  [[656,458,-.24],[728,617,-.19],[811,845,-.14],[934,1170,-.08]],
  [[694,432,-.32],[943,566,-.18],[1213,743,.02],[1412,994,.14]],
  [[383,513,-.54],[124,638,-.29],[-186,825,-.25],[-460,981,-.12]],
  [[506,328,-.39],[289,258,-.39],[105,266,-.32],[-183,307,-.21]],
  [[694,335,-.39],[928,94,-.17],[1087,-30,-.02],[1396,-177,.16]],
  [[670,284,-.31],[691,26,-.26],[654,-242,-.09],[558,-519,.09]],
  [[512,287,-.54],[283,89,-.44],[114,-69,-.41],[-20,-276,-.13]],
  [[737,402,-.45],[945,417,-.34],[1222,458,-.29],[1419,545,-.25]]
 ]
 for(const [i,row] of petioles.entries()){
   // The lower skirt departs on the back side of the trunk. Its free blade
   // and all leaflet tips stay behind the bark even at the lowest station.
   const path=i===0?[center,V(-.086,1.407,-.654),V(-.294,1.332,-.961),
     V(-.654,1.064,-1.198),V(-1.19,.198,-1.387)]:
     [i<4?center:axil,...row.map(v=>photo(...v))]
   const blade=sweep(parts,path,.046,i<4?.022:.031,[0xe0cb42,0xe2bd31,0xe2bb31,0x9e9538,0x84842e,0xa8b535,0xcdd14d,0x77872a,0x96a424][i],36,.15,14)
   for(let j=0;j<40;j++){
     const t=(i<2?.68+.31*j/40:.49+.50*j/40)
     if(i===4&&t<.45)continue
     const p=blade.getPoint(t)
     for(const sign of [-1,1]){
       const reach=(.22+.24*rng())*sign
       // Roll the inward pinnae behind the fruit's fall corridor.
       const inside=(i===0&&sign===1)||(i===1&&sign===-1)
       const dx=inside?reach*.34:i<2?reach:reach*.32
       const dz=i===0?reach*.67:i===4?-Math.abs(reach)*.5:inside?-.32:i<2?-.085:reach*.67
       const drop=(i<2?.41:.54)*(.72+.55*rng())
       const tip=p.clone().add(V(dx,-drop,dz))
       const mid=p.clone().add(V(dx*.67,-drop*.16,dz*.54))
       sweep(parts,[p,mid,tip],.013,.0016,[0x7e8b32,0x9b9d39,0x4d7725,0xa9a239][j%4],6,.03,4)
     }
   }
 }
 // Mature, fibrous leaf bases persist on the trunk around the bearing nodes.
 for(let i=0;i<34;i++){
   const a=i*2.4,x=cos(a),z=sin(a),low=1.19+.32*rng()
   if(z>.42)continue
   const p=V(.031+.139*x,low,-.47+.134*z)
   const tip=V(.029+x*(.24+.23*rng()),low+.17+.45*rng(),-.48+z*.27)
   const mid=p.clone().lerp(tip,.52).add(V(.066*x,.075,.03*z))
   sweep(parts,[p,mid,tip],.047,.013,[0x87542e,0x5a301a,0xac7644,0x55351e][i%4],10,.03,9)
   for(let k=0;k<5;k++){
     const f=mid.clone().add(V(.055*(rng()-.5),.023*rng(),.03*rng()))
     sweep(parts,[p,f,f.clone().add(V(.06*x,-.07-rng()*.18,.025*z))],.0016,.001,0xab8254,6,.06,4)
   }
 }
 return parts
}
// Bearing stems fitted in millimetres. Start inside a leaf axil, bow out
// from the trunk, load the shoulder, then taper past the lowest husk.
const spines=[
 [[26,1610,-447],[39,1663.6,-338],[50,1684.2,-233],[46,1660.8,-139],[26,1582.4,-87],[13,1474,-62],[0,1359,-44],[-7,1231,-30],[-10,1094,-21]],
 [[56,1550,-463],[235,1570,-378],[345,1526,-236],[362,1441,-110],[340,1340,-38],[296,1197,-22],[274,1076,-18]],
 [[-25,1562,-462],[-225,1640,-474],[-376,1606,-433],[-451,1517,-366],[-461,1391,-314],[-438,1232,-268],[-420,1099,-229]],
 [[-23,1721,-456],[-95,1843,-391],[-161,1913,-285],[-216,1869,-201],[-235,1751,-151],[-224,1611,-142],[-212,1513,-140]],
 [[52,1597,-464],[317,1702,-411],[477,1694,-349],[572,1613,-335],[605,1487,-332],[604,1318,-298],[615,1081,-255]]
]
export function bearingStem(i){
 const curve=new T.CatmullRomCurve3(spines[i].map(v=>V(...v).multiplyScalar(.001)))
 const path=curve.getSpacedPoints(60)
 return {path,curve}
}
// Ordered nodes along each lateral, from the palm to the unladen tip.
// Each fruit is joined by a short side spur. No branch ends at the fruit.
export const runs=[
 [[5,1],[8,7,3],[4,6],[38,37,2,0]],
 [[36,9,12],[40,13],[10,14,11]],
 [[20,19,18],[39,15,16],[22,17,21]],
 [[26,23,24],[27,29,28,25]],
 [[30,31,33],[32,34,35]]
]
const families=runs.flatMap((branches,i)=>branches.map(ids=>({i,ids})))
const band=n=>families.find(f=>f.ids.includes(n)).i
// The fruit is on a short side joint. The lateral continues beyond that
// joint as a tapered flower spike, with old flower scars on the thin tip.
export function distalSpike(members,m,root,end,rng){
 const axis=end.clone().sub(root).normalize()
 const radial=end.clone().sub(m.center).normalize()
 const tangent=axis.clone().addScaledVector(radial,-radial.dot(axis)).normalize()
 const outward=V().crossVectors(radial,tangent).normalize()
 const length=.108+.106*rng(),sag=.042+.071*rng(),phase=6.28*rng()
 let best=[],value=-Infinity
 // Search the free angular sector once in the rest pose. Reject an
 // obstructed direction rather than bending a stem around a neighbour.
 for(let i=0;i<30;i++){
   const turn=(i%2?1:-1)*Math.ceil(i/2)*.206
   const dir=tangent.clone().applyAxisAngle(radial,turn).addScaledVector(radial,.23).normalize()
   const path=[end.clone()]
   for(let k=1;k<=18;k++){
     const f=k/18
     const p=end.clone().addScaledVector(dir,length*f)
     p.y-=sag*f*f
     p.addScaledVector(outward,.0035*f*sin(phase+19*f)+.0017*f*sin(42*f))
     if(members.some(o=>p.distanceToSquared(o.center)<(.071*o.size+.005)**2||p.distanceToSquared(o.cut)<.012**2))break
     path.push(p)
   }
   const score=path.length-1.2*Math.abs(turn)+dir.dot(axis)
   if(score>value){best=path;value=score}
   if(i>4&&best.length===19)break
 }
 return best
}
function flowerSpike(parts,path,seed,rng){
 if(path.length<3)return
 const n=Math.max(1,Math.floor(.28*path.length))
 const shoulder=path.slice(0,n+1)
 if(shoulder.length===2)shoulder.splice(1,0,path[0].clone().lerp(path[1],.5))
 sweep(parts,shoulder,.0045,.0039,seed%3?0x94a342:0x978234,9,.58,7)
 const dried=path.slice(n)
 if(dried.length<3)return
 sweep(parts,dried,.00255,.00229,seed%3?0x845430:0x9a773d,18,.19,6)
 // Small, alternating scars along the unladen part of the branch.
 for(let i=2;i<path.length-1;i+=2){
   const a=path[i],dir=path[i+1].clone().sub(path[i-1]).normalize()
   const side=dir.clone().cross(V(.3,1,.6)).normalize().multiplyScalar(i%4?1:-1)
   const radius=(.0037-.0019*i/path.length)*(.9+.26*rng())
   const b=a.clone().addScaledVector(side,radius*.62).addScaledVector(dir,.0018)
   const c=b.clone().addScaledVector(side,radius*.82).addScaledVector(dir,.0014)
   sweep(parts,[a,b,c],radius,radius*.84,i%4?0xb09051:0x64371c,4,.51,5)
 }
}
function cocoSpathe(parts,path){
 const left=[],right=[],xyz=[],rgb=[],index=[]
 for(let j=0;j<=24;j++){
   const t=j/24,p=path[j]
   const w=.003+.052*Math.pow(Math.sin(Math.PI*(.14+.86*t)),.76)
   for(let k=0;k<=14;k++){
     const u=k/7-1
     const v=p.clone().add(V(w*u,.027+.035*(1-u*u)*Math.sin(Math.PI*t)+.018*t,-.005*u*u))
     if(k===0)left.push(v)
     if(k===14)right.push(v)
     xyz.push(...v.toArray())
     rgb.push(...new T.Color([0xa87946,0xc49c6d,0xac7f52,0x815b38][k%4]).multiplyScalar(.56+.39*t).toArray())
     if(j*k){const a=j*15+k;index.push(a-16,a-1,a,a-16,a,a-15)}
   }
 }
 const g=new T.BufferGeometry
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(index);g.computeVertexNormals();parts.push(g)
 for(const edge of [left,right])sweep(parts,edge,.004,.003,0xb2824b,24,.15,6)
}
// The first 35 percent of the loaded peduncle belongs to the palm.
// Branching begins below the shoulder. The freed pedicels remain in place.
function drawBunches(parts,members,farm){
 const result=[],rng=random(289)
 for(const [i,row] of spines.entries()){
   const path=new T.CatmullRomCurve3(row.map(pt=>V(...pt).multiplyScalar(.001))).getSpacedPoints(60)
   const skin=[0xb7ae4a,0xb49f49,0x848135,0x9da146,0xa79239][i]
   const root=path[0]
   const shelf=[root.clone().add(V(0,-.118,-.008)),root.clone().add(V(.004,-.044,.057)),path[10].clone().add(V(.003,-.056,0)),path[15].clone().add(V(.003,-.018,0))]
   sweep(parts,shelf,.071,.034,0x80813b,20,.13,14)
   cocoSpathe(parts,path)
   const shaft=[],twigs=[],segments=[],spikes=[]
   sweep(shaft,path,.026,.021,skin,60,.048,16)
   const geo=shaft[0],p=geo.attributes.position,shade=geo.attributes.color
   for(let k=0;k<p.count;k++){
     const row=Math.floor(k/16),t=row/60
     const anchor=path[row]
     const spread=1+.98*(1-ramp(t,0,.17))
     p.setX(k,anchor.x+(p.getX(k)-anchor.x)*spread)
     const lum=.95+.18*Math.sin(k*7*Math.PI/8)
     shade.setXYZ(k,shade.getX(k)*lum,shade.getY(k)*lum*(1-.42*ramp(t,.65,1)),shade.getZ(k)*lum)
   }
   geo.computeVertexNormals()
   const original=p.array.slice()
   let last=0
   function flex(lift){
     if(last===lift)return
     last=lift
     for(let k=0;k<p.count;k++)p.setY(k,original[k*3+1]+lift*ramp(Math.floor(k/16),0,23))
     p.needsUpdate=true
   }
   const stalk=mesh(farm,geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
   stalk.name='Arching peduncle '+i
   for(const ids of runs[i]){
     const candidates=path.slice(23,50)
     for(const id of ids){
       const fruit=members[id],end=fruit.fork
       let best=Infinity,base,mid
       const delta=V(),dir=V()
       function penalty(a,b){
         dir.subVectors(b,a)
         const inv=1/Math.max(1e-9,dir.lengthSq())
         let cost=0
         for(const m of members){
           delta.subVectors(m.center,a)
           const d=delta.addScaledVector(dir,-T.MathUtils.clamp(delta.dot(dir)*inv,0,1)).length()
           cost+=Math.max(0,.067*m.size+.006-d)*150
         }
         return cost
       }
       for(const start of candidates){
         const cost=start.distanceTo(end)+.57*Math.abs(start.y-end.y-.04)+penalty(start,end)
         if(cost<best){base=start;mid=start.clone().lerp(end,.5);best=cost}
       }
       if(best>.28){
         for(const start of candidates)for(let k=0;k<26;k++){
           const a=k*2.4,r=.036+.003*k
           const bend=start.clone().lerp(end,.5).add(V(cos(a)*r,.025+.052*sin(k*1.8),sin(a)*r))
           const cost=start.distanceTo(bend)+bend.distanceTo(end)+penalty(start,bend)+penalty(bend,end)
           if(cost<best){base=start;mid=bend;best=cost}
         }
       }
       const line=sweep(twigs,[base,mid,end],.0071,.0062,skin,12,.54,8).getSpacedPoints(8)
       candidates.push(...line.slice(2,7));segments.push(line)
       const spike=distalSpike(members,fruit,mid,end,rng)
       flowerSpike(twigs,spike,id,rng);spikes.push(spike)
     }
   }
   const branch=mesh(farm,mergeGeometries(twigs),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
   branch.name='Flowering laterals '+i
   result.push({stalk,branch,path,segments,spikes,flex})
   twigs.forEach(g=>g.dispose())
 }
 return result
}
function cocoSocket(){
 const xyz=[],tint=[],idx=[]
 const rings=[[.00001,-.001,0x59331b],[.0021,-.0003,0x774329],[.0033,.001,0xd9ae77],[.0057,.0017,0x906333],[.0061,-.0009,0x684321],[.0038,-.0048,0x70612e]]
 for(const [j,[radius,height,shade]] of rings.entries()){
   for(let k=0;k<20;k++){
     const a=k*PI/10, r=radius*(1+.073*sin(5*a))
     xyz.push(r*cos(a),height+.00025*cos(a*5),r*sin(a))
     tint.push(...new T.Color(shade).multiplyScalar(1+.11*sin(9*a)).toArray())
     if(j){const b=j*20+k,c=j*20+(k+1)%20;idx.push(b-20,c-20,b,b,c-20,c)}
   }
 }
 const g=new T.BufferGeometry;g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));g.setAttribute("color",new T.Float32BufferAttribute(tint,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}
function cutStem(n){
 const h=stubLength(n),phase=n*2.39996
 const geo=new T.CylinderGeometry(.003+.00045*sin(phase),.0046+.0005*cos(phase),h,21,6)
 const p=geo.attributes.position,norm=geo.attributes.normal,colors=[]
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i),f=p.getY(i)/h+.5,a=Math.atan2(z,x)
   const rib=sin(7*a+phase+.4*f)
   const r=1+.046*rib+.025*cos(4*a-phase)
   const bevel=(x*cos(phase)+z*sin(phase))*.37+.00035*sin(a*8+phase)
   p.setXYZ(i,x*r+.0017*cos(phase)*sin(PI*f),f*h+f**5*bevel,z*r+.0017*sin(phase)*sin(PI*f))
   const c=norm.getY(i)>.9?new T.Color(0xf0d69e):new T.Color([0x8a9638,0x73532a,0x949745,0x767826,0x95a33a][n%5])
   colors.push(...c.multiplyScalar((.69+.35*f)*(1+.18*rib)).toArray())
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 return geo
}
export function rind(n,detail=false){
 const phase=2.399*n+.31
 const broad=[.993,.978,.883,.943,.905,.985][n%6]
 const length=[.884,.973,1.008,.921,.983][n%5]
 // Variable curvature across the three lobes, tapered at the blossom scar.
 const g=new T.SphereGeometry(1,detail?112:48,detail?80:36)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
    const x=p.getX(i),v=p.getY(i),z=p.getZ(i)
    const a=Math.atan2(z,x),edge=Math.sqrt(Math.max(0,1-v*v))
    const rib=cos(3*a+.38*v+phase+.13*sin(v*3.1))
    const furrow=Math.pow(Math.max(0,-rib),9)
    const s=.0605*(1+.097*v+(.056*rib-.014*furrow)*edge+.018*sin(2*a+phase)+.008*sin(7*a+v)
     +.004*sin(12*a+v*4+phase))*(1-[.103,.194,.34,.17,.31][n%5]*ramp(-v,.32,1))
    const y=v*.067-(.007+.004*sin(phase))*Math.exp(-edge*edge*9)*(v<0?1:0)+.0015*sin(a*3+phase)*edge
    const skew=.0043*edge**2*sin(v*2+phase)
    p.setXYZ(i,x*s*broad+skew,y*(v<0?length:1),z*s*(.958+.04*sin(phase)))
 }
 g.computeVertexNormals()
 return g
}
// A physical surface under the same sunlight, shadow map and sky as the palm.
function fruitPaint(n,terrain){
 const color=new T.Color([0x9ca83b,0xb1b83e,0x9bae41,0x95ac30,0xabb042,0x8fa337,0xa0a930][n%7])
 const id=(2*n+1)%5
 const map=terrain?.['skin'+id],bumpMap=terrain?.['pore'+id]
 if(map)map.colorSpace=T.SRGBColorSpace
 for(const t of [map,bumpMap])if(t){t.wrapS=T.RepeatWrapping;t.anisotropy=4}
 const m=new T.MeshStandardMaterial({color:map?0xfffff1:color,roughness:.47,
    map:map||null,bumpMap:bumpMap||null,bumpScale:.00036})
 m.uniforms={nearFruit:{value:Array.from({length:7},()=>new T.Vector4())},
   chill:{value:0},tone:{value:color},seed:{value:n*2.399}}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,m.uniforms)
  s.vertexShader='varying vec3 skinPos,skinWorld,skinN;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    skinPos=position;skinWorld=(modelMatrix*vec4(position,1.)).xyz;skinN=normalize(mat3(modelMatrix)*normal);`)
  s.fragmentShader=`varying vec3 skinPos,skinWorld,skinN;uniform vec4 nearFruit[7];uniform float seed,chill;
   float fleck(vec2 p){vec3 d=fract(p.xyx*vec3(.1031,.11369,.13787));d+=dot(d,d.yzx+19.19);return fract((d.x+d.y)*d.z);}
   float organic(vec2 p){vec2 f=fract(p);vec2 i=floor(p);f=f*f*(3.-2.*f);
     return mix(mix(fleck(i),fleck(i+vec2(1,0)),f.x),mix(fleck(i+vec2(0,1)),fleck(i+1.),f.x),f.y);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float az=atan(skinPos.z,skinPos.x);
    vec2 q=vec2(az,skinPos.y*18.);
    float broad=organic(skinPos.xz*35.+skinPos.y*21.+seed);
    float stria=organic(q*vec2(105.,2.5)+seed+broad*1.75);
    float fine=organic(q*vec2(394.,18.)+seed);
    float rub=organic(skinPos.xy*86.+skinPos.z*67.+seed);
    float pore=organic(skinPos.xy*951.+skinPos.z*745.+seed);
    float scuff=smoothstep(.88,1.,rub+.16*(fine-.5))*smoothstep(.45,.75,broad);
    float dots=smoothstep(.899,.99,pore)*smoothstep(.24,.79,rub);
    // Pressure rubs and hairline fibres split along the long axis.
    float level=skinPos.y+.004*sin(az*4.+seed);
    float fibre=organic(vec2(az*252.+stria*1.8+level*33.,level*38.)+seed);
    float socket=length(skinPos.xz)+.0019*fibre;
    float neck=smoothstep(.031,.059,level)*(1.-smoothstep(.017,.045,socket));
    float amber=smoothstep(.45,.97,broad+.21*fine);
    float abrasion=smoothstep(.84,.98,rub+.22*stria)*smoothstep(.41,.76,broad);
    float tip=length(skinPos.xz)+.0015*fine;
    float dry=skinPos.y<0.?1.-smoothstep(.002,.004,tip):0.;
    diffuseColor.rgb*=.77+.21*broad+.12*stria+.037*fine;
    diffuseColor.rgb*=mix(vec3(.96,1.,.91),vec3(1.09,1.05,1.04),smoothstep(.001,.067,skinPos.y+.012*stria));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.091,.036,.009),max(dry,max(.81*dots,.76*scuff)));
    float occ=1.;
    for(int j=0;j<7;j++){
     vec3 d=nearFruit[j].xyz-skinWorld;
     float f=nearFruit[j].w/max(.0001,length(d));
     occ*=1.-.61*min(1.,f*f)*max(0.,dot(normalize(skinN),normalize(d)));
    }
    diffuseColor.rgb*=mix(vec3(.96,1.01,.86),vec3(1.19,.98,.69),amber)*(1.045+.134*fibre);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.178,.088,.022),.55*abrasion);
    diffuseColor.rgb*=occ*(1.-.045*chill)*(1.-.36*neck);

   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(.30+.11*stria+.13*fibre+.17*scuff+.067*abrasion-.092*chill,.21,.78);`)
 }
 return m
}

export function schedule(lot,picks){
 return picks.map((cut,index)=>({...cut,fruit:picking[lot.start+index]}))
}
export function makeCrown(rig,farm,tools,curve){
 const parts=palmBase(farm)
 sheath(curve,parts,sweep)
 const socketModel=cocoSocket(),socketMat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 const flowers=crowns.map(([points,c,tri])=>{
   const g=new T.BufferGeometry()
   const xyz=points.flatMap(([x,y,z])=>{
     const r=Math.hypot(x,y)
     const drop=Math.min(.008,.067*(1-Math.sqrt(Math.max(.6,1-(r/.062)**2))))
     return [x,z-drop-.001,y*-1]
   })
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   g.setAttribute('color',new T.Float32BufferAttribute(c.flat(),3))
   g.setIndex(tri.flat());g.computeVertexNormals()
   return g
 })
 const petal=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.53})
 const cutMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.76}),stalk=material(0x859139)
 const scar=material(0xd3bf84)
 const members=points.map(([x,y,z,size],n)=>{
   const [, , ,rx,ry,rz]=pose(n)
   const center=V(x,y,z),family=band(n)
   const rest=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'ZXY'))
   const pivot=group(farm,x,y,z)
   const local=V(0,neck(size,n)/size,0)
   const cut=local.clone().multiplyScalar(size).applyQuaternion(rest).add(center)
   // Keep the thicker stalk on the tree side of the cutting plane.
   const {d,Z}=axes[n]
   const normal=Z.clone().multiplyScalar(Math.sign(d.dot(Z)))
   const fork=cut.clone().addScaledVector(normal,.009).addScaledVector(d,.003)
   const tie=tools.rod(farm,fork.toArray(),cut.toArray(),.004,stalk,.003)
   const slice=mesh(farm,socketModel,socketMat)
   const surface=mesh(pivot,rind(n),fruitPaint(n,rig.props.terrain))
   surface.castShadow=surface.receiveShadow=true
   const calyx=mesh(pivot,flowers[n%3],petal,0,.067,0)
   calyx.scale.set([.993,.978,.883,.943,.905,.985][n%6],1,.952+.034*sin(n))
   calyx.castShadow=calyx.receiveShadow=true
   calyx.rotation.y=n*2.399
   const stub=mesh(pivot,cutStem(n),cutMat,0,.067,0)
   stub.scale.setScalar(1/size)
   const tip=tools.rod(pivot,[0,.075,0],[0,.077,0],.0035,scar)
   pivot.scale.setScalar(size)
   return {calyx,mass:1.25*size**3,release:releaseRotation(center,n,size,rest),socket:cut.clone(),pivot,n,center,size,rest,family,cut,local,fork,tie,slice,stub,tip,length:fork.distanceTo(cut),surface}
 })
 const groups=drawBunches(parts,members,farm)
 const mass=groups.map((_,i)=>members.filter(m=>m.family===i).reduce((a,m)=>a+m.mass,0))
 function displacement(lot,events,t){
   const load=mass.slice(),offset=mass.map(()=>0)
   const lift=(id,age)=>{
     const m=members[id],i=m.family
     offset[i]+=unload(load[i],m.mass,age)
     load[i]-=m.mass
   }
   for(const id of picking.slice(0,lot.start))lift(id,12)
   for(const e of events)if(e.time<=t)lift(e.fruit,t-e.time)
   return offset
 }
 const geom=mergeGeometries(parts)
 parts.forEach(part=>part.dispose())
 const base=mesh(farm,geom,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide}))
 base.receiveShadow=base.castShadow=true
 for(const m of members)m.neighbors=members.filter(o=>o!==m).sort((a,b)=>m.center.distanceToSquared(a.center)-m.center.distanceToSquared(b.center)).slice(0,7)
 const up=V(0,1,0)
 function update(lot,picks,crop,t,wind){
  const events=schedule(lot,picks)
  const offsets=displacement(lot,events,t)
  groups.forEach(({flex,branch},i)=>{
    flex(offsets[i])
    branch.position.y=offsets[i]
  })
  const endpoints=[]
  const gone=new Set(picking.slice(0,lot.start))
  let count=0
  for(const m of members){
   const {pivot,n,local,tie,size,rest}=m
   const shift=V(0,offsets[m.family],0)
   const center=m.center.clone().add(shift),fork=m.fork.clone().add(shift),cut=m.cut.clone().add(shift)
   const event=events.find(event=>event.fruit===n)
   const old=gone.has(n)
   const dt=event?t-event.time:10
   const released=old||(event&&depth(dt)<=-.003)
   const {Z,d}=axes[n]
   pivot.visible=!old
   if(!released)count++
   // The leaf base takes the weight. Within a loaded bunch the fruit and
   // common stalk sway together. Only the severed end springs free.
   let response=0
   for(const e of events){
     if(band(e.fruit)!==m.family)continue
     const lag=.24*cut.distanceTo(members[e.fruit].cut)
     const dt=Math.max(0,t-e.time-lag)
     response+=.064*sin(14*dt)*Math.exp(-3.25*dt)
   }
   const sway=(.012*sin(1.73*wind+m.family)+.005*sin(4.3*wind+n*.3)+response)*(event?1-ramp(dt,-.61,-.413):1)
   const end=cut.clone().sub(fork).applyAxisAngle(V(1,0,0),sway).add(fork)
   // Load the stalk in the direction of the moving teeth. Pivot the
   // fruit around its centre, keeping the stem attached to the calyx.
   if(old||event&&dt>=-.413)end.copy(socket(center,n,size,Math.min(0,dt)))
   // The teeth follow the loaded joint until they clear the bark. After
   // release the upper stem moves independently of the blade and fruit.
   m.socket.copy(end)
   if(released){
     const time=old?3:dt
     const lift=.0011*ramp(time,0,.07)+.0016*sin(38*time)*Math.exp(-9*time)
     end.addScaledVector(d,lift)
     end.addScaledVector(Z,.0024*sin(23*time)*Math.exp(-6*time)+.001*ramp(time,0,.15))
   }
   if(!old&&released){
      const node=crop[event.id]
      node.getWorldPosition(pivot.position)
      node.getWorldQuaternion(pivot.quaternion)

   }else{
      pivot.quaternion.copy(rest).premultiply(new T.Quaternion().setFromUnitVectors(d,end.clone().sub(center).normalize()))
      pivot.position.copy(end).sub(local.clone().multiplyScalar(size).applyQuaternion(pivot.quaternion))

   }
   const vec=end.clone().sub(fork)
   tie.position.lerpVectors(fork,end,.5)
   tie.scale.y=vec.length()/m.length
   tie.quaternion.setFromUnitVectors(up,vec.normalize())
   m.slice.visible=released
   m.slice.position.copy(end)
   m.slice.quaternion.copy(tie.quaternion)
   // On some fruit the short joint breaks back to the calyx as the
   // stalk unloads. The other cut ends remain with the fruit throughout.
   m.stub.visible=!released
   m.tip.visible=false
   if(event)endpoints[event.id]=end
  }
  for(const m of members){
    const around=m.surface.material.uniforms.nearFruit.value
    m.neighbors.forEach((other,i)=>{
      const p=other.pivot.position
      around[i].set(p.x,p.y,p.z,other.pivot.visible?.062*other.size:0)
    })
  }
  rig.canvas.dataset.attached=String(count)
  return {endpoints,events}
 }
 return {members,update,groups,displacement}
}
