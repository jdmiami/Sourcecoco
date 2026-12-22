// The 64 fl oz jar from the film, to turn, open and drink from.
// Build: esbuild source/jar.js --bundle --minify --format=esm --outfile=jar.js
import {
  CatmullRomCurve3, DoubleSide, Group, LatheGeometry, Mesh, MeshPhysicalMaterial,
 MeshStandardMaterial, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, ShaderMaterial, SRGBColorSpace, TextureLoader, TubeGeometry, Vector2, Vector3, WebGLRenderer
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import flow from './flow.json'

const K = flow.factor * .01, CUPS = 8, SEG = 96
const wall = flow.wall.map(([y, r]) => [r * K * .992, y * K])
const LOW = 12.5 * K, HIGH = 138 * K, RIM = 162.55 * K
const radius = y => {
 const i = wall.findIndex(p => p[1] >= y)
 if (i <= 0) return wall[i ? wall.length - 1 : 0][0]
 const [r, a] = wall[i - 1], [R, b] = wall[i]
 return r + (y - a) * (R - r) / (b - a)
}
const lathe = (points, n = SEG) => new LatheGeometry(points.map(([r, y]) => new Vector2(r, y)), n)

export function mount(host, lang = 'en') {
 const es = lang === 'es', say = (en, sp) => es ? sp : en
 host.classList.add('jar3d')
 host.innerHTML = `<canvas tabindex="0" role="img" aria-label="${say('64 ounce glass jar of coconut water. Drag or use the arrow keys to turn it.', 'Frasco de vidrio de 64 onzas con agua de coco. Arrastra o usa las flechas para girarlo.')}"></canvas><p aria-live="polite"></p><div><button type="button" data-do="drink"></button><button type="button" data-do="lid"></button></div>`
 const canvas = host.querySelector('canvas'), note = host.querySelector('p')
 const [drink, lidButton] = host.querySelectorAll('button')
 const renderer = new WebGLRenderer({ canvas, antialias: true })
 renderer.toneMapping = NeutralToneMapping
 renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
 const scene = new Scene(), camera = new PerspectiveCamera(27, 1, .1, 50)
 const pmrem = new PMREMGenerator(renderer), room = new RoomEnvironment()
 const env = pmrem.fromScene(room, .03)
 scene.environment = env.texture
 // The film's own table, out of focus. Glass and water refract it.
 const backdrop = new TextureLoader().load('/assets/bench.jpg', () => wake()); backdrop.colorSpace = SRGBColorSpace
 scene.background = backdrop
 const jar = new Group(), lid = new Group()
 scene.add(jar); jar.add(lid)

 const glass = new MeshPhysicalMaterial({ color: 0xf4fbf6, roughness: .02, transmission: 1, thickness: .12, ior: 1.45, attenuationColor: 0xbfe0cf, attenuationDistance: 6, envMapIntensity: 1.25 })
 const steel = new MeshStandardMaterial({ color: 0xc9cdd0, metalness: 1, roughness: .24 })
 // The film's embossing on the front third of the outer wall, mapped as in the film.
 const stamp = new TextureLoader().load('/assets/relief.png', () => wake()); stamp.anisotropy = 8
 glass.bumpMap = stamp; glass.bumpScale = 2.6
 const shell = lathe(flow.profile.map(([r, y]) => [r * K, y * K]), 192), at = shell.attributes.position, uv = shell.attributes.uv
 for (let i = 0; i < at.count; i++) {
  // Past the artwork the texture clamps to its blank edge.
  uv.setXY(i, .5 + Math.atan2(at.getX(i), at.getZ(i)) / 2.31, i % flow.profile.length < 15 ? (at.getY(i) / K - 13) / 109 : 2)
 }
 jar.add(new Mesh(shell, glass))
 const thread = Array.from({ length: 161 }, (_, i) => {
  const t = -.72 + i / 160 * 3.29 * Math.PI
  return new Vector3(30.2 * K * Math.sin(t), (150.6 + 8.8 * i / 160) * K, 30.2 * K * Math.cos(t))
 })
 const plain = glass.clone(); plain.bumpMap = null
 jar.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(thread), 200, .75 * K, 8), plain))

 const band = lathe([[30.6, 0], [31.6, .4], [32, 1.4], [31.5, 2.2], [31.9, 3.4], [31.8, 11.6], [31, 12.7], [28.4, 12.9]].map(([r, y]) => [r * K, y * K]), 384)
 const p = band.attributes.position
 for (let i = 0; i < p.count; i++) if (p.getY(i) > 3 * K && p.getY(i) < 12 * K) {
  const k = 1 + .007 * Math.cos(96 * Math.atan2(p.getX(i), p.getZ(i)))
  p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k)
 }
 band.computeVertexNormals()
 const cap = steel.clone(); cap.side = DoubleSide
 lid.add(new Mesh(band, cap), new Mesh(lathe([[0, 12.4], [24, 12.4], [25.2, 12.9], [28.6, 12.9]].map(([r, y]) => [r * K, y * K])), cap))
 const LID = RIM - 12.2 * K
 lid.position.y = LID

 // Water: walls follow the glass, the surface leans with the spin.
 const RINGS = 26, TOP = 10
 const body = lathe([...Array(RINGS + TOP + 1)].map(() => [1, 0])), xyz = body.attributes.position, stride = RINGS + TOP + 1
 // A full jar bends the room like a lens: sample the backdrop flipped, then add the edge and the surface.
 const fluid = new ShaderMaterial({
  side: DoubleSide,
  uniforms: { room: { value: backdrop } },
  vertexShader: `varying vec3 n; varying vec3 e; varying vec4 c;
   void main() { vec4 v = modelViewMatrix * vec4(position, 1.); n = normalMatrix * normal; e = -v.xyz; c = gl_Position = projectionMatrix * v; }`,
  fragmentShader: `uniform sampler2D room; varying vec3 n; varying vec3 e; varying vec4 c;
   void main() {
    vec3 N = normalize(n), E = normalize(e); if (dot(N, E) < 0.) N = -N;
    float top = smoothstep(.6, .95, abs(N.y)), rim = pow(1. - max(dot(N, E), 0.), 3.);
    vec2 at = c.xy / c.w * .5 + .5;
    vec3 seen = texture2D(room, clamp(at - vec2(N.x * .42, N.y * .1), .01, .99)).rgb;
    vec3 col = seen * vec3(.93, .96, .88) + vec3(.035, .04, .028);
    col = mix(col, col * .45, rim * (1. - top)); col = mix(col, vec3(.55, .6, .52), top * .4);
    gl_FragColor = vec4(col, 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 const water = new Mesh(body, fluid)
 water.frustumCulled = false
 jar.add(water)
 const pour = (level, lean) => {
  for (let s = 0; s <= SEG; s++) {
   const a = s / SEG * Math.PI * 2, sn = Math.sin(a), cs = Math.cos(a)
   for (let k = 0; k < stride; k++) {
    const edge = Math.min(k / RINGS, 1), inner = k > RINGS ? 1 - (k - RINGS) / TOP : 1
    const surface = level + lean * sn * inner
    const y = k <= RINGS ? 5.8 * K + (surface - 5.8 * K) * edge : surface
    const r = radius(Math.max(y, 5.8 * K)) * inner * (k ? 1 : .96)
    xyz.setXYZ(s * stride + k, r * sn, y, r * cs)
   }
  }
  xyz.needsUpdate = true
  body.computeVertexNormals()
 }

 const pool = new ShaderMaterial({
  transparent: true, depthWrite: false,
  vertexShader: 'varying vec2 at; void main() { at = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: 'varying vec2 at; void main() { gl_FragColor = vec4(.05, .025, .012, .7 * smoothstep(.5, .2, length(at))); }'
 })
 const shadow = new Mesh(new PlaneGeometry(2.1, 2.1), pool); shadow.rotation.x = -Math.PI / 2; shadow.position.y = -.01
 scene.add(shadow)

 let cups = CUPS, open = false, level = LOW, rise = 0, yaw = -.45, speed = .25, tilt = .2, lean = 0, leanSpeed = 0
 let dragging = false, x0 = 0, y0 = 0, last = 0, raf = 0, drawnLevel, drawnSlope, visible = true, gone = false
 const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
 const goal = () => cups ? LOW + (HIGH - LOW) * cups / CUPS : 6.6 * K
 if (calm) { level = goal(); speed = 0 }
 const words = () => {
  note.textContent = cups === CUPS ? say('64 fl oz. Eight cups.', '64 onzas líquidas. Ocho tazas.')
   : cups ? say(`${cups} ${cups === 1 ? 'cup' : 'cups'} left. ${CUPS - cups} poured, about ${((CUPS - cups) * 600).toLocaleString('en-US')} mg of potassium.`, `${cups === 1 ? 'Queda 1 taza' : `Quedan ${cups} tazas`}. ${CUPS - cups} ${cups === CUPS - 1 ? 'servida' : 'servidas'}, unos ${((CUPS - cups) * 600).toLocaleString('en-US')} mg de potasio.`)
   : say('Empty. Leave the rinsed jar out at your next delivery.', 'Vacío. Deja el frasco enjuagado para tu próxima entrega.')
  drink.textContent = cups ? say('Pour a cup', 'Servir una taza') : say('Fill it again', 'Llenar de nuevo')
  lidButton.textContent = open ? say('Close the lid', 'Cerrar la tapa') : say('Open the lid', 'Abrir la tapa')
 }
 drink.onclick = () => { if (cups) { cups--; open = true; leanSpeed += 1.3 } else cups = CUPS; words(); wake() }
 lidButton.onclick = () => { open = !open; words(); wake() }
 canvas.onpointerdown = e => { dragging = true; x0 = e.clientX; y0 = e.clientY; canvas.setPointerCapture(e.pointerId); wake() }
 canvas.onpointermove = e => {
  if (!dragging) return
  const dx = e.clientX - x0; x0 = e.clientX
  yaw += dx * .011; speed = dx * .35
  leanSpeed += dx * .012
  tilt = Math.max(.04, Math.min(.6, tilt + (e.clientY - y0) * .004)); y0 = e.clientY
 }
 canvas.onpointerup = canvas.onpointercancel = () => { dragging = false }
 canvas.onkeydown = e => {
  const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
  if (d) { e.preventDefault(); yaw += d * .25; leanSpeed += d * .5; wake() }
 }
 const size = () => {
  const { clientWidth: w, clientHeight: h } = canvas
  if (!w || !h) return
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); wake()
 }
 const draw = now => {
  raf = 0
  if (gone || !visible) return
  const dt = Math.min(.04, (now - last) / 1000 || .016); last = now
  if (!dragging) { yaw += speed * dt; speed += ((calm ? 0 : .25) - speed) * Math.min(1, dt * 1.6) }
  leanSpeed += (-lean * 95 - leanSpeed * 2.6) * dt
  lean = Math.max(-.12, Math.min(.12, lean + leanSpeed * dt))
  level += (goal() - level) * Math.min(1, dt * (calm ? 60 : 2.4))
  rise += ((open ? 1 : 0) - rise) * Math.min(1, dt * (calm ? 60 : 5))
  lid.position.set(rise * .12, LID + rise * .34, 0); lid.rotation.set(0, -rise * 5, rise * -.22)
  jar.rotation.y = yaw
  // The lean stays with the viewer while the jar turns.
  water.rotation.y = -yaw + Math.PI / 2
  const slope = lean * Math.min(1, cups)
  if (level !== drawnLevel || slope !== drawnSlope) pour(drawnLevel = level, drawnSlope = slope)
  const far = Math.max(7.6, 4.6 / camera.aspect), mid = 1.42
  camera.position.set(0, mid + Math.sin(tilt) * far, Math.cos(tilt) * far); camera.lookAt(0, mid, 0)
  renderer.render(scene, camera)
  host.dataset.ready = '1'
  if (!calm || dragging || Math.abs(leanSpeed) > .01 || Math.abs(goal() - level) > .001 || Math.abs((open ? 1 : 0) - rise) > .002) wake()
 }
 const wake = () => { if (!raf && !gone && visible) raf = requestAnimationFrame(draw) }
 const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() }); seen.observe(canvas)
 const fit = new ResizeObserver(size); fit.observe(canvas)
 words(); size()
 return () => {
  gone = true; cancelAnimationFrame(raf); seen.disconnect(); fit.disconnect()
  scene.traverse(o => { o.geometry?.dispose(); o.material?.dispose() })
  env.dispose(); backdrop.dispose(); stamp.dispose(); pmrem.dispose(); room.dispose(); renderer.dispose(); renderer.forceContextLoss(); host.replaceChildren()
 }
}
