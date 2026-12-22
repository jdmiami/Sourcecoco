// Coconuts to find along the film. Each opens one fact card.
{
 const facts = {
  1: ['harvest', 'Sealed by <i>nature.</i>', 'Sellado por la <i>naturaleza.</i>',
   'The water stays inside the whole green coconut from Homestead to your door. We open it in front of you.',
   'El agua viaja dentro del coco verde entero, de Homestead a tu puerta. Lo abrimos frente a ti.'],
  2: ['nutrition', 'What’s in a <i>cup.</i>', 'Qué hay en una <i>taza.</i>',
   '<b>46</b> calories<br><b>600 mg</b> potassium<br><b>60 mg</b> magnesium<br><b>6 g</b> natural sugar, none added',
   '<b>46</b> calorías<br><b>600 mg</b> de potasio<br><b>60 mg</b> de magnesio<br><b>6 g</b> de azúcar natural, sin azúcar añadida',
   'Typical USDA values for 8 fl oz. Every coconut varies.', 'Valores típicos del USDA para 8 oz líquidas. Cada coco varía.'],
  3: ['freshness', 'Seven days, <i>cold.</i>', 'Siete días, <i>en frío.</i>',
   'Refrigerate your jar right away at 40°F or below and finish it within 7 days. Nothing is added to make it last longer.',
   'Refrigera el frasco enseguida a 40°F (4°C) o menos y termínalo en 7 días. No añadimos nada para que dure más.'],
  6: ['hydration', 'Made for <i>Miami heat.</i>', 'Para el <i>calor de Miami.</i>',
   'In a small 2026 study, coconut water rehydrated athletes as well as a sports drink after hard exercise.',
   'En un estudio pequeño de 2026, el agua de coco rehidrató a deportistas tan bien como una bebida deportiva tras un ejercicio intenso.',
   'It is rich in potassium. Ask your doctor first if you have kidney disease or limit potassium.', 'Contiene mucho potasio. Consulta a tu médico si tienes enfermedad renal o limitas el potasio.']
 }
 const game = document.getElementById('game'), total = Object.keys(facts).length, found = new Set()
 const spot = document.createElement('button'), card = document.createElement('dialog')
 spot.id = 'spot'; spot.type = 'button'; spot.hidden = true
 card.id = 'find'; card.setAttribute('aria-labelledby', 'findTitle')
 game.append(spot); document.body.append(card)
 const es = () => document.documentElement.lang.startsWith('es')
 const draw = () => {
  const step = game.dataset.decision, fact = facts[step]
  spot.hidden = !fact
  if (!fact) return
  const got = found.has(step)
  spot.classList.toggle('got', got)
  spot.setAttribute('aria-label', (es() ? 'Descubre un dato del coco' : 'Discover a coconut fact') + ` · ${found.size}/${total}`)
  const html = `<span aria-hidden="true"></span>${found.size}/${total}`
  if (spot.innerHTML !== html) spot.innerHTML = html
 }
 spot.onclick = () => {
  const step = game.dataset.decision, fact = facts[step]
  if (!fact) return
  const s = es(), note = fact[s ? 6 : 5]
  found.add(step)
  window.scStep?.('found-' + fact[0])
  const done = found.size === total ? (s ? 'Los encontraste todos.' : 'You found them all.') : `${found.size}/${total}`
  card.innerHTML = `<button class="shut">${s ? 'Cerrar' : 'Close'} ×</button><small>${s ? 'Descubrimiento' : 'Discovery'} · ${done}</small><h2 id="findTitle">${fact[s ? 2 : 1]}</h2><p>${fact[s ? 4 : 3]}</p>${note ? `<p class="note">${note}</p>` : ''}${step === '2' ? `<button class="see">${s ? 'Gira el frasco en 3D' : 'Turn the jar in 3D'}</button>` : ''}<a target="_blank" rel="noopener" href="/coconut.html${s ? '?lang=es' : ''}">${s ? 'Guía del coco' : 'The coconut guide'}</a>`
  card.querySelector('.shut').onclick = () => card.close()
  const see = card.querySelector('.see')
  if (see) see.onclick = () => { card.close(); window.scJar.open() }
  card.showModal(); draw()
 }
 new MutationObserver(draw).observe(game, { attributes: true, attributeFilter: ['data-decision', 'class'] })
 new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
 draw()
}
