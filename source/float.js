// CSS perspective is measured in the same screen space as the separate video plane.
const designs={
 temperature:['M12 2V22M4 7L20 17M4 17L20 7M9 4L12 7L15 4M9 20L12 17L15 20M4 11L8 10L7 6M20 13L16 14L17 18M7 18L8 14L4 13M17 6L16 10L20 11','M4 20C4 11 13 5 21 3C21 15 16 20 7 18M4 20L15 10'],
 destination:['M3 11l9-8 9 8v10h-7v-7h-4v7H3z','M2 10v4M5 6v12M8 8v8M16 8v8M19 6v12M22 10v4M8 12h8','M12 20Q2 19 2 9Q12 9 12 20Q22 19 22 9Q12 9 12 20ZM8 10L12 3L16 10','M3 7H21V20H3ZM8 7V4H16V7M3 12H21M12 11V14'],
 less:['M4 12h16'],more:['M4 12h16M12 4v16'],method:['M12 22C3 20 5 7 8 7Q10 7 12 8Q16 6 18 8Q14 12 19 16Q17 21 15 21ZM12 6Q12 2 16 2Q16 5 12 6Z','M3 5H21V19H3ZM3 10H21M6 15H9'],
 plan:['M3 19h18M5 15l-1-9 5 5 3-8 3 8 5-5-1 9z','M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2'],
 time:['M2 17h20M5 20h14M6 14a6 6 0 0112 0M2 11h1M5 5l2 2M12 2v3M19 5l-2 2M21 11h1','M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1','M21 14A9 9 0 1110 3a8 8 0 0011 11Z'],
 yes:['M4 12h16M12 4v16'],no:['M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2']
}
export function label(text,act,i){
 let [a,b]=text.split(' · ')
 if(act==='zone')return `<span class="legend">${a}</span><i class="glint"></i>`
 let d=designs[act][i]||designs[act][0]
 return `<span class="fob"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span><span class="legend">${a}${b?'<b>'+b+'</b>':''}</span><i class="glint"></i>`
}
export function floatUI(overlay,game){
 let px=0,py=0,mx=0,my=0,items=[],last=0,alive=0
 const pref=matchMedia('(prefers-reduced-motion: reduce)')
 
 let still=pref.matches
 pref.addEventListener('change',()=>{still=pref.matches;px=py=mx=my=0;solve()})
 function solve(){
  items=[...overlay.querySelectorAll('button.tag')].map((b,j)=>({
   b,j,side:Math.sign(parseFloat(b.style.left)-50),depth:1+.19*(j%3)
  }))
  if(!alive&&items.length){alive=1;requestAnimationFrame(animate)}
 }
 function animate(now){
  if(!items.length||!game.isConnected){alive=0;return}
  if(now-last<30&&!still){requestAnimationFrame(animate);return}last=now
  const w=game.clientWidth,t=still?.35:now*.001
  mx+=(px-mx)*.12;my+=(py-my)*.12


 
  for(const {b,j,side,depth} of items){
   const active=b.matches(':hover,:focus-visible'),pressed=b.matches(':active')
   const u=Math.cos(t*1.18+2*j),s=Math.sin(t*1.25+j*2)
   const dx=(u*.003+mx*.005)*w*depth,dy=(s*.009+my*.003)*w*depth
   const angleY=(active?0:-side*14+mx*7+u*2),angleX=(active?0:6-my*6+s*3)
   const z=pressed?-9:active?22:4+7*depth
   b.style.transform=`translate(-50%,-50%) perspective(${w*1.7}px) translate3d(${dx}px,${dy}px,${z}px) rotateY(${angleY}deg) rotateX(${angleX}deg) rotateZ(${-side*2+u*.65}deg)`
   b.style.setProperty('--spark',(47+37*u+mx*13)+'%')
  }
  if(!still)requestAnimationFrame(animate);else alive=0
 }
 new MutationObserver(solve).observe(overlay,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']})
 new ResizeObserver(solve).observe(game)
 document.fonts.ready.then(solve)
 function follow(e){
  let rect=game.getBoundingClientRect()
  px=((e.clientX-rect.left)/rect.width-.5)*2;py=((e.clientY-rect.top)/rect.height-.5)*2
 }
 game.addEventListener('pointermove',follow)
 game.addEventListener('pointerdown',follow)
 game.addEventListener('pointerleave',()=>px=py=0)
}
