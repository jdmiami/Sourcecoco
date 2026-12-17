// A continuous strip of Redland soil in survey metres. The four corners
// of a cell carry the grass/track/mulch mixture as well as elevation.
import * as T from 'three'
import {mesh,sin,cos,ramp,random,instances} from './scenery.js'
import {farmStart,laneZ} from './drive-path.js'
const floor=farmStart.ground
function hash(x,z){
 let n=Math.imul(x,0x35fb38c1)^Math.imul(z,0x632be59b)
 n=Math.imul(n^(n>>>14),0x85ebca6b)
 return ((n^(n>>>13))>>>0)/4294967296-.5
}
function field(x,z,s){
 x=x/s;z=z/s
 const a=Math.floor(x),b=Math.floor(z),u=ramp(x-a),v=ramp(z-b)
 return (1-v)*((1-u)*hash(a,b)+u*hash(a+1,b))+v*((1-u)*hash(a,b+1)+u*hash(a+1,b+1))
}
function bed(x,z){
 const undulation=field(x,z,20),patch=field(x,z,4.2),tuft=field(x,z,.77),grain=field(x,z,.12)
 const warp=.5*patch+.27*tuft+.154*grain
 const stripe=x+1.21-.016*(z+.72)/5+.064*tuft
 const row=Math.abs(stripe-5.15*Math.round(stripe/5.15))
 const axis=z+.72+warp
 const along=axis-5*Math.round(axis/5)
 const crown=Math.hypot(row,along)
 const planted=(1-ramp(row+warp,.54,1.65))*(.57+.39*(1-ramp(crown+warp,.42,1.8)))
 const mow=.5+.5*cos((stripe+warp*.5)*Math.PI*4/5.15)
 const swath=1-ramp(Math.abs(row-1.78+warp*.24),.02,.25)
 // A sandy two-track lane with a grass spine runs east through the opening.
 const bent=laneZ+.18*sin(x*.081)+.11*patch
 const cross=Math.abs(z-bent)
 const truck=1-ramp(Math.abs(cross-.69+warp*.43),.086,.41)
 const drive=ramp(x,.32,3.98)*(1-ramp(cross+.78*warp,1.10,2.47))
 const foot=Math.abs(x-.137*sin(z*.86)+warp*.52)
 const trail=(1-ramp(foot,.47,1.32))*ramp(z,-6.4,-.76)*(1-ramp(z,16,22))
 const loading=(1-ramp(Math.abs(x-.77+warp),1,2.36))*(1-ramp(Math.abs(z-6.85),3.17,5.28))
 const lane=Math.max(drive*(.41+.58*truck+.16*tuft+.13*grain),
   trail*(.69+.18*tuft+.15*grain+.24*(1-ramp(Math.abs(foot-.28),.067,.19))),
   loading*(.81+.25*tuft+.19*grain))
 const canopy=planted*(1-lane)
 const dirt=Math.max(0,Math.min(1,lane+.10*swath+.03+.11*grain))
 const light=.84+.4*undulation+.3*patch+.21*tuft+.098*mow+.12*grain
 // Keep all contact marks in the vehicle path on grade.
 const relief=(.043*patch+.035*tuft+.018*grain+.063*canopy-.009*swath)
 const h=relief*(1-Math.max(drive,trail,loading))-.006*drive*truck
 return [floor+h-.003,dirt,canopy,light]
}
function knots(lo,hi,a,b){
 const coords=[]
 for(let p=lo;p<hi;p+=p<a-12||p>b+12?.51:p<a||p>b?.227:.083)coords.push(p)
 coords.push(hi);return coords
}
export function terrainMesh(root){
 const x=knots(-196,globalThis.street?25:264,-5,13),z=knots(-116,120,-5,18)
 const n=x.length*z.length
 const p=new Float32Array(n*3),c=new Float32Array(n*3),uv=new Float32Array(n*2)
 const triangles=new Uint32Array((x.length-1)*(z.length-1)*6)
 let k=0,i=0
 for(const v of z)for(const u of x){
   const [h,a,b,l]=bed(u,v)
   p.set([u,h,v],i*3);c.set([a,b,l],i*3);uv.set([u/2.76,-v/2.76],2*i)
   if(u!==x[0]&&v!==z[0]){
     const j=i-x.length
     triangles.set([i-1,j,j-1,i-1,i,j],k);k+=6
   }
   i++
 }
 const g=new T.BufferGeometry()
 for(const [key,buf,d] of [['position',p,3],['color',c,3],['uv',uv,2]])g.setAttribute(key,new T.BufferAttribute(buf,d))
 g.setIndex(new T.BufferAttribute(triangles,1))
 const o=mesh(root,g,new T.MeshLambertMaterial({vertexColors:true}))
 o.userData.stock='orchardFloor'
 // Tufts and windblown leaf litter are grounded by the same height field.
 const rng=random(33169),leaves=[],tips=[],mat=new T.MeshStandardMaterial({roughness:.83,side:T.DoubleSide})
 const blade=new T.BufferGeometry()
 const shape=[]
 for(let b=0;b<16;b++){
   const a=2.4*b,w=.0025+rng()*.002,h=.036+rng()*.07,dx=cos(a),dz=sin(a)
   const point=(t,s)=>[dx*(.014+.06*t*t)-dz*s,h*t*(1-.35*t),dz*(.014+.06*t*t)+dx*s]
   const A=point(0,-w),B=point(0,w),C=point(.56,-w*.66),D=point(.56,w*.66)
   shape.push(...A,...B,...D,...D,...C,...A,...C,...D,...point(1,0))
 }
 blade.setAttribute('position',new T.Float32BufferAttribute(shape,3));blade.computeVertexNormals()
 for(let j=0;j<6900;j++){
   const u=rng()*10-4,v=rng()*18-5,[h,d,m]=bed(u,v)
   if(d>.47||m>.73||rng()<d)continue
   const s=.4+rng()*.78
   tips.push([[0x648436,0x887c29,0x476428,0x6c7730][j%4],u,h-.003,v,s,s,s,6*rng()])
 }
 instances(root,blade,mat,tips)
 const husk=new T.PlaneGeometry(1,1,2,5),pos=husk.attributes.position
 for(let j=0;j<pos.count;j++)pos.setXYZ(j,pos.getX(j)*(.27+.65*cos(3*pos.getY(j))),pos.getY(j),.16*sin(pos.getY(j)*5)+.13*Math.abs(pos.getX(j)))
 for(let j=0;j<960;j++){
   const u=6*rng()-2.5,v=18*rng()-6,[h,d]=bed(u,v)
   if(d>.58&&rng()<.92)continue
   leaves.push([[0x75542a,0xa47c39,0x68431e][j%3],u,h+.006,v,.009+rng()*.026,.04+rng()*.16,.026,6*rng(),-1.57])
 }
 instances(root,husk,mat,leaves)
 return o
}
