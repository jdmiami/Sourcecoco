// Opens the 3D jar. The 3D code downloads only when someone asks for it.
window.scJar = {
 // With a frame, the jar replaces whatever the frame held.
 async mount(host, lang, frame) {
  frame?.replaceChildren(host)
  host.classList.add('jar3d')
  host.innerHTML = '<img src="/assets/jar.jpg" alt="">'
  try { return (await import('/jar.js')).mount(host, lang) }
  catch (e) {
   // No WebGL or no connection: the film still stays.
   console.warn(e); host.innerHTML = '<img src="/assets/jar.jpg" alt="64 fl oz">'
  }
 },
 async open() {
  const es = document.documentElement.lang.startsWith('es'), box = document.createElement('dialog')
  box.id = 'jarView'; box.setAttribute('aria-label', es ? 'El frasco en 3D' : 'The jar in 3D')
  box.innerHTML = `<button type="button" class="shut">${es ? 'Cerrar' : 'Close'} ×</button><h2>${es ? 'Tu <i>frasco.</i>' : 'Your <i>jar.</i>'}</h2><div></div><small>${es ? 'Arrástralo para girarlo. Valores típicos del USDA.' : 'Drag to turn it. Typical USDA values.'}</small>`
  document.body.append(box); box.showModal()
  let off, shut = false
  box.querySelector('.shut').onclick = () => box.close()
  box.onclose = () => { shut = true; off?.(); box.remove() }
  window.scStep?.('jar')
  off = await this.mount(box.querySelector('div'), es ? 'es' : 'en')
  if (shut) off?.()
 }
}
