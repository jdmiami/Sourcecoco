import * as T from 'three'
import flow from './flow.json'
// Sample the actual 192-segment master jar and its outer-wall UVs.
const scale=flow.factor
const profile=flow.profile.map(([r,y])=>[r*scale,y*scale])
const wall=flow.wall.map(([y,r])=>[r*scale,y*scale])
export const lipHeight=.16255*scale,bandDepth=.0129*scale
export const barrel=.041*scale
const {PI,sin,cos}=Math
function radius(y){
 const i=wall.findIndex(p=>p[1]>=y)
 if(i<=0)return wall[0][0]
 const [r,z]=wall[i-1],[R,Z]=wall[i]
 return r+(y-z)*(R-r)/(Z-z)
}
export function heightFor(fill){
 const f=Math.min(1,Math.max(0,fill))
 return scale*(.0125+.126*f)
}
export function halfGallon(jar,lid,stamp,steel,glass){
 const add=(g,m,parent=jar,n=4)=>{
   const o=new T.Mesh(g,m);parent.add(o);o.renderOrder=n;return o
 }
 const lathe=(profile,N=128)=>new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x*.001,y*.001)),N)
 const shell=lathe(profile,192)
 const p=shell.attributes.position,uv=shell.attributes.uv
 for(let i=0;i<p.count;i++){
   const a=Math.atan2(p.getX(i),p.getZ(i))
   if(i%profile.length<15&&Math.abs(a)<1.23)
     uv.setXY(i,.5+a/2.31,(p.getY(i)*1000/scale-13)/109)
   else uv.setXY(i,.001,.001)
 }
 stamp.anisotropy=8
 glass.bumpMap=stamp;glass.bumpScale=.65
 glass.side=T.FrontSide;glass.depthWrite=true
 add(shell,glass).name='jar_glass'
 const ridge=[]
 for(let i=0;i<=200;i++){
   const t=-.72+i/200*3.29*PI
   ridge.push(new T.Vector3(.04482*sin(t),.224+.01316*i/200,.04482*cos(t)))
 }
 add(new T.TubeGeometry(new T.CatmullRomCurve3(ridge),200,.0011,8,false),glass.clone())
 const band=lathe([[43.92,0],[44.6,.03],[45.28,.95],[44.62,2.07],[44.04,2.55],[44.54,3.87],[44.08,6.58],[44.74,7.97],[44.87,8.6],[44.85,10],[44.85,15],[44.59,16.68],[43.23,17.49],[39.5,17.47],[38.87,16.62],[39.55,16.04],[42.96,16.05],[43.86,15.66],[43.92,0]],576)
 const a=band.attributes.position
 for(let i=0;i<a.count;i++)if(a.getY(i)>.009&&a.getY(i)<.016){
   const k=1+.0048*Math.cos(96*Math.atan2(a.getX(i),a.getZ(i)))
   a.setXYZ(i,k*a.getX(i),a.getY(i),k*a.getZ(i))
 }
 band.computeVertexNormals()
 add(band,steel,lid).scale.set(1.08,bandDepth/.01558,1.08)
 add(lathe([[0,15.58],[34.5,15.58],[38.5,15.2],[43,15.46],[43,16],[38.55,15.88],[35.1,16.61],[34.3,16.68],[32,16.15],[0,16.15]]),steel,lid).scale.set(1.08,bandDepth/.01558,1.08)
 const water=add(lathe([[0,8.2],...wall,[0,225]],96),new T.MeshStandardMaterial({color:0xa7afa1,transparent:true,opacity:.39,roughness:.15,metalness:.12,depthWrite:false}),jar,1)
 const xyz=water.geometry.attributes.position,initial=xyz.array.slice()
 water.frustumCulled=false
 function fillTo(y){
  for(let k=0;k<xyz.count;k++){
    const h=Math.min(y,initial[k*3+1]),r=radius(h*1000)*.000992
    const angle=2*PI*Math.floor(k/(wall.length+2))/96
    const R=k%(wall.length+2)===0||k%(wall.length+2)===wall.length+1?0:r
    xyz.setXYZ(k,R*sin(angle),h,R*cos(angle))
  }
  xyz.needsUpdate=true
  water.geometry.computeVertexNormals()
  return radius(y*1000)*.001
 }
 return {water,fillTo}
}
