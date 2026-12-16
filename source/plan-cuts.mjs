// Deterministic, offline pose search. Work backwards so the collision world
// for a stroke includes the stalks and crowns still present at that cut.
import {inventory,picking} from './crown.js'
import {V,random,sin,cos} from './scenery.js'
import {writeFileSync} from 'node:fs'
const rand=random(316), plans={}, rest=inventory.map(p=>V(...p))
const min=Math.min,max=Math.max
const dist=(x,l,h)=>max(0,l-x,x-h)
const sample=[
 // local tool translation relative to the cut, from entry to clearance
 [.045,-.001],[.069,.004],[.096,.012],[.122,.025],[.155,.029],[.19,.029],
 [.22,.029],[.26,.029],[.31,.029],[.37,.029],[.44,.029],[.52,.029],[.62,.029]
]
const targets=[...picking,...rest.map((_,i)=>i).filter(i=>!picking.includes(i))]
const obstacles=[]
for(const n of targets.slice().reverse()){
 const c=rest[n],s=inventory[n][3],order=picking.indexOf(n)
 let winner=-Infinity,record
 const local=obstacles.filter(([p])=>p.distanceTo(c)<1.37)
 for(let k=0;k<75000;k++){
   const az=.48+rand()*.96, pitch=-.42+.79*rand(),roll=-.26+1.36*rand()
   const X=V(cos(az)*cos(pitch),sin(pitch),sin(az)*cos(pitch))
   const Y=V(-cos(az)*sin(pitch),cos(pitch),-sin(az)*sin(pitch)).multiplyScalar(cos(roll)).addScaledVector(V(-sin(az),0,cos(az)),sin(roll))
   const Z=X.clone().cross(Y)
   const shaft=X.clone().multiplyScalar(.8).addScaledVector(Y,-.6)
   if(shaft.z<.17||shaft.y>-.16)continue
   const d=V(1.6*rand()-.9,.25+.85*rand(),1.32*rand()-.24).normalize()
   // Cross the stem obliquely, with a clear line of sight from below.
   const cross=Math.abs(d.dot(Z))
   if(X.z<.50||d.y<(order<3?.49:.32)||d.dot(X)<-.37||d.dot(X)>.71||cross<.26)continue
   const p=c.clone().addScaledVector(d,.067*s+.040)
   const fork=p.clone().addScaledVector(d,.033)
   const cap=c.clone().addScaledVector(d,.063*s)
   const blockers=[[c,.071*s],[cap,.030*s],...local]
   let margin=.010
   let score=1.2*cross+1.3*d.y+.56*d.z-.8*Math.abs(az-.81)-.76*Math.abs(pitch+.09)-.48*Math.abs(roll-.67)
   if(score+margin*280<winner)continue
   for(const [other,r] of local){
     if(r>.038)margin=min(margin,p.distanceTo(other)-r-.007,fork.distanceTo(other)-r-.008,cap.distanceTo(other)-r-.024*s)
   }
   if(score+margin*280<winner)continue
   outer:for(const [other,r] of blockers){
     const u=other.clone().sub(p)
     const a=u.dot(X),b=u.dot(Y),z=u.dot(Z)
     if(Math.abs(z)>r+.048)continue
     for(const [dx,dy] of sample){
       const x=a-dx,y=b-dy
       // Swept hull of the curved saw, hook, ferrule and wooden pole.
       const plate=Math.sqrt(dist(x,-.149,.124)**2+dist(y,-.020,.033)**2+z*z)-.002
       const h=max(0,.80*(x-.138)-.6*(y-.002))
       const pole=Math.sqrt((x-.138-.80*h)**2+(y-.002+.60*h)**2+z*z)-.024
       const heel=Math.sqrt(dist(x,.114,.155)**2+dist(y,-.032,.028)**2+dist(z,-.017,.017)**2)
       margin=min(margin,min(plate,pole,heel)-r)
       if(score+margin*280<winner)break outer
     }
   }
   score+=margin*280
   if(score>winner){
     winner=score
     record={d,X,Y,margin,p,cap,fork}
   }
 }
 const {d,X,Y,margin,p,cap,fork}=record
 const rnd=v=>v.toArray().map(x=>+x.toFixed(6))
 plans[n]=[rnd(d),rnd(X),rnd(Y)]
 obstacles.push([c,.071*s],[cap,.030*s],[p,.0055],[fork,.008])
 if(order>=0)console.log(order+1,n,Math.round(margin*1000))
}
writeFileSync('cut-poses.json',JSON.stringify(plans)+'\n')
