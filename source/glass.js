import * as T from 'three'
// Millimetres. Use the same measured profile and relief field as the Cycles close-up.
const outside=[[0,4],[37,3.5],[46,1.5],[49,0],[50,0],[53,1.5],[55.6,5],[57,8.3],[58,12.5],[58.8,17],[59.22,23],[59.4,29],[59.42,165],[59.3,169],[59,172.5],[58.3,176],[57.2,179],[55.1,183],[52.4,187],[48.3,192],[45.2,196],[43.7,199],[43.15,202],[43,205.6],[44.25,206.9],[44.35,207.7],[43.35,208.8],[42.64,211],[42.64,221],[43.25,223.8],[42.55,225.4],[41.5,225.6]]
const wall=[[30,8.1],[37,8.12],[42,8.2],[46,9.5],[49.5,12.5],[52.5,16.7],[54.7,21.6],[55.9,26.2],[56.45,31],[56.55,42],[56.55,158],[56.45,166],[56.15,171],[55.45,175],[54,179],[51.5,183.5],[48.6,187.3],[44.3,192.3],[41.2,196.5],[39.7,200.8],[39.25,205],[39.25,223.5],[39.6,225]]
const {PI,sin,cos}=Math
function radius(y){
 const i=wall.findIndex(p=>p[1]>=y)
 if(i<=0)return wall[0][0]
 const [r,z]=wall[i-1],[R,Z]=wall[i]
 return r+(y-z)*(R-r)/(Z-z)
}
const volume=[0]
for(let i=1;i<=2000;i++) volume.push(volume.at(-1)+radius(8.1+i*.1)**2)
export function heightFor(fill){
 return .0081+.0001*volume.findIndex(v=>v>=volume[1995]*Math.min(1,Math.max(0,fill)))
}
export function halfGallon(jar,lid,stamp,steel,glass){
 const add=(g,m,parent=jar,n=4)=>{
   const o=new T.Mesh(g,m);parent.add(o);o.renderOrder=n;return o
 }
 const lathe=(profile,N=128)=>new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x*.001,y*.001)),N)
 const shell=lathe([...outside,...wall.slice().reverse(),[0,8.1]],192)
 const p=shell.attributes.position,uv=shell.attributes.uv
 for(let i=0;i<p.count;i++){
   const a=Math.atan2(p.getX(i),p.getZ(i))
   uv.setXY(i,.5+a*59.42/91,(p.getY(i)*1000-40)/118.3)
 }
 stamp.anisotropy=8
 glass.bumpMap=stamp;glass.bumpScale=1.85
 glass.side=T.FrontSide;glass.depthWrite=true
 add(shell,glass).name='jar_glass'
 const ridge=[]
 for(let i=0;i<=200;i++){
   const t=-.72+i/200*3.29*PI
   ridge.push(new T.Vector3(.04265*sin(t),.21+.01316*i/200,.04265*cos(t)))
 }
 add(new T.TubeGeometry(new T.CatmullRomCurve3(ridge),200,.0011,8,false),glass.clone())
 const band=lathe([[43.92,0],[44.6,.03],[45.28,.95],[44.62,2.07],[44.04,2.55],[44.54,3.87],[44.08,6.58],[44.74,7.97],[44.87,8.6],[44.85,10],[44.85,15],[44.59,16.68],[43.23,17.49],[39.5,17.47],[38.87,16.62],[39.55,16.04],[42.96,16.05],[43.86,15.66],[43.92,0]],576)
 const a=band.attributes.position
 for(let i=0;i<a.count;i++)if(a.getY(i)>.009&&a.getY(i)<.016){
   const k=1+.0048*Math.cos(96*Math.atan2(a.getX(i),a.getZ(i)))
   a.setXYZ(i,k*a.getX(i),a.getY(i),k*a.getZ(i))
 }
 band.computeVertexNormals()
 add(band,steel,lid)
 add(lathe([[0,15.58],[34.5,15.58],[38.5,15.2],[43,15.46],[43,16],[38.55,15.88],[35.1,16.61],[34.3,16.68],[32,16.15],[0,16.15]]),steel,lid)
 const water=add(lathe([[0,8.2],...wall,[0,225]],96),new T.MeshStandardMaterial({color:0x97a9a1,transparent:true,opacity:.67,roughness:.15,metalness:.12,depthWrite:false}),jar,1)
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
