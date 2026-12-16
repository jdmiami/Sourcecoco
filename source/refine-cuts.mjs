// Refine the approach by sweeping through the pull and the first 160 ms
// of free fall for every possible landing pocket of each coconut.
import {V,random} from './scenery.js'
import {bendShape,motion,axes,neck,stemBend,pressure} from './stroke.js'
import {picking,inventory} from './crown.js'
import {lotsFor,cutTimes,traySlots} from './physics.js'
import {writeFileSync} from 'node:fs'
const rng=random(434),pick=()=>rng()*2-1
const slots=picking.map(()=>new Set())
for(let n=1;n<=12;n++){
 const lot=lotsFor(n).at(-1)
 cutTimes(lot.extra).forEach(({id},i)=>slots[lot.start+i].add(id))
}
const boxes=Array.from({length:8},(_,i)=>{
 const lo=-.146+i*.034,hi=lo+.034
 return [lo,hi,lo<-.115?-.022:-.011*(Math.max(Math.abs(lo),Math.abs(hi))/.13)**2,bendShape(lo),bendShape(hi)]
})
const times=[]
for(let i=-84;i<=22;i+=2){
 const t=i/120
 const f=motion(t)
 const k=Math.min(0,t)
 const a=stemBend(k),b=-.0015*pressure(k)
 times.push([t,f.x+a,f.y+b,f.z,f.bend,a,b])
}
const gap=(x,l,h)=>Math.max(0,l-x,x-h)
const pert=(v,amount)=>v.clone().addScaledVector(V(pick(),pick(),pick()),amount).normalize()
const output={}
for(let rank=35;rank>=0;rank--){
 const n=picking[rank],c=V(...inventory[n]),s=inventory[n][3]
 if(process.argv[2]==='tune'&&![0].includes(n))continue
 const points=[]
 for(let j=0;j<41;j++){
   if(picking.slice(0,rank+1).includes(j))continue
   const p=V(...inventory[j]),u=inventory[j][3]
   if(p.distanceTo(c)>.92)continue
   points.push([p,.073*u],[p.clone().addScaledVector(axes[j].d,.054*u),.026*u],[p.clone().addScaledVector(axes[j].d,neck(u,j)),.005])
 }
 const speed=Array.from(slots[rank],id=>{
   const [a,b]=traySlots[id]
   return V(a-c.x,0,b-c.z).multiplyScalar(1/Math.sqrt(2*(c.y-.07)/9.81))
 })
 let best=-1e5,margin
 const tough=true
 for(let k=0;k<(3600);k++){
   const base=axes[n]
   const spread=k===0?0:k%5===0?1.4:k%6===0?.64:k%3===0?.21:.064
   const d=pert(base.d,spread),X=pert(base.X,spread)
   if(k%7===3){
     d.set(pick(),rng()+.1,pick()*.71-.34).normalize()
     X.set(pick(),pick()*.39,.4+.51*pick()).normalize()
   }
   const Z=X.clone().cross(pert(base.Y,spread)).normalize()
   const Y=Z.clone().cross(X).normalize()
   if(d.y<(tough?.16:.327)||d.z<-.996||X.z<(tough?.36:.49)||X.x<(tough?-1:.25)||X.z*.8-Y.z*.6<.21||X.y*.8-Y.y*.6>-.16||Math.abs(d.dot(Z))<.37||Y.y<.50)continue
   const p=c.clone().addScaledVector(d,neck(s,n))
   let m=.0026
   let bonus=1.1*d.y+.14*Math.abs(d.dot(Z))-1.7*d.z+.23*X.x-.25*Math.abs(X.y)-.74*Math.abs(d.x)
   if([0,1,2,5,6,11].includes(n)){
     const goal=V(...({0:[.13,.46,-.88],1:[-.51,.81,-.29],2:[-.47,.69,-.55],5:[-.41,.91,-.06],6:[-.48,.84,-.2],11:[0,.92,-.43]})[n])
     bonus=17*d.dot(goal)+.25*X.x-.1*Math.abs(X.y)-.07*Math.abs(Y.z)
   }
   if(m*1050+bonus<=best)continue
   const cap=c.clone().addScaledVector(d,.054*s)
   const near=[]
   for(const [other,r] of points){
     const u=other.clone().sub(p)
     if(r>.04)m=Math.min(m,u.length()-r-.008,other.distanceTo(cap)-r-.024*s)
     if(Math.abs(u.dot(Z))<r+.046)near.push([u.dot(X),u.dot(Y),u.dot(Z),r])
   }
   if(m*1050+bonus<=best)continue
   const D=d.dot(X),E=d.dot(Y),F=d.dot(Z)
   const vel=speed.map(v=>[v.dot(X),v.dot(Y),v.dot(Z)])
   function check(x,y,z,r,bend){
     if(Math.abs(z)>r+.036)return
     const h=Math.max(0,.8*(x-.138)-.6*(y-.002))
     const pole=(x-.138-.8*h)**2+(y-.002+.60*h)**2+z*z
     const heel=gap(x,.115,.154)**2+gap(y,-.031,.028)**2+gap(z,-.018,.018)**2
     m=Math.min(m,Math.sqrt(pole)-r-.021,Math.sqrt(heel)-r)
     if(x<-.26||x>.24||Math.abs(y)>.15)return
     for(const [l,h,low,wl,wh] of boxes){
       const dz=bend>0?gap(z,bend*wh,bend*wl):gap(z,bend*wl,bend*wh)
       const blade=gap(x,l,h)**2+gap(y,low,.032)**2+dz*dz
       m=Math.min(m,Math.sqrt(blade)-r-.0016)
     }
   }
   for(const [t,a,b,f,bend,dx,dy] of times){
     const pull=D*dx+E*dy
     const x=a-pull*D,y=b-pull*E,z=f-pull*F
     for(const [u,v,w,r] of near)check(u-x,v-y,w-z,r,bend)
     const age=Math.max(t,0),fall=4.905*age*age
     for(const [vx,vy,vz] of vel){
       const u=vx*age-fall*X.y-x,v=vy*age-fall*Y.y-y,w=vz*age-fall*Z.y-z
       const l=neck(s,n),j=l-.054*s
       check(u-l*D,v-l*E,w-l*F,s*.073,bend)
       check(u-j*D,v-j*E,w-j*F,s*.026+age*.031,bend)
     }
     if(m*1050+bonus<=best)break
   }
   const score=m*1050+bonus
   if(score>best){best=score;axes[n]={d,X,Y,Z};margin=m;if(k>180&&m>=.0038&&d.z<-.28&&process.argv[2]!=="tune")break}
 }
 console.log(n,(margin*1000).toFixed(2))
}
for(const [n,{d,X,Y}] of Object.entries(axes))output[n]=[d,X,Y].map(v=>v.toArray().map(x=>+x.toFixed(6)))
writeFileSync('cut-poses.json',JSON.stringify(output)+'\n')
