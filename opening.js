// Fifteen seconds of the film before the map, once per visitor. The order film loads behind it.
{
 const params = new URLSearchParams(location.search), KEY = 'sc-opening'
 let seen = false
 try { seen = !!localStorage.getItem(KEY) } catch {}
 // Payment returns, resumed orders and deep links go straight to the order.
 const direct = location.hash || [...params.keys()].some(k => k !== 'lang' && k !== 'opening' && !k.startsWith('utm_'))
 if (!direct && (!seen || params.has('opening'))) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches
  // [start in seconds, English, Spanish]
  const lines = [
   [0, 'Fresh <i>coconut water</i>', 'Agua de <i>coco fresca</i>'],
   [1.5, 'From <i>Homestead</i>', 'Desde <i>Homestead</i>'],
   [3, 'Cut from <i>the palm</i>', 'Del cocotero, <i>recién cortado</i>'],
   [5, 'Cold Reserve, <i>on ice</i>', 'Reserva fría, <i>con hielo</i>'],
   [7, 'Driven to <i>your door</i>', 'Hasta <i>tu puerta</i>'],
   [8.5, 'Opened <i>in front of you</i>', 'Abierto <i>frente a ti</i>'],
   [10.5, 'Strained <i>into glass</i>', 'Colado <i>en vidrio</i>'],
   [12.5, '64 oz glass jar. <i>$100.</i>', 'Frasco de vidrio de 64 oz. <i>$100.</i>']
  ]
  const box = document.createElement('dialog')
  box.id = 'opening'; box.setAttribute('aria-label', 'Source Coco')
  box.innerHTML = `<video ${still ? '' : 'autoplay'} muted playsinline preload="auto" poster="/assets/${still ? 'jar' : 'opening'}.jpg" src="${still ? '' : '/assets/opening.mp4'}"></video><div class="brand">Source <i>Coco</i></div><button type="button" class="hear"></button><h1></h1><button type="button" class="main go"></button>`
  const video = box.querySelector('video'), hear = box.querySelector('.hear'), line = box.querySelector('h1'), go = box.querySelector('.go')
  if (still) { video.removeAttribute('src'); hear.hidden = true }
  const es = () => document.documentElement.lang.startsWith('es')
  let at = still ? 7 : 0
  const words = () => {
   const s = es()
   line.innerHTML = lines[at][s ? 2 : 1]
   go.innerHTML = `<span>${s ? 'Empieza tu cosecha' : 'Start your harvest'}</span><span class="arrow" aria-hidden="true">→</span>`
   hear.textContent = video.muted ? (s ? 'Con sonido' : 'Sound on') : (s ? 'Sin sonido' : 'Sound off')
  }
  video.ontimeupdate = () => {
   let i = lines.length - 1
   while (lines[i][0] > video.currentTime + .1) i--
   if (i !== at) { at = i; words() }
  }
  video.onerror = () => { at = 7; words(); hear.hidden = true; video.poster = '/assets/jar.jpg' }
  hear.onclick = () => {
   video.muted = !video.muted
   if (!video.muted && (video.ended || video.currentTime > 12)) video.currentTime = 0
   video.play().catch(() => {}); words()
  }
  go.onclick = () => box.close()
  box.onclose = () => {
   try { localStorage.setItem(KEY, '1') } catch {}
   window.scStep?.('opening-start')
   video.pause(); video.removeAttribute('src'); video.load(); box.remove(); watch.disconnect()
  }
  const watch = new MutationObserver(words)
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  const lang = params.get('lang') || navigator.language
  if (/^es(?:-|$)/i.test(lang)) document.documentElement.lang = 'es'
  document.body.append(box); words(); box.showModal(); go.focus({ preventScroll: true })
  window.scStep?.('opening')
 }
}
