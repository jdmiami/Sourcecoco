export function installMixer(score,promptKey,redraw){
 const $=id=>document.getElementById(id), panel=$('studio'), button=$('sound')
 const {settings,lines,level}=score, keys=Object.keys(lines.en)
 const t=(en,es)=>settings.lang==='es'?es:en
 let index=0
 panel.innerHTML=`
 <div class="mast"><span>Source <i>Coco</i></span><button id="exitStudio">×</button></div>
 <h2 id="listenTitle"></h2>
 <div class="tabs"><button lang="en" data-lang="en">English</button><button lang="es" data-lang="es">Español</button></div>
 <div id="quote" aria-live="polite"></div>
 <div class="switches"><button id="quiet"></button><button id="audition"></button><button id="cc"></button></div>
 <details><summary id="tune"></summary>${Object.keys(level).map(key=>`<label><span id="label-${key}"></span><input type="range" min="0" max="100" value="${level[key]*100}" data-channel="${key}"></label>`).join('')}</details>
 <button id="resumeFilm"></button>
 <a href="audio/credits.txt" target="_blank" rel="noopener" id="credits"></a>`
 button.insertAdjacentHTML('beforeend','<span></span>')
 function refresh(){
  document.documentElement.lang=settings.lang
  document.title=t('Source Coco · Miami, from the palm','Source Coco · Miami, desde la palma')
  $('models').setAttribute('aria-label',t('Source Coco · From Homestead to your door','Source Coco · De Homestead a tu puerta'))
  const open=t('Sound, voice and language','Sonido, voz e idioma')
  button.title=open; button.setAttribute('aria-label',open)
  button.querySelector('span').textContent=settings.lang.toUpperCase()
  button.classList.toggle('quiet',score.muted)
  $('exitStudio').setAttribute('aria-label',t('Close','Cerrar'))
  $('listenTitle').innerHTML=t('Your <i>guide.</i>','Tu <i>guía.</i>')
  for(const el of panel.querySelectorAll('[data-lang]'))el.setAttribute('aria-pressed',settings.lang===el.dataset.lang)
  $('quote').textContent=lines[settings.lang][keys[index]]||''; $('audition').disabled=index<0
  $('quiet').textContent=score.muted?t('Unmute','Activar'):t('Mute','Silenciar')
  $('audition').textContent=t('Listen','Escuchar')
  $('cc').textContent=t('Captions','Subtítulos')
  $('cc').setAttribute('aria-pressed',settings.cc)
  $('tune').textContent=t('Adjust the mix','Ajustar el sonido')
  $('label-music').textContent=t('Music','Música')
  $('label-voice').textContent=t('Guidance','Voz')
  $('label-world').textContent=t('Ambience & effects','Ambiente y efectos')
  $('resumeFilm').textContent=(promptKey()==='zone'?t('Explore Miami','Explorar Miami'):t('Return to the journey','Volver al recorrido'))+'  ⟶'
  $('credits').textContent=t('AI guidance · Sound credits','Guía de IA · Créditos de sonido')
 }
 function hear(){
  if(index<0)return
  if(!level.voice){
   score.setLevel('voice',1)
   panel.querySelector('[data-channel=voice]').value=100
  }
  score.mute(false);refresh();score.say(keys[index],true)
 }
 for(const el of panel.querySelectorAll('[data-lang]'))el.onclick=()=>{
  if(settings.lang!==el.dataset.lang){settings.lang=el.dataset.lang;try{localStorage.setItem('source-language',settings.lang)}catch{}
   refresh();redraw()}
  if(!score.muted&&level.voice)hear()
 }
 for(const el of panel.querySelectorAll('input'))el.oninput=()=>score.setLevel(el.dataset.channel,+el.value/100)
 $('audition').onclick=hear
 $('quiet').onclick=()=>{score.mute(!score.muted);refresh()}
 $('cc').onclick=()=>{settings.cc=!settings.cc;refresh()}
 $('resumeFilm').onclick=$('exitStudio').onclick=()=>panel.close()
 panel.onclose=()=>{score.cancel();button.focus({preventScroll:true})}
 button.onclick=()=>{
  score.cancel()
  index=keys.indexOf(promptKey())
  refresh();panel.showModal();panel.scrollTop=0
 }
 refresh()
 return refresh
}
