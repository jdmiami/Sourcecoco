export function installMixer(score,promptKey,redraw){
 const $=id=>document.getElementById(id), panel=$('studio'), button=$('sound')
 const {settings,lines,level}=score, keys=Object.keys(lines.en)
 const t=(en,es)=>settings.lang==='es'?es:en
 let index=0
 const wave=seed=>Array.from({length:30},(_,i)=>{
  const a=Math.sin((i+seed)*.36),b=Math.sin(i*4.1+seed)
  return '<i style="height:'+Math.round(4+26*a*a*(.67+.33*b))+'px"></i>'
 }).join('')
 panel.innerHTML=`
 <div class="mast"><span>Source <i>Coco</i></span><button id="exitStudio">×</button></div>
 <h2 id="listenTitle"></h2>
 <div class="tabs"><button lang="en" data-lang="en">English</button><button lang="es" data-lang="es">Español</button></div>
 <div class="takes">${['a','b'].map((id,i)=>`<button data-host="${id}"><span class="playmark" aria-hidden="true"></span><span class="wave" aria-hidden="true">${wave(i*8+3)}</span><strong></strong></button>`).join('')}</div>
 <div class="samples"><button id="prevLine">‹</button><div><div id="number"></div><div id="quote" aria-live="polite"></div></div><button id="nextLine">›</button></div>
 <div class="switches"><button id="quiet"></button><button id="audition"></button><button id="cc"></button></div>
 <details><summary id="tune"></summary>${Object.keys(level).map(key=>`<label><span id="label-${key}"></span><input type="range" min="0" max="100" value="${level[key]*100}" data-channel="${key}"></label>`).join('')}</details>
 <button id="resumeFilm"></button>
 <div class="downloads"><span id="mixtext"></span><a href="journey.mp4" target="_blank" rel="noopener" id="chilled"></a><a href="natural.mp4" target="_blank" rel="noopener">Natural</a></div>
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
  $('listenTitle').innerHTML=t('Choose a <i>voice.</i>','Elige una <i>voz.</i>')
  for(const el of panel.querySelectorAll('[data-lang]'))el.setAttribute('aria-pressed',settings.lang===el.dataset.lang)
  for(const el of panel.querySelectorAll('[data-host]')){
   const label=el.dataset.host==='a'?t('A · Serene','A · Serena'):t('B · Warm','B · Cálida')
   el.setAttribute('aria-pressed',settings.host===el.dataset.host)
   el.querySelector('strong').textContent=label
   el.setAttribute('aria-label',t('Play voice ','Escuchar voz ')+label)
  }
  $('number').textContent=t('GUIDE','GUÍA')+'  '+String(index+1).padStart(2,'0')+' / '+keys.length
  $('quote').textContent=lines[settings.lang][keys[index]]
  $('prevLine').setAttribute('aria-label',t('Previous line','Frase anterior'))
  $('nextLine').setAttribute('aria-label',t('Next line','Siguiente frase'))
  $('quiet').textContent=score.muted?t('Unmute','Activar'):t('Mute','Silenciar')
  $('audition').textContent=t('Play voice ','Oír voz ')+settings.host.toUpperCase()
  $('cc').textContent=t('Captions','Subtítulos')
  $('cc').setAttribute('aria-pressed',settings.cc)
  $('tune').textContent=t('Adjust the mix','Ajustar el sonido')
  $('label-music').textContent=t('Music','Música')
  $('label-voice').textContent=t('Guidance','Voz')
  $('label-world').textContent=t('Ambience & effects','Ambiente y efectos')
  $('resumeFilm').textContent=(promptKey()==='zone'?t('Explore Miami','Explorar Miami'):t('Return to the journey','Volver al recorrido'))+'  ⟶'
  $('mixtext').textContent=t('Films without speech','Películas sin voz')
  $('chilled').textContent=t('Cold Reserve','Reserva fría')
  $('credits').textContent=t('AI voices · Sound credits','Voces de IA · Créditos de sonido')
 }
 function hear(){
  if(!level.voice){
   score.setLevel('voice',1)
   panel.querySelector('[data-channel=voice]').value=100
  }
  score.mute(false);refresh();score.say(keys[index],true)
 }
 for(const el of panel.querySelectorAll('[data-lang]'))el.onclick=()=>{
  if(settings.lang!==el.dataset.lang){settings.lang=el.dataset.lang;refresh();redraw()}
  if(!score.muted&&level.voice)hear()
 }
 for(const el of panel.querySelectorAll('[data-host]'))el.onclick=()=>{settings.host=el.dataset.host;hear()}
 for(const el of panel.querySelectorAll('input'))el.oninput=()=>score.setLevel(el.dataset.channel,+el.value/100)
 $('prevLine').onclick=()=>{index=(index+keys.length-1)%keys.length;hear()}
 $('nextLine').onclick=()=>{index=(index+1)%keys.length;hear()}
 $('audition').onclick=hear
 $('quiet').onclick=()=>{score.mute(!score.muted);refresh()}
 $('cc').onclick=()=>{settings.cc=!settings.cc;refresh()}
 $('resumeFilm').onclick=$('exitStudio').onclick=()=>panel.close()
 panel.onclose=()=>{score.cancel();button.focus({preventScroll:true})}
 button.onclick=()=>{
  score.cancel()
  index=Math.max(0,keys.indexOf(promptKey()||score.key))
  refresh();panel.showModal();panel.scrollTop=0
 }
 refresh()
 return refresh
}
