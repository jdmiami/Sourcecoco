/**
 * Source Coco — Real-Time 60fps 3D Photorealistic WebGL2 PBR Studio Stage
 * Renders sculpted high-poly 3D studio assets (young green Miami coconut, botanical calyx,
 * conical cork, 304 INOX furador, brushed steel pitcher, refractive embossed Ball® Mason jar +
 * knurled lid, living 3D Miami palms, textured teak plinth & golden-hour coastal bokeh)
 * on a continuous bidirectional choreography timeline with camera-first forward & rewind glides.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const HERO_GLB = './preview-3d/assets/studio_hero_m1.glb';
const CALYX_GLB = './studio/viewer/coco_flower_cap.glb';
const CORK_GLB = './studio/viewer/coconut_conical_cork.glb';
const BALL_NOR = './preview-3d/assets/ball_emboss_nor.png';
const BALL_BUMP = './preview-3d/assets/ball_emboss_bump.png';
const TEAK_DIFF = './preview-3d/assets/teak_diff.webp';
const TEAK_NOR = './preview-3d/assets/teak_nor.webp';
const TEAK_ROUGH = './preview-3d/assets/teak_rough.webp';
const COASTAL_BOKEH = './preview-3d/assets/miami_coastal_bokeh.jpg';
const BARK_DIFF = './assets/bark_diff.jpg';

const PLATES = [
  ['PLATE I · PALM GROVE', 'MIAMI HARVEST · GOLDEN HOUR'],
  ['PLATE II · 304 STEEL BORE', 'CALYX PRY & CONICAL CORK'],
  ['PLATE III · BALL® GLASS', 'COLD GRAVITY POUR · 36°F'],
  ['PLATE IV · SEALED 36°F', '64 OZ GLASS · READY TO DISPATCH'],
];

const INTRO_DURATION = 1.15;
const MARKS = [0.0, 4.30, 8.10, 9.95];
const MASTER_END = 9.95;

const $ = (id) => document.getElementById(id);
const canvas = $('ln-stage-canvas');
const stageEl = $('ln-stage-frame') || canvas?.parentElement;
const plateNumEl = $('ln-plate-num');
const plateCapEl = $('ln-plate-caption');
const stepPips = Array.from(document.querySelectorAll('[data-plate-step]'));
const reducedMotionMQ = window.matchMedia?.('(prefers-reduced-motion: reduce)');
let reducedMotion = reducedMotionMQ?.matches || false;

// ---------------------------------------------------------------------------
// Math & Easing Helpers
// ---------------------------------------------------------------------------
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const easeInOutCubic = (t) => {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

// ---------------------------------------------------------------------------
// Camera Choreography Beats (4:5 Portrait Magazine Framing + Responsive Aspect)
// ---------------------------------------------------------------------------
function getCameraBeat(step) {
  const beats = [
    // Plate I: Wide 3D coastal tableau — arching palms overhead, full studio ensemble cleanly framed
    {
      pos: new THREE.Vector3(0.004, 0.278, 0.905),
      target: new THREE.Vector3(0.002, 0.122, -0.015),
      fov: 39,
      parX: 0.026,
      parY: 0.014,
    },
    // Plate II: Macro framing on young coconut + calyx pry + 304 steel bore + cork extraction
    {
      pos: new THREE.Vector3(-0.066, 0.304, 0.665),
      target: new THREE.Vector3(-0.132, 0.148, 0.022),
      fov: 38,
      parX: 0.016,
      parY: 0.010,
    },
    // Plate III: Studio glide framing tilted pitcher pouring prominent stream into embossed Ball® jar
    {
      pos: new THREE.Vector3(0.045, 0.274, 0.680),
      target: new THREE.Vector3(0.066, 0.126, 0.004),
      fov: 38,
      parX: 0.018,
      parY: 0.010,
    },
    // Plate IV: Collector's hero still-life — sealed brim-full Ball® jar flanked by pitcher, coconut & furador
    {
      pos: new THREE.Vector3(-0.015, 0.264, 0.970),
      target: new THREE.Vector3(-0.026, 0.108, 0.004),
      fov: 38,
      parX: 0.022,
      parY: 0.012,
    },
  ];
  return beats[clamp(step, 0, 3)];
}

// ---------------------------------------------------------------------------
// Procedural Studio Softbox IBL & Ground Contact Shadow Helpers
// ---------------------------------------------------------------------------
function createContactShadowTexture() {
  const s = 256;
  const cv = document.createElement('canvas');
  cv.width = s;
  cv.height = s;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, s * 0.06, s / 2, s / 2, s * 0.48);
  g.addColorStop(0.0, 'rgba(18, 12, 7, 0.56)');
  g.addColorStop(0.45, 'rgba(18, 12, 7, 0.26)');
  g.addColorStop(0.78, 'rgba(18, 12, 7, 0.06)');
  g.addColorStop(1.0, 'rgba(18, 12, 7, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(cv);
}

function buildLuxuryStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  // Deep studio charcoal-amber shell gives brushed steel and glass rich specular contrast
  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(12, 32, 16),
    new THREE.MeshBasicMaterial({ color: '#2b241e', side: THREE.BackSide })
  );
  envScene.add(shell);

  const addPanel = (w, h, color, pos, rotY = 0, rotX = 0) => {
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    panel.position.set(pos[0], pos[1], pos[2]);
    panel.rotation.set(rotX, rotY, 0);
    envScene.add(panel);
  };

  // Warm Miami golden-hour overhead softbox
  addPanel(10, 6, new THREE.Color(3.6, 3.1, 2.55), [0, 6.2, 0.5], 0, Math.PI / 2);
  // Tall right-side golden sunset window strip for vertical specular gleam on Pitcher & Ball® Jar
  addPanel(2.4, 7.5, new THREE.Color(5.2, 4.1, 2.95), [5.8, 2.2, 1.8], -Math.PI * 0.42, 0);
  // Soft cool coastal sky left fill strip
  addPanel(3.0, 6.5, new THREE.Color(2.4, 2.85, 3.3), [-6.2, 2.5, 2.2], Math.PI * 0.40, 0);
  // Warm backlit sunset horizon glow behind the glass jar
  addPanel(9.0, 3.2, new THREE.Color(3.8, 2.75, 1.85), [0, 1.6, -7.2], 0, 0);
  // Dark negative-fill gobos on front-left & front-right so brushed 304 steel reads unmistakably metallic
  addPanel(2.6, 8.0, new THREE.Color(0.08, 0.07, 0.07), [-3.6, 1.8, 5.2], Math.PI * 0.18, 0);
  addPanel(2.4, 8.0, new THREE.Color(0.09, 0.08, 0.08), [3.8, 1.8, 5.2], -Math.PI * 0.18, 0);
  // Warm teak table bounce underneath
  addPanel(14, 14, new THREE.Color(0.55, 0.36, 0.22), [0, -4.0, 0], 0, -Math.PI / 2);

  const envRT = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return envRT.texture;
}


// ---------------------------------------------------------------------------
// Procedural 3D Living Miami Coconut Palm & Hanging Coconut Cluster
// ---------------------------------------------------------------------------
function buildLivingPalmEnvironment(trunkMat, frondMat, nutMat) {
  const palmRoot = new THREE.Group();
  const animatedFronds = [];
  const hangingClusters = [];

  function registerMesh(mesh, mat) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.material = mat;
    return mesh;
  }

  function createPalmFrond(len, width, leafletPairs, droop, phase) {
    const frondGroup = new THREE.Group();
    frondGroup.userData.phase = phase;
    frondGroup.userData.baseRot = new THREE.Euler();

    const rachisPts = [];
    for (let i = 0; i <= 10; i++) {
      const s = i / 10;
      rachisPts.push(new THREE.Vector3(0, Math.sin(s * Math.PI * 0.72) * len * 0.18 - s * s * droop, s * len));
    }
    const rachisCurve = new THREE.CatmullRomCurve3(rachisPts);
    const rachisGeo = new THREE.TubeGeometry(rachisCurve, 12, 0.0042, 5, false);
    frondGroup.add(registerMesh(new THREE.Mesh(rachisGeo, frondMat), frondMat));

    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    let vCount = 0;

    for (let i = 1; i <= leafletPairs; i++) {
      const s = i / (leafletPairs + 1);
      const base = rachisCurve.getPoint(s);
      const env = Math.sin(Math.pow(s, 0.72) * Math.PI);
      const lLen = width * env * (0.85 + 0.25 * Math.sin(i * 4.3));
      const lHalfW = 0.0085 * (0.65 + 0.35 * env);

      for (let side = -1; side <= 1; side += 2) {
        const sweepZ = s * 0.24 * lLen;
        const midX = base.x + side * lLen * 0.54;
        const midY = base.y + 0.012 * env - lLen * 0.16;
        const midZ = base.z + sweepZ * 0.55;

        const tipX = base.x + side * lLen * 0.96;
        const tipY = base.y - lLen * 0.48;
        const tipZ = base.z + sweepZ;

        const verts = [
          [base.x, base.y, base.z - lHalfW * 0.6],
          [base.x, base.y, base.z + lHalfW * 0.6],
          [midX, midY + 0.004, midZ - lHalfW],
          [midX, midY + 0.004, midZ + lHalfW],
          [tipX, tipY, tipZ],
        ];
        const nx = side * 0.22, ny = 0.92, nz = 0.28;
        for (const v of verts) {
          positions.push(v[0], v[1], v[2]);
          normals.push(nx, ny, nz);
          uvs.push(s, 0.5);
        }
        indices.push(
          vCount + 0, vCount + 1, vCount + 2,
          vCount + 1, vCount + 3, vCount + 2,
          vCount + 2, vCount + 3, vCount + 4
        );
        vCount += 5;
      }
    }

    const leafGeo = new THREE.BufferGeometry();
    leafGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    leafGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    leafGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    leafGeo.setIndex(indices);
    leafGeo.computeVertexNormals();
    frondGroup.add(registerMesh(new THREE.Mesh(leafGeo, frondMat), frondMat));

    animatedFronds.push(frondGroup);
    return frondGroup;
  }

  // 1. Sweeping Left Coastal Coconut Palm rising behind left edge of teak table
  const trunkPts = [
    new THREE.Vector3(-0.43, -0.06, -0.44),
    new THREE.Vector3(-0.37,  0.14, -0.42),
    new THREE.Vector3(-0.29,  0.31, -0.39),
    new THREE.Vector3(-0.18,  0.43, -0.35),
  ];
  const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 30, 0.026, 16, false);
  const tp = trunkGeo.attributes.position;
  for (let i = 0; i < tp.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(tp, i);
    const s = clamp((v.y + 0.06) / 0.50, 0, 1);
    const c = trunkCurve.getPoint(s);
    const dir = v.clone().sub(c);
    const taper = lerp(1.32, 0.62, s) * (1.0 + 0.09 * Math.sin(s * 54.0));
    v.copy(c).addScaledVector(dir, taper);
    tp.setXYZ(i, v.x, v.y, v.z);
  }
  trunkGeo.computeVertexNormals();
  palmRoot.add(registerMesh(new THREE.Mesh(trunkGeo, trunkMat), trunkMat));

  const crown = new THREE.Group();
  crown.position.copy(trunkPts[3]);
  palmRoot.add(crown);

  const frondSpecs = [
    { ry:  0.18, rx: -0.26, len: 0.42, w: 0.088, pairs: 17, droop: 0.14, ph: 0.0 },
    { ry:  0.76, rx: -0.18, len: 0.46, w: 0.092, pairs: 18, droop: 0.16, ph: 0.9 },
    { ry:  1.34, rx: -0.12, len: 0.48, w: 0.096, pairs: 19, droop: 0.18, ph: 1.7 },
    { ry:  1.95, rx: -0.22, len: 0.43, w: 0.086, pairs: 17, droop: 0.15, ph: 2.5 },
    { ry:  2.62, rx: -0.30, len: 0.38, w: 0.082, pairs: 15, droop: 0.12, ph: 3.3 },
    { ry: -0.52, rx: -0.32, len: 0.40, w: 0.084, pairs: 16, droop: 0.14, ph: 4.1 },
    { ry: -1.18, rx: -0.24, len: 0.36, w: 0.078, pairs: 14, droop: 0.13, ph: 4.9 },
    { ry:  1.05, rx: -0.56, len: 0.35, w: 0.075, pairs: 15, droop: 0.08, ph: 5.5 },
    { ry:  0.42, rx: -0.62, len: 0.32, w: 0.072, pairs: 14, droop: 0.07, ph: 6.1 },
  ];
  for (const fs of frondSpecs) {
    const f = createPalmFrond(fs.len, fs.w, fs.pairs, fs.droop, fs.ph);
    f.rotation.set(fs.rx, fs.ry, 0);
    f.userData.baseRot.copy(f.rotation);
    crown.add(f);
  }

  const cluster = new THREE.Group();
  cluster.position.set(0.015, -0.025, 0.018);
  const nutGeo = new THREE.SphereGeometry(0.026, 24, 18);
  nutGeo.scale(0.92, 1.12, 0.92);
  const nutOffsets = [
    [-0.022, -0.020,  0.018],
    [ 0.024, -0.018,  0.020],
    [ 0.000, -0.036,  0.028],
    [-0.014, -0.044, -0.008],
    [ 0.022, -0.042, -0.006],
  ];
  for (const [nx, ny, nz] of nutOffsets) {
    const nMesh = registerMesh(new THREE.Mesh(nutGeo, nutMat), nutMat);
    nMesh.position.set(nx, ny, nz);
    cluster.add(nMesh);
  }
  crown.add(cluster);
  hangingClusters.push(cluster);

  // 2. Right Framing Overhead Canopy Fronds
  const rightCrown = new THREE.Group();
  rightCrown.position.set(0.46, 0.44, -0.32);
  palmRoot.add(rightCrown);
  const rSpecs = [
    { ry: -1.42, rx: -0.16, len: 0.46, w: 0.092, pairs: 17, droop: 0.16, ph: 1.3 },
    { ry: -1.92, rx: -0.22, len: 0.42, w: 0.086, pairs: 16, droop: 0.15, ph: 2.8 },
    { ry: -0.96, rx: -0.28, len: 0.38, w: 0.080, pairs: 15, droop: 0.12, ph: 4.2 },
  ];
  for (const rs of rSpecs) {
    const f = createPalmFrond(rs.len, rs.w, rs.pairs, rs.droop, rs.ph);
    f.rotation.set(rs.rx, rs.ry, 0);
    f.userData.baseRot.copy(f.rotation);
    rightCrown.add(f);
  }

  return { palmRoot, crown, animatedFronds, hangingClusters };
}

// ---------------------------------------------------------------------------
// Main Stage Controller
// ---------------------------------------------------------------------------
if (canvas) {
  const isMobile = window.matchMedia?.('(max-width: 768px)').matches || false;
  canvas.style.cursor = 'pointer';

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  const glCtx = renderer.getContext();
  let glRendererStr = String(glCtx.getParameter(glCtx.RENDERER) || '');
  let isLowPowerGL = /llvmpipe|swiftshader|softpipe|mesa/i.test(glRendererStr);
  if (!isLowPowerGL && typeof navigator !== 'undefined' && !/firefox/i.test(navigator.userAgent)) {
    const dbgInfo = glCtx.getExtension('WEBGL_debug_renderer_info');
    if (dbgInfo) {
      glRendererStr = String(glCtx.getParameter(dbgInfo.UNMASKED_RENDERER_WEBGL) || glRendererStr);
      isLowPowerGL = /llvmpipe|swiftshader|softpipe|mesa/i.test(glRendererStr);
    }
  }
  let slowFrames = 0;

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.transmissionResolutionScale = isLowPowerGL ? 0.36 : isMobile ? 0.48 : 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.autoClear = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e9dfd0');

  const camera = new THREE.PerspectiveCamera(38, 4 / 5, 0.02, 25);
  const initBeat = getCameraBeat(0);
  const camCur = {
    pos: initBeat.pos.clone(),
    target: initBeat.target.clone(),
    fov: initBeat.fov,
    parX: initBeat.parX,
    parY: initBeat.parY,
  };
  let distScaleCur = 1.0;
  const camTrans = {
    active: false,
    t: 1,
    dur: 1.15,
    beatStep: 0,
    fromPos: initBeat.pos.clone(),
    fromTarget: initBeat.target.clone(),
    fromFov: initBeat.fov,
    fromParX: initBeat.parX,
    fromParY: initBeat.parY,
    fromAzimuth: 0,
    floatTime: 0,
    floatWeight: 0,
  };
  const director = {
    queue: [],
    current: null,
    mode: reducedMotion ? 'holding' : 'intro',
    activeCamBeat: 0,
  };
  const tmpDestPos = new THREE.Vector3();
  camera.position.copy(camCur.pos);
  camera.lookAt(camCur.target);

  // --- Luxury Studio Softbox IBL & Golden-Hour Coastal Bokeh Backdrop ---
  const texLoader = new THREE.TextureLoader();

  scene.environment = buildLuxuryStudioEnv(renderer);
  scene.environmentIntensity = 1.05;

  texLoader.load(COASTAL_BOKEH, (bgTex) => {
    bgTex.mapping = THREE.EquirectangularReflectionMapping;
    bgTex.colorSpace = THREE.SRGBColorSpace;
    scene.background = bgTex;
    scene.backgroundRotation.set(0, Math.PI * 0.62, 0);
    scene.backgroundIntensity = 1.06;
    renderFrame();
  });

  // --- Golden-Hour Miami Studio Lighting Rig ---
  scene.add(new THREE.HemisphereLight('#d6e8f8', '#7d5738', 0.74));

  const keyLight = new THREE.DirectionalLight('#ffe0bc', 3.10);
  keyLight.position.set(1.15, 1.05, 0.95);
  keyLight.castShadow = true;
  const shadowDim = isLowPowerGL ? 512 : isMobile ? 1024 : 1536;
  keyLight.shadow.mapSize.set(shadowDim, shadowDim);
  keyLight.shadow.camera.near = 0.2;
  keyLight.shadow.camera.far = 4.0;
  keyLight.shadow.camera.left = -0.68;
  keyLight.shadow.camera.right = 0.68;
  keyLight.shadow.camera.top = 0.65;
  keyLight.shadow.camera.bottom = -0.45;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.0025;
  keyLight.shadow.radius = 3.2;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#ffbe7d', 1.75);
  rimLight.position.set(-0.45, 0.65, -1.25);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#cce3f7', 0.60);
  fillLight.position.set(-1.05, 0.72, 0.65);
  scene.add(fillLight);

  // --- Ball® Glass Relief Maps ---
  const ballEmbossNor = texLoader.load(BALL_NOR);
  ballEmbossNor.wrapS = THREE.ClampToEdgeWrapping;
  ballEmbossNor.wrapT = THREE.ClampToEdgeWrapping;
  ballEmbossNor.flipY = false;

  const ballEmbossBump = texLoader.load(BALL_BUMP);
  ballEmbossBump.wrapS = THREE.ClampToEdgeWrapping;
  ballEmbossBump.wrapT = THREE.ClampToEdgeWrapping;
  ballEmbossBump.flipY = false;

  // --- Sculpted Multi-Plank Teak Studio Plinth ---
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const teakDiff = texLoader.load(TEAK_DIFF);
  teakDiff.colorSpace = THREE.SRGBColorSpace;
  const teakNor = texLoader.load(TEAK_NOR);
  const teakRough = texLoader.load(TEAK_ROUGH);
  [teakDiff, teakNor, teakRough].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2.2, 1.4);
    t.anisotropy = maxAniso;
  });

  const teakMat = new THREE.MeshPhysicalMaterial({
    map: teakDiff,
    normalMap: teakNor,
    normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: teakRough,
    roughness: 0.68,
    metalness: 0.0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.48,
    envMapIntensity: 0.85,
  });

  const plankCount = 9;
  const plankDepth = 0.118;
  const plankGap = 0.003;
  const totalDepth = plankCount * (plankDepth + plankGap);
  const plankGeo = new THREE.BoxGeometry(1.75, 0.042, plankDepth);
  for (let i = 0; i < plankCount; i++) {
    const plank = new THREE.Mesh(plankGeo, teakMat);
    plank.position.set(0, -0.021, -0.34 + (plankDepth / 2) + i * (plankDepth + plankGap));
    plank.receiveShadow = true;
    scene.add(plank);
  }

  const liner = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.015, totalDepth - 0.01),
    new THREE.MeshStandardMaterial({ color: '#1b120b', roughness: 0.95 })
  );
  liner.position.set(0, -0.046, -0.34 + totalDepth / 2);
  scene.add(liner);

  // Grounded ambient-occlusion contact shadows on teak deck
  const contactShadowTex = createContactShadowTexture();
  function addContactShadow(x, z, rx, rz, opacity = 0.78, y = 0.0006) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(rx, rz),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity,
        depthWrite: false,
      })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }
  addContactShadow(-0.155, 0.015, 0.175, 0.175, 0.85);
  const pitcherShadow = addContactShadow(0.022, -0.052, 0.145, 0.145, 0.76);
  addContactShadow(0.155, 0.010, 0.135, 0.135, 0.72);
  const furadorShadow = addContactShadow(-0.056, 0.068, 0.115, 0.052, 0.54);

  // --- Living 3D Coastal Palms + Hanging Green Coconut Cluster ---
  const barkDiff = texLoader.load(BARK_DIFF);
  barkDiff.colorSpace = THREE.SRGBColorSpace;
  barkDiff.wrapS = THREE.RepeatWrapping;
  barkDiff.wrapT = THREE.RepeatWrapping;
  barkDiff.repeat.set(1.5, 5.0);
  barkDiff.anisotropy = maxAniso;

  const palmTrunkMat = new THREE.MeshStandardMaterial({
    map: barkDiff,
    color: 0xc2b29b,
    roughness: 0.90,
    metalness: 0.0,
  });
  const palmFrondMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b682c,
    roughness: 0.48,
    metalness: 0.0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.45,
    sheen: 0.28,
    sheenColor: new THREE.Color('#a4c95e'),
    side: THREE.DoubleSide,
    envMapIntensity: 0.75,
  });
  const palmNutMat = new THREE.MeshPhysicalMaterial({
    color: 0x628e2c,
    roughness: 0.56,
    metalness: 0.0,
    clearcoat: 0.18,
    clearcoatRoughness: 0.42,
    sheen: 0.15,
    sheenColor: new THREE.Color('#cfe08c'),
    envMapIntensity: 0.85,
  });
  const palmEnv = buildLivingPalmEnvironment(palmTrunkMat, palmFrondMat, palmNutMat);
  scene.add(palmEnv.palmRoot);

  // --- Dynamic 3D Parabolic Coconut Water Pour Stream (Plate III) ---
  const streamMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f3f8ef'),
    metalness: 0.0,
    roughness: 0.04,
    transmission: 0.82,
    ior: 1.333,
    thickness: 0.012,
    transparent: true,
    opacity: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.65,
  });
  const streamMesh = new THREE.Mesh(new THREE.BufferGeometry(), streamMat);
  streamMesh.visible = false;
  streamMesh.frustumCulled = false;
  streamMesh.renderOrder = 4;
  scene.add(streamMesh);

  function updatePourStream(startW, endW, t, intensity) {
    if (intensity < 0.03) {
      streamMesh.visible = false;
      return;
    }
    const pts = [];
    const ctrl = new THREE.Vector3(
      lerp(startW.x, endW.x, 0.45),
      startW.y - 0.008,
      lerp(startW.z, endW.z, 0.45)
    );
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const mu = 1 - u;
      const x = mu * mu * startW.x + 2 * mu * u * ctrl.x + u * u * endW.x + Math.sin(u * 14 - t * 14) * 0.0012 * u;
      const y = mu * mu * startW.y + 2 * mu * u * ctrl.y + u * u * endW.y;
      const z = mu * mu * startW.z + 2 * mu * u * ctrl.z + u * u * endW.z + Math.cos(u * 12 - t * 12) * 0.0010 * u;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const radius = 0.0066 * clamp(intensity, 0.28, 1.15);
    const newGeo = new THREE.TubeGeometry(curve, 16, radius, 8, false);
    newGeo.computeVertexNormals();
    newGeo.computeBoundingSphere();
    if (streamMesh.geometry) streamMesh.geometry.dispose();
    streamMesh.geometry = newGeo;
    streamMesh.visible = true;
  }

  // --- Rig References & Rest Poses ---
  const rigs = {
    loaded: false,
    coco: null,
    cocoRestPos: new THREE.Vector3(-0.155, 0, 0.015),
    cocoRestQuat: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.25, 0)),
    boreRim: null,
    boreCavity: null,
    calyx: null,
    cork: null,
    furador: null,
    furadorRestPos: new THREE.Vector3(),
    furadorRestQuat: new THREE.Quaternion(),
    pitcher: null,
    pitcherLiquid: null,
    pitcherLiquidRestScale: new THREE.Vector3(0.92, 0.45, 0.92),
    pitcherRestPos: new THREE.Vector3(),
    pitcherRestQuat: new THREE.Quaternion(),
    jar: null,
    jarLiquid: null,
    lid: null,
    lidRestPos: new THREE.Vector3(),
    lidRestQuat: new THREE.Quaternion(),
  };

  // --- Load Sculpted 3D Assets with Photorealistic Luxury PBR Materials ---
  const loader = new GLTFLoader();

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f7fcf9'),
    metalness: 0.0,
    roughness: 0.04,
    transmission: 0.96,
    ior: 1.52,
    thickness: 0.022,
    attenuationColor: new THREE.Color('#d8efe2'),
    attenuationDistance: 0.32,
    clearcoat: 1.0,
    clearcoatRoughness: 0.025,
    envMapIntensity: 1.55,
    transparent: true,
  });

  const embossedGlassMat = glassMat.clone();
  embossedGlassMat.normalMap = ballEmbossNor;
  embossedGlassMat.normalScale = new THREE.Vector2(1.15, 1.15);
  embossedGlassMat.bumpMap = ballEmbossBump;
  embossedGlassMat.bumpScale = 0.0018;

  const cocoWaterMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f2f6eb'),
    emissive: new THREE.Color('#dce5d1'),
    emissiveIntensity: 0.14,
    metalness: 0.0,
    roughness: 0.08,
    transparent: true,
    opacity: 0.34,
    clearcoat: 0.95,
    clearcoatRoughness: 0.05,
    sheen: 0.35,
    sheenColor: new THREE.Color('#ffffff'),
    envMapIntensity: 1.15,
    depthWrite: false,
  });

  const dewMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#ffffff'),
    metalness: 0.0,
    roughness: 0.02,
    transmission: 0.92,
    ior: 1.333,
    thickness: 0.004,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.85,
    transparent: true,
  });

  const brushedSteelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#d9e0e7'),
    metalness: 0.96,
    roughness: 0.22,
    clearcoat: 0.15,
    clearcoatRoughness: 0.22,
    envMapIntensity: 1.25,
  });

  const inoxSteelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e2e8ee'),
    metalness: 0.98,
    roughness: 0.13,
    envMapIntensity: 1.38,
  });

  const tinplateMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#cfd6de'),
    metalness: 0.94,
    roughness: 0.22,
    envMapIntensity: 1.22,
  });

  const whiteMeatMat = new THREE.MeshStandardMaterial({
    color: '#e6d8b5',
    roughness: 0.68,
    metalness: 0.0,
  });

  const boreCoirMat = new THREE.MeshStandardMaterial({
    color: '#8a5f34',
    roughness: 0.86,
    metalness: 0.0,
  });

  const cavityMat = new THREE.MeshStandardMaterial({
    color: '#1e140c',
    roughness: 0.95,
    metalness: 0.0,
  });

  const calyxRosetteMat = new THREE.MeshPhysicalMaterial({
    color: '#5c552c',
    roughness: 0.72,
    metalness: 0.0,
    clearcoat: 0.08,
    sheen: 0.18,
    sheenColor: new THREE.Color('#8d874b'),
    envMapIntensity: 0.75,
  });

  const corkMat = new THREE.MeshPhysicalMaterial({
    color: '#efe5c8',
    roughness: 0.62,
    metalness: 0.0,
    sheen: 0.22,
    sheenColor: new THREE.Color('#fffaf0'),
    envMapIntensity: 0.75,
  });

  Promise.all([
    loader.loadAsync(HERO_GLB),
    loader.loadAsync(CALYX_GLB).catch(() => null),
    loader.loadAsync(CORK_GLB).catch(() => null),
  ]).then(([heroGltf, calyxGltf, corkGltf]) => {
    const root = heroGltf.scene;
    scene.add(root);

    root.traverse((obj) => {
      if (obj.name === 'Hero_Coconut_Rig') {
        rigs.coco = obj;
        rigs.cocoRestPos.copy(obj.position);
        rigs.cocoRestQuat.copy(obj.quaternion);
      }
      if (obj.name === 'Hero_Coconut_Bore_WhiteMeatRim') rigs.boreRim = obj;
      if (obj.name === 'Hero_Coconut_Bore_BoreCavity') rigs.boreCavity = obj;
      if (obj.name === 'Furador_Rig') {
        rigs.furador = obj;
        rigs.furadorRestPos.copy(obj.position);
        rigs.furadorRestQuat.copy(obj.quaternion);
      }
      if (obj.name === 'Pitcher_Rig') {
        rigs.pitcher = obj;
        rigs.pitcherRestPos.copy(obj.position);
        rigs.pitcherRestQuat.copy(obj.quaternion);
      }
      if (obj.name === 'Pitcher_Liquid') {
        rigs.pitcherLiquid = obj;
        rigs.pitcherLiquidRestScale.copy(obj.scale);
      }
      if (obj.name === 'Ball_Jar_Rig') rigs.jar = obj;
      if (obj.name === 'Ball_Jar_Liquid') rigs.jarLiquid = obj;
      if (obj.name === 'Ball_Lid_Rig') {
        rigs.lid = obj;
        rigs.lidRestPos.copy(obj.position);
        rigs.lidRestQuat.copy(obj.quaternion);
      }

      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;

      const n = obj.name;
      if (n.includes('Hero_Coconut_Body')) {
        const old = obj.material;
        obj.material = new THREE.MeshPhysicalMaterial({
          map: old?.map || null,
          roughnessMap: old?.roughnessMap || null,
          normalMap: old?.normalMap || null,
          normalScale: new THREE.Vector2(0.85, 0.85),
          roughness: 0.74,
          metalness: 0.0,
          clearcoat: 0.18,
          clearcoatRoughness: 0.46,
          sheen: 0.16,
          sheenColor: new THREE.Color('#d7e69b'),
          envMapIntensity: 0.9,
        });
      } else if (n.includes('Bore_WhiteMeatRim')) {
        obj.material = boreCoirMat;
      } else if (n.includes('Bore_BoreCavity')) {
        obj.material = cavityMat;
      } else if (n.includes('BallJar_jar_glass')) {
        obj.material = embossedGlassMat;
        obj.castShadow = false;
        obj.renderOrder = 3;
      } else if (n.includes('BallJar_neck_thread') || n.includes('BallJar_flank_ticks')) {
        obj.material = glassMat;
        obj.castShadow = false;
        obj.renderOrder = 3;
      } else if (n.includes('Ball_Jar_Liquid') || n.includes('Pitcher_Liquid')) {
        obj.material = cocoWaterMat;
        obj.castShadow = false;
        obj.renderOrder = 4;
      } else if (n.includes('Condensation_Dew')) {
        obj.visible = true;
        obj.material = dewMat;
        obj.castShadow = false;
        obj.renderOrder = 5;
      } else if (n.includes('Pitcher_pitcher')) {
        obj.material = brushedSteelMat;
      } else if (n.includes('Furador_Rig')) {
        obj.material = inoxSteelMat;
      } else if (n.includes('BallJar_lid') || n.includes('BallJar_knurl')) {
        obj.material = tinplateMat;
      }
    });

    if (calyxGltf) {
      rigs.calyx = calyxGltf.scene;
      rigs.calyx.traverse((o) => {
        if (!o.isMesh) return;
        o.castShadow = true;
        o.receiveShadow = true;
        o.material = o.name.includes('CutUnderside') ? whiteMeatMat : calyxRosetteMat;
      });
      scene.add(rigs.calyx);
    }

    if (corkGltf) {
      rigs.cork = corkGltf.scene;
      rigs.cork.traverse((o) => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = false;
          o.material = corkMat;
        }
      });
      scene.add(rigs.cork);
    }

    rigs.loaded = true;
    window.__lnStageReady = true;
    evalSceneAtTime(st.masterTime, st.totalTime);
    renderFrame();
  }).catch((err) => {
    console.error('[SourceCoco 3D Studio] Asset load error:', err);
  });

  // ---------------------------------------------------------------------------
  // Live 60fps 3D Ritual Kinematics (Continuous Bidirectional Master Timeline)
  // ---------------------------------------------------------------------------
  const st = {
    step: 0,
    masterTime: 0,
    stepTime: 0,
    totalTime: 0,
    intro: reducedMotion ? 1.0 : 0.0,
    paperMode: 1.0,
    phase: reducedMotion ? 'holding' : 'intro',
    animComplete: reducedMotion,
    cameraAzimuth: 0,
    corkAttached: false,
    calyxPried: false,
    cw: 0,
    ch: 0,
    dpr: 1,
    tx: 0,
    ty: 0,
    px: 0,
    py: 0,
    visible: true,
    ts: 0,
    fpsEst: 60,
    framesRendered: 0,
    plate: PLATES[0][0],
    caption: PLATES[0][1],
  };

  const Y_AXIS = new THREE.Vector3(0, 1, 0);
  const tmpQuatA = new THREE.Quaternion();
  const tmpQuatB = new THREE.Quaternion();
  const tmpQuatC = new THREE.Quaternion();
  const tmpEuler = new THREE.Euler();
  const tmpVec = new THREE.Vector3();
  const tmpVec2 = new THREE.Vector3();
  const tmpOffset = new THREE.Vector3();

  // Verified GLB coordinates & local scoop offsets
  const CROWN_Y = 0.1358;
  const CALYX_SEAT_Y = 0.134;
  // Conical cork seated cleanly inside U-gouge channel with crisp rim definition and zero back-wall clipping
  const CORK_LOCAL_POS = new THREE.Vector3(0.0, 0.0038, 0.0030);
  const CORK_LOCAL_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.055, 0, 0));

  const WEDGE_POS = new THREE.Vector3();
  const WEDGE_PRE_POS = new THREE.Vector3();
  const WEDGE_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.18, -0.22, -1.28));
  const PRY_LOAD_POS = new THREE.Vector3();
  const PRY_LOAD_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.18, -0.22, -1.50));
  const PRY_SNAP_POS = new THREE.Vector3();
  const PRY_SNAP_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.18, -0.22, -1.86));
  const ABOVE_CROWN_POS = new THREE.Vector3();
  const TOUCH_CROWN_POS = new THREE.Vector3();
  const UPRIGHT_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0));
  const EXTRACT_END_POS = new THREE.Vector3();
  const EXTRACT_END_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 0, 0.16));

  // Grounded cork & calyx resting poses on teak plinth (zero overlap with Furador or Coconut)
  const CALYX_REST_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0.72, 0.04));
  const CORK_REST_ROT = new THREE.Euler(1.40, 0.72, 0, 'YXZ');
  const CORK_REST_QUAT = new THREE.Quaternion().setFromEuler(CORK_REST_ROT);

  // Lid open resting pose beside jar
  const LID_OPEN_POS = new THREE.Vector3(0.236, 0.016, -0.044);
  const LID_OPEN_QUAT = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0.25, 0));

  // Reusable world-matrix snapshot for clean handoff from extraction to teak placement
  const tmpMatrix = new THREE.Matrix4();
  const corkReleasePos = new THREE.Vector3();
  const corkReleaseQuat = new THREE.Quaternion();

  /**
   * Pure continuous evaluation of all 3D scene rigs at master timeline `mt` in [0, 9.95]:
   *   0.00 -> 4.30 : Calyx Pry -> Bore Twist -> Rigid Cork Extraction -> Resting Props
   *   4.30 -> 8.10 : Brushed Steel Pitcher Cold Gravity Pour into Ball® Jar (0.14 -> 0.96)
   *   8.10 -> 9.95 : Knurled Ball® Lid Glides & Threads Flush onto Jar Mouth
   * Strictly continuous across all boundaries so both forward play and reverse rewind are seamless.
   */
  function evalSceneAtTime(mtRaw, totalT) {
    // 1. Continuous 60fps Miami trade-wind palm sway + gentle hanging coconut bob
    const gust = 0.72 + 0.32 * Math.sin(totalT * 0.38 + 0.7);
    const crownSway = (0.022 * Math.sin(totalT * 0.92 + 0.4) + 0.010 * Math.sin(totalT * 2.1)) * gust;
    palmEnv.crown.rotation.z = crownSway;
    for (let i = 0; i < palmEnv.animatedFronds.length; i++) {
      const f = palmEnv.animatedFronds[i];
      const ph = f.userData.phase;
      const bend = (Math.sin(totalT * 1.28 + ph) + 0.38 * Math.sin(totalT * 2.75 + ph * 1.3)) * gust;
      f.rotation.x = f.userData.baseRot.x + bend * 0.048;
      f.rotation.z = f.userData.baseRot.z + bend * 0.028;
    }
    for (let i = 0; i < palmEnv.hangingClusters.length; i++) {
      palmEnv.hangingClusters[i].rotation.z = Math.sin(totalT * 1.4 + i) * 0.06 * gust;
    }

    if (!rigs.loaded) {
      st.corkAttached = false;
      st.calyxPried = false;
      return;
    }

    const mt = clamp(mtRaw, 0, MASTER_END);
    const cocoPos = rigs.cocoRestPos;

    // Consistent baseline rest state across every boundary
    if (rigs.coco) {
      rigs.coco.position.copy(rigs.cocoRestPos);
      rigs.coco.quaternion.copy(rigs.cocoRestQuat);
    }
    if (rigs.furador) {
      rigs.furador.position.copy(rigs.furadorRestPos);
      rigs.furador.quaternion.copy(rigs.furadorRestQuat);
    }
    if (rigs.pitcher) {
      rigs.pitcher.position.copy(rigs.pitcherRestPos);
      rigs.pitcher.quaternion.copy(rigs.pitcherRestQuat);
    }
    if (rigs.pitcherLiquid) {
      rigs.pitcherLiquid.scale.set(
        rigs.pitcherLiquidRestScale.x,
        0.56,
        rigs.pitcherLiquidRestScale.z
      );
    }
    if (rigs.lid) {
      rigs.lid.position.copy(LID_OPEN_POS);
      rigs.lid.quaternion.copy(LID_OPEN_QUAT);
    }
    if (rigs.jarLiquid) {
      rigs.jarLiquid.visible = true;
      rigs.jarLiquid.scale.set(1, 0.14 + 0.008 * Math.sin(totalT * 0.9) * (mt <= 0.01 ? 1 : 0), 1);
    }
    if (rigs.boreRim) rigs.boreRim.visible = false;
    if (rigs.boreCavity) rigs.boreCavity.visible = false;
    if (rigs.cork) rigs.cork.visible = false;
    if (rigs.calyx) {
      rigs.calyx.visible = true;
      rigs.calyx.position.set(cocoPos.x, CALYX_SEAT_Y, cocoPos.z);
      rigs.calyx.quaternion.setFromEuler(tmpEuler.set(0, 0.25, 0));
    }
    streamMesh.visible = false;
    pitcherShadow.material.opacity = 0.76;
    furadorShadow.material.opacity = 0.54;
    st.corkAttached = false;
    st.calyxPried = false;

    const calyxRestPos = tmpVec2.set(cocoPos.x - 0.098, 0.011, cocoPos.z + 0.044);
    const corkLandPos = tmpVec.set(cocoPos.x + 0.099, 0.0022, cocoPos.z + 0.003);

    WEDGE_POS.set(cocoPos.x + 0.034, CROWN_Y + 0.001, cocoPos.z + 0.006);
    WEDGE_PRE_POS.set(cocoPos.x + 0.092, CROWN_Y + 0.014, cocoPos.z + 0.018);
    PRY_LOAD_POS.set(cocoPos.x + 0.016, CROWN_Y + 0.005, cocoPos.z + 0.005);
    PRY_SNAP_POS.set(cocoPos.x - 0.002, CROWN_Y + 0.018, cocoPos.z + 0.003);
    ABOVE_CROWN_POS.set(cocoPos.x, CROWN_Y + 0.052, cocoPos.z);
    TOUCH_CROWN_POS.set(cocoPos.x, CROWN_Y + 0.001, cocoPos.z);
    EXTRACT_END_POS.set(cocoPos.x, CROWN_Y + 0.068, cocoPos.z);

    // -----------------------------------------------------------------------
    // SEGMENT 1 (mt in [0.00, 4.30]): Calyx Pry -> Bore Twist -> Cork Extraction
    // -----------------------------------------------------------------------
    if (mt < MARKS[1]) {
      if (mt <= 1e-5) {
        // Exact Plate I resting ensemble
        return;
      }
      if (mt < 0.70) {
        // 0.00s - 0.70s: Horizontal Wedge Approach from right under calyx sepal edge
        const u = mt / 0.70;
        if (u < 0.48) {
          const ua = easeInOutCubic(u / 0.48);
          rigs.furador.position.lerpVectors(rigs.furadorRestPos, WEDGE_PRE_POS, ua);
          rigs.furador.position.y += 0.022 * Math.sin(ua * Math.PI);
          rigs.furador.quaternion.slerpQuaternions(rigs.furadorRestQuat, WEDGE_QUAT, ua);
        } else {
          const ub = easeInOutCubic((u - 0.48) / 0.52);
          rigs.furador.position.lerpVectors(WEDGE_PRE_POS, WEDGE_POS, ub);
          rigs.furador.quaternion.copy(WEDGE_QUAT);
        }
      } else if (mt < 1.20) {
        // 0.70s - 1.20s: Pry Load — Visible Resistance, ~3.2 deg coco rock & ~28 deg calyx hinge
        const u = easeInOutCubic((mt - 0.70) / 0.50);
        rigs.furador.position.lerpVectors(WEDGE_POS, PRY_LOAD_POS, u);
        rigs.furador.quaternion.slerpQuaternions(WEDGE_QUAT, PRY_LOAD_QUAT, u);

        tmpQuatA.setFromEuler(tmpEuler.set(0, 0, 0.056 * u));
        rigs.coco.quaternion.copy(tmpQuatA).multiply(rigs.cocoRestQuat);

        if (rigs.calyx) {
          rigs.calyx.position.set(cocoPos.x - 0.006 * u, CALYX_SEAT_Y + 0.011 * u, cocoPos.z);
          tmpQuatA.setFromEuler(tmpEuler.set(0, 0, 0.49 * u));
          tmpQuatB.setFromEuler(tmpEuler.set(0, 0.25, 0));
          rigs.calyx.quaternion.copy(tmpQuatA).multiply(tmpQuatB);
        }
      } else if (mt < 1.65) {
        // 1.20s - 1.65s: Pry Snap-Through & Ballistic Pop to left teak plinth
        const u = clamp((mt - 1.20) / 0.45, 0, 1);
        const uSnap = easeOutCubic(u);
        rigs.furador.position.lerpVectors(PRY_LOAD_POS, PRY_SNAP_POS, uSnap);
        rigs.furador.quaternion.slerpQuaternions(PRY_LOAD_QUAT, PRY_SNAP_QUAT, uSnap);

        const cocoRebound = 0.056 * (1 - uSnap) * Math.cos(u * Math.PI * 1.4);
        tmpQuatA.setFromEuler(tmpEuler.set(0, 0, cocoRebound));
        rigs.coco.quaternion.copy(tmpQuatA).multiply(rigs.cocoRestQuat);

        if (rigs.calyx) {
          const arcY = lerp(CALYX_SEAT_Y + 0.011, calyxRestPos.y, u * u) + Math.sin(u * Math.PI) * 0.054;
          rigs.calyx.position.set(
            lerp(cocoPos.x - 0.006, calyxRestPos.x, u),
            arcY,
            lerp(cocoPos.z, calyxRestPos.z, u)
          );
          tmpQuatA.setFromEuler(tmpEuler.set(0, 0, 0.49));
          tmpQuatB.setFromEuler(tmpEuler.set(0, 0.25, 0));
          tmpQuatC.copy(tmpQuatA).multiply(tmpQuatB);
          rigs.calyx.quaternion.slerpQuaternions(tmpQuatC, CALYX_REST_QUAT, easeInOutCubic(u));
        }
        st.calyxPried = true;
      } else if (mt < 2.20) {
        // 1.65s - 2.20s: Align Upright Over Crown, then descend to touch
        const tLoc = mt - 1.65;
        if (rigs.calyx) {
          rigs.calyx.position.copy(calyxRestPos);
          rigs.calyx.quaternion.copy(CALYX_REST_QUAT);
        }
        if (tLoc < 0.35) {
          const ua = easeInOutCubic(tLoc / 0.35);
          rigs.furador.position.lerpVectors(PRY_SNAP_POS, ABOVE_CROWN_POS, ua);
          rigs.furador.position.y += 0.014 * Math.sin(ua * Math.PI);
          rigs.furador.quaternion.slerpQuaternions(PRY_SNAP_QUAT, UPRIGHT_QUAT, ua);
        } else {
          const ub = easeInOutCubic((tLoc - 0.35) / 0.20);
          rigs.furador.position.lerpVectors(ABOVE_CROWN_POS, TOUCH_CROWN_POS, ub);
          rigs.furador.quaternion.copy(UPRIGHT_QUAT);
        }
        st.calyxPried = true;
      } else if (mt < 3.00) {
        // 2.20s - 3.00s: Plunge 48mm + Ergonomic 360-deg Twist
        const u = clamp((mt - 2.20) / 0.80, 0, 1);
        const plungeFrac = easeInOutCubic(clamp(u / 0.56, 0, 1));
        const twistFrac = easeInOutCubic(u);

        if (rigs.calyx) {
          rigs.calyx.position.copy(calyxRestPos);
          rigs.calyx.quaternion.copy(CALYX_REST_QUAT);
        }
        rigs.furador.position.set(
          cocoPos.x,
          lerp(CROWN_Y + 0.001, CROWN_Y - 0.048, plungeFrac),
          cocoPos.z
        );
        rigs.furador.quaternion.setFromEuler(tmpEuler.set(0, twistFrac * Math.PI * 2.0, 0));

        const torqueYaw = Math.sin(u * Math.PI) * 0.035;
        tmpQuatA.setFromEuler(tmpEuler.set(0, torqueYaw, 0));
        rigs.coco.quaternion.copy(tmpQuatA).multiply(rigs.cocoRestQuat);

        if (plungeFrac > 0.35) {
          if (rigs.boreRim) rigs.boreRim.visible = true;
          if (rigs.boreCavity) rigs.boreCavity.visible = true;
        }
        st.calyxPried = true;
      } else if (mt < 3.70) {
        // 3.00s - 3.70s: Conical Cork Extraction — Rigidly Locked Inside Blade via matrixWorld
        const u = easeInOutCubic(clamp((mt - 3.00) / 0.70, 0, 1));
        if (rigs.calyx) {
          rigs.calyx.position.copy(calyxRestPos);
          rigs.calyx.quaternion.copy(CALYX_REST_QUAT);
        }
        if (rigs.boreRim) rigs.boreRim.visible = true;
        if (rigs.boreCavity) rigs.boreCavity.visible = true;

        rigs.furador.position.set(
          cocoPos.x,
          lerp(CROWN_Y - 0.048, CROWN_Y + 0.068, u),
          cocoPos.z
        );
        const tiltU = smoothstep(0.16, 0.62, u);
        rigs.furador.quaternion.slerpQuaternions(UPRIGHT_QUAT, EXTRACT_END_QUAT, tiltU);
        rigs.furador.updateMatrixWorld(true);

        if (rigs.cork) {
          rigs.cork.visible = true;
          rigs.cork.position.copy(CORK_LOCAL_POS).applyMatrix4(rigs.furador.matrixWorld);
          rigs.cork.quaternion.copy(rigs.furador.quaternion).multiply(CORK_LOCAL_QUAT);
        }
        st.calyxPried = true;
        st.corkAttached = true;
      } else {
        // 3.70s - 4.30s: Place Cork Grounded on Teak + Return Furador to Rest
        const u = easeInOutCubic(clamp((mt - 3.70) / (MARKS[1] - 3.70), 0, 1));
        if (rigs.calyx) {
          rigs.calyx.position.copy(calyxRestPos);
          rigs.calyx.quaternion.copy(CALYX_REST_QUAT);
        }
        if (rigs.boreRim) rigs.boreRim.visible = true;
        if (rigs.boreCavity) rigs.boreCavity.visible = true;

        tmpMatrix.compose(EXTRACT_END_POS, EXTRACT_END_QUAT, new THREE.Vector3(1, 1, 1));
        corkReleasePos.copy(CORK_LOCAL_POS).applyMatrix4(tmpMatrix);
        corkReleaseQuat.copy(EXTRACT_END_QUAT).multiply(CORK_LOCAL_QUAT);

        if (rigs.cork) {
          rigs.cork.visible = true;
          rigs.cork.position.lerpVectors(corkReleasePos, corkLandPos, u);
          rigs.cork.position.y += 0.012 * Math.sin(u * Math.PI);
          rigs.cork.quaternion.slerpQuaternions(corkReleaseQuat, CORK_REST_QUAT, u);
        }

        rigs.furador.position.lerpVectors(EXTRACT_END_POS, rigs.furadorRestPos, u);
        rigs.furador.position.y += 0.032 * Math.sin(u * Math.PI);
        rigs.furador.quaternion.slerpQuaternions(EXTRACT_END_QUAT, rigs.furadorRestQuat, u);
        st.calyxPried = true;
      }
      furadorShadow.material.opacity = 0.54 * smoothstep(0.035, 0.004, rigs.furador.position.distanceTo(rigs.furadorRestPos));
      return;
    }

    // Completed bore state carries seamlessly into Segment 2 & Segment 3
    if (rigs.calyx) {
      rigs.calyx.position.copy(calyxRestPos);
      rigs.calyx.quaternion.copy(CALYX_REST_QUAT);
    }
    if (rigs.boreRim) rigs.boreRim.visible = true;
    if (rigs.boreCavity) rigs.boreCavity.visible = true;
    if (rigs.cork) {
      rigs.cork.visible = true;
      rigs.cork.position.copy(corkLandPos);
      rigs.cork.quaternion.copy(CORK_REST_QUAT);
    }
    st.calyxPried = true;

    // -----------------------------------------------------------------------
    // SEGMENT 2 (mt in [4.30, 8.10]): Cold Gravity Pour into Ball® Jar
    // -----------------------------------------------------------------------
    if (mt < MARKS[2]) {
      const t3 = mt - MARKS[1]; // [0, 3.80]
      const pourPos = tmpVec2.set(0.002, 0.186, 0.010);
      const liftPhase = smoothstep(0.00, 0.70, t3);
      const returnPhase = smoothstep(3.05, 3.80, t3);
      const activeLift = liftPhase * (1 - returnPhase);
      pitcherShadow.material.opacity = 0.76 * (1 - activeLift);

      const pourFrac = clamp((t3 - 0.60) / (3.00 - 0.60), 0, 1);
      const tiltAngle = lerp(-0.68, -0.82, easeInOutCubic(pourFrac));
      const pourQuat = tmpQuatA.setFromEuler(tmpEuler.set(0, 0, tiltAngle));

      const fillLevel = lerp(0.14, 0.96, easeInOutCubic(pourFrac));
      const streamIntensity = smoothstep(0.60, 0.80, t3) * (1 - smoothstep(2.92, 3.18, t3));

      if (rigs.pitcher) {
        rigs.pitcher.position.lerpVectors(rigs.pitcherRestPos, pourPos, activeLift);
        rigs.pitcher.quaternion.slerpQuaternions(rigs.pitcherRestQuat, pourQuat, activeLift);
        rigs.pitcher.updateMatrixWorld(true);

        if (rigs.pitcherLiquid) {
          const pitDrain = lerp(0.56, 0.10, easeInOutCubic(pourFrac));
          rigs.pitcherLiquid.scale.set(
            rigs.pitcherLiquidRestScale.x,
            pitDrain,
            rigs.pitcherLiquidRestScale.z
          );
        }

        if (streamIntensity >= 0.03) {
          const spoutWorld = tmpVec.set(0.055, 0.141, 0).applyMatrix4(rigs.pitcher.matrixWorld);
          const meniscusY = Math.max(0.016, 0.1165 * fillLevel - 0.002);
          const jarCenter = new THREE.Vector3(0.155, meniscusY, 0.010);
          updatePourStream(spoutWorld, jarCenter, totalT, streamIntensity * 1.15);
        } else {
          streamMesh.visible = false;
        }
      }

      if (rigs.jarLiquid) {
        rigs.jarLiquid.scale.set(1, fillLevel, 1);
      }
      return;
    }

    // -----------------------------------------------------------------------
    // SEGMENT 3 (mt in [8.10, 9.95]): Sealed 36°F Ball® Glass Lid Seal
    // -----------------------------------------------------------------------
    if (rigs.jarLiquid) {
      rigs.jarLiquid.scale.set(1, 0.96, 1);
    }
    if (rigs.pitcherLiquid) {
      rigs.pitcherLiquid.scale.set(rigs.pitcherLiquidRestScale.x, 0.10, rigs.pitcherLiquidRestScale.z);
    }

    const t4 = mt - MARKS[2]; // [0, 1.85]
    if (rigs.lid) {
      const hoverPos = tmpVec2.set(rigs.lidRestPos.x, rigs.lidRestPos.y + 0.034, rigs.lidRestPos.z);
      if (t4 <= 0) {
        rigs.lid.position.copy(LID_OPEN_POS);
        rigs.lid.quaternion.copy(LID_OPEN_QUAT);
      } else if (t4 < 0.25) {
        const u = easeInOutCubic(t4 / 0.25);
        rigs.lid.position.copy(LID_OPEN_POS);
        rigs.lid.position.y += 0.006 * u;
        rigs.lid.quaternion.copy(LID_OPEN_QUAT);
      } else if (t4 < 0.95) {
        const u = easeInOutCubic((t4 - 0.25) / 0.70);
        rigs.lid.position.lerpVectors(LID_OPEN_POS, hoverPos, u);
        rigs.lid.position.y += 0.006 * (1 - u) + 0.022 * Math.sin(u * Math.PI);
        rigs.lid.quaternion.slerpQuaternions(LID_OPEN_QUAT, rigs.lidRestQuat, u);
      } else if (t4 < (MARKS[3] - MARKS[2])) {
        const u = easeInOutCubic((t4 - 0.95) / ((MARKS[3] - MARKS[2]) - 0.95));
        rigs.lid.position.lerpVectors(hoverPos, rigs.lidRestPos, u);
        tmpQuatA.setFromEuler(tmpEuler.set(0, (1 - u) * Math.PI * 2.0, 0));
        rigs.lid.quaternion.copy(rigs.lidRestQuat).multiply(tmpQuatA);
      } else {
        rigs.lid.position.copy(rigs.lidRestPos);
        rigs.lid.quaternion.copy(rigs.lidRestQuat);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Single-Pass Photorealistic PBR Render Pipeline & True Offscreen Pause
  // ---------------------------------------------------------------------------
  function renderFrame() {
    if (st.cw < 2 || st.ch < 2) return;
    renderer.render(scene, camera);
    st.framesRendered++;
  }

  let rafId = null;

  function startLoop() {
    if (rafId === null && !document.hidden && st.visible) {
      st.ts = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function smootherstep(t) {
    const x = clamp(t, 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
  }

  function getDistScale() {
    return camera.aspect > 0.92
      ? 1.0 + clamp((camera.aspect - 0.92) * 0.34, 0, 0.30)
      : 1.0;
  }

  function applyCameraPose(dt = 0) {
    const targetDist = getDistScale();
    if (dt > 0) {
      const distDamp = 1 - Math.exp(-6.5 * dt);
      distScaleCur = lerp(distScaleCur, targetDist, distDamp);
    }

    if (camTrans.active && !reducedMotion) {
      const camDt = Math.min(dt, 0.25);
      camTrans.t = Math.min(1, camTrans.t + camDt / camTrans.dur);
      const e = smootherstep(camTrans.t);
      const destBeat = getCameraBeat(camTrans.beatStep);

      // Exact target destination camera position at ideal hero angle (azimuth = 0, elev = 0)
      tmpDestPos.copy(destBeat.pos).sub(destBeat.target).multiplyScalar(distScaleCur).add(destBeat.target);
      tmpDestPos.x += st.px * destBeat.parX;
      tmpDestPos.y -= st.py * destBeat.parY;

      const dPos = camTrans.fromPos.distanceTo(tmpDestPos);
      camera.position.lerpVectors(camTrans.fromPos, tmpDestPos, e);
      // Subtle cinema arc proportional to travel distance
      const arc = Math.sin(e * Math.PI) * Math.min(0.022, dPos * 0.08);
      camera.position.z += arc;
      camera.position.y += arc * 0.45;

      camCur.target.lerpVectors(camTrans.fromTarget, destBeat.target, e);
      camCur.fov = lerp(camTrans.fromFov, destBeat.fov, e);
      camCur.parX = lerp(camTrans.fromParX, destBeat.parX, e);
      camCur.parY = lerp(camTrans.fromParY, destBeat.parY, e);

      // Smoothly converge azimuth to 0.0 as camera arrives into the scene's right angle
      st.cameraAzimuth = lerp(camTrans.fromAzimuth, 0, e);

      if (camTrans.t >= 1) {
        director.activeCamBeat = camTrans.beatStep;
        camTrans.active = false;
        camCur.pos.copy(destBeat.pos);
        camCur.target.copy(destBeat.target);
        camCur.fov = destBeat.fov;
        camCur.parX = destBeat.parX;
        camCur.parY = destBeat.parY;
        st.cameraAzimuth = 0;
        camTrans.floatTime = 0;
        camTrans.floatWeight = 0;
      }
    } else {
      const beat = getCameraBeat(director.activeCamBeat);
      const isPlayingTimeline = director.current && director.current.kind === 'time';

      let azimuth = 0;
      let elev = 0;
      if (isPlayingTimeline || reducedMotion) {
        camTrans.floatTime = 0;
        camTrans.floatWeight = 0;
      } else {
        camTrans.floatTime += dt;
        camTrans.floatWeight = Math.min(1, camTrans.floatWeight + dt / 1.45);
        const fw = easeInOutCubic(camTrans.floatWeight);
        azimuth = Math.sin(camTrans.floatTime * 0.50) * 0.108 * fw;
        elev = (1 - Math.cos(camTrans.floatTime * 0.36)) * 0.008 * fw;
      }
      st.cameraAzimuth = azimuth;

      camCur.pos.copy(beat.pos);
      camCur.target.copy(beat.target);
      camCur.fov = beat.fov;
      camCur.parX = beat.parX;
      camCur.parY = beat.parY;

      tmpOffset.copy(camCur.pos).sub(camCur.target).multiplyScalar(distScaleCur);
      tmpOffset.applyAxisAngle(Y_AXIS, azimuth);
      tmpOffset.y += elev;
      tmpOffset.x += st.px * camCur.parX;
      tmpOffset.y -= st.py * camCur.parY;

      camera.position.copy(camCur.target).add(tmpOffset);
    }

    if (Math.abs(camera.fov - camCur.fov) > 0.01) {
      camera.fov = camCur.fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(camCur.target);
  }

  function startCameraGlide(beatStep, baseDur) {
    const beat = getCameraBeat(beatStep);
    camTrans.fromPos.copy(camera.position);
    camTrans.fromTarget.copy(camCur.target);
    camTrans.fromFov = camera.fov;
    camTrans.fromParX = camCur.parX;
    camTrans.fromParY = camCur.parY;
    camTrans.fromAzimuth = st.cameraAzimuth;

    tmpDestPos.copy(beat.pos).sub(beat.target).multiplyScalar(distScaleCur).add(beat.target);
    tmpDestPos.x += st.px * beat.parX;
    tmpDestPos.y -= st.py * beat.parY;

    const dPos = camTrans.fromPos.distanceTo(tmpDestPos);
    const dTgt = camTrans.fromTarget.distanceTo(beat.target);
    const dFov = Math.abs(camTrans.fromFov - beat.fov);

    if (dPos < 0.004 && dTgt < 0.004 && dFov < 0.15) {
      director.activeCamBeat = beatStep;
      camTrans.active = false;
      camTrans.t = 1;
      st.cameraAzimuth = 0;
      camCur.pos.copy(beat.pos);
      camCur.target.copy(beat.target);
      camCur.fov = beat.fov;
      camCur.parX = beat.parX;
      camCur.parY = beat.parY;
      camTrans.floatTime = 0;
      camTrans.floatWeight = 0;
      return false;
    }

    camTrans.beatStep = beatStep;
    camTrans.dur = clamp(baseDur * (0.48 + dPos * 1.45), 0.55, baseDur);
    camTrans.t = 0;
    camTrans.active = true;
    camTrans.floatTime = 0;
    camTrans.floatWeight = 0;
    return true;
  }

  function advanceDirector() {
    while (director.queue.length > 0) {
      const next = director.queue.shift();
      if (next.kind === 'cam') {
        if (startCameraGlide(next.beatStep, next.dur)) {
          director.current = next;
          director.mode = 'camera_glide';
          st.phase = 'camera_glide';
          st.animComplete = false;
          return;
        }
      } else if (next.kind === 'time') {
        if (Math.abs(next.to - st.masterTime) <= 1e-4) {
          st.masterTime = next.to;
          continue;
        }
        director.current = next;
        director.mode = next.dir > 0 ? 'playing_forward' : 'rewinding';
        st.phase = director.mode;
        st.animComplete = false;
        return;
      }
    }
    director.current = null;
    camTrans.active = false;
    const isIntro = st.intro < 1.0 && st.step === 0;
    director.mode = isIntro ? 'intro' : 'holding';
    st.phase = director.mode;
    st.animComplete = director.mode === 'holding';
  }

  function tick(now) {
    rafId = null;
    if (document.hidden || !st.visible) return;

    if (!st.ts) st.ts = now;
    const rawDt = Math.max(0, now - st.ts);
    const dt = Math.min(0.25, rawDt * 0.001);
    st.ts = now;

    if (rawDt > 0 && rawDt < 2000) {
      st.fpsEst = lerp(st.fpsEst, 1000 / rawDt, 0.12);
      if (rawDt > 180 && !isLowPowerGL && st.framesRendered > 2) {
        slowFrames++;
        if (slowFrames >= 3) {
          isLowPowerGL = true;
          renderer.transmissionResolutionScale = 0.36;
          resize();
        }
      } else if (rawDt < 80) {
        slowFrames = 0;
      }
    }

    if (!reducedMotion) {
      st.totalTime += dt;
      if (rigs.loaded) {
        st.stepTime += dt;
        if (st.intro < 1.0) {
          st.intro = Math.min(1.0, st.intro + dt / INTRO_DURATION);
        }
      }
    } else if (rigs.loaded) {
      st.intro = 1.0;
    }

    const pDamp = 1 - Math.exp(-6.2 * dt);
    st.px += (st.tx - st.px) * pDamp;
    st.py += (st.ty - st.py) * pDamp;

    // Advance sequenced director state machine (Position Camera -> Play/Rewind -> Hold/Float)
    if (!reducedMotion && rigs.loaded) {
      if (director.current) {
        if (director.current.kind === 'cam') {
          applyCameraPose(dt);
          if (!camTrans.active) {
            advanceDirector();
          }
        } else if (director.current.kind === 'time') {
          applyCameraPose(dt);
          const nextT = st.masterTime + director.current.dir * director.current.speed * dt;
          if ((director.current.dir > 0 && nextT >= director.current.to) ||
              (director.current.dir < 0 && nextT <= director.current.to)) {
            st.masterTime = director.current.to;
            advanceDirector();
          } else {
            st.masterTime = nextT;
          }
        }
      } else {
        // Idle: intro unveiling or gentle floating hold
        const isIntro = st.intro < 1.0 && st.step === 0;
        director.mode = isIntro ? 'intro' : 'holding';
        st.phase = director.mode;
        st.animComplete = director.mode === 'holding';
        applyCameraPose(dt);
      }
    } else {
      applyCameraPose(dt);
    }

    evalSceneAtTime(st.masterTime, st.totalTime);
    renderFrame();

    rafId = requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------------------
  // Resize, UI Sync & Public API
  // ---------------------------------------------------------------------------
  function resize() {
    const rect = (stageEl || canvas).getBoundingClientRect();
    st.cw = Math.max(2, Math.round(rect.width));
    st.ch = Math.max(2, Math.round(rect.height));
    st.dpr = isLowPowerGL ? 1.0 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2.0);

    renderer.setPixelRatio(st.dpr);
    renderer.setSize(st.cw, st.ch, false);
    camera.aspect = st.cw / st.ch;
    camera.updateProjectionMatrix();
    renderFrame();
  }

  function syncCaption(stepIdx) {
    const s = clamp(stepIdx, 0, 3);
    st.plate = PLATES[s][0];
    st.caption = PLATES[s][1];
    if (plateNumEl) plateNumEl.textContent = st.plate;
    if (plateCapEl) plateCapEl.textContent = st.caption;
  }

  function syncPips(stepIdx) {
    stepPips.forEach((el) => {
      const idx = Number(el.dataset.plateStep);
      const isCurrent = idx === stepIdx;
      el.classList.toggle('active', isCurrent);
      el.classList.toggle('done', idx < stepIdx);
      if (isCurrent) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    });
  }

  function goToStep(stepIdx) {
    const s = clamp(Number(stepIdx) || 0, 0, 3);
    const changed = s !== st.step;
    st.step = s;
    if (changed) st.stepTime = 0;
    syncPips(s);
    syncCaption(s);

    if (reducedMotion) {
      st.masterTime = MARKS[s];
      director.queue = [];
      director.current = null;
      director.mode = 'holding';
      director.activeCamBeat = s;
      st.phase = 'holding';
      st.animComplete = true;
      st.cameraAzimuth = 0;
      camTrans.active = false;
      camTrans.floatTime = 0;
      camTrans.floatWeight = 0;
      const b = getCameraBeat(s);
      camCur.pos.copy(b.pos);
      camCur.target.copy(b.target);
      camCur.fov = b.fov;
      camCur.parX = b.parX;
      camCur.parY = b.parY;
      applyCameraPose(0);
      evalSceneAtTime(st.masterTime, st.totalTime);
      renderFrame();
      return;
    }

    director.queue = [];
    director.current = null;
    const targetTime = MARKS[s];

    if (targetTime > st.masterTime + 1e-4) {
      // Forward: for each segment, position camera to the scene's right angle FIRST, then play forward
      const spd = (targetTime - st.masterTime) > 5.0 ? 1.65 : 1.0;
      for (let seg = 1; seg <= 3; seg++) {
        if (MARKS[seg] > st.masterTime + 1e-4 && MARKS[seg - 1] < targetTime - 1e-4) {
          director.queue.push({ kind: 'cam', beatStep: seg, dur: 1.15 });
          director.queue.push({
            kind: 'time',
            to: Math.min(MARKS[seg], targetTime),
            speed: spd,
            dir: 1,
            beatStep: seg,
          });
        }
      }
    } else if (targetTime < st.masterTime - 1e-4) {
      // Rewind: for each reversed segment, position camera FIRST, rewind props smoothly, then glide to destination beat
      const spd = (st.masterTime - targetTime) > 5.0 ? 2.15 : 1.45;
      for (let seg = 3; seg >= 1; seg--) {
        if (MARKS[seg - 1] < st.masterTime - 1e-4 && MARKS[seg] > targetTime + 1e-4) {
          director.queue.push({ kind: 'cam', beatStep: seg, dur: 0.95 });
          director.queue.push({
            kind: 'time',
            to: Math.max(MARKS[seg - 1], targetTime),
            speed: spd,
            dir: -1,
            beatStep: seg,
          });
        }
      }
      director.queue.push({ kind: 'cam', beatStep: s, dur: 1.05 });
    } else {
      director.queue.push({ kind: 'cam', beatStep: s, dur: 1.00 });
    }

    advanceDirector();
    evalSceneAtTime(st.masterTime, st.totalTime);
    startLoop();
  }

  function setPaperMode() {
    st.paperMode = 0;
  }

  function setRenderStyle() {
    return 'photoreal-pbr';
  }

  if (typeof ResizeObserver !== 'undefined' && (stageEl || canvas)) {
    new ResizeObserver(resize).observe(stageEl || canvas);
  }
  window.addEventListener('resize', resize, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  reducedMotionMQ?.addEventListener?.('change', (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) {
      goToStep(st.step);
    } else {
      startLoop();
    }
  });

  if (typeof IntersectionObserver !== 'undefined' && (stageEl || canvas)) {
    new IntersectionObserver((entries) => {
      const nowVisible = entries.some((e) => e.isIntersecting);
      st.visible = nowVisible;
      if (nowVisible) startLoop();
      else stopLoop();
    }, { rootMargin: '200px', threshold: 0.01 }).observe(stageEl || canvas);
  }

  if (stageEl) {
    stageEl.addEventListener('pointermove', (e) => {
      const r = stageEl.getBoundingClientRect();
      if (!r.width || !r.height) return;
      st.tx = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
      st.ty = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
    }, { passive: true });
    stageEl.addEventListener('pointerleave', () => { st.tx = 0; st.ty = 0; }, { passive: true });
  }

  canvas.addEventListener('click', () => {
    goToStep((st.step + 1) % 4);
  });

  stepPips.forEach((pip) => {
    pip.addEventListener('click', () => {
      goToStep(Number(pip.dataset.plateStep));
    });
  });

  const getState = () => ({
    engine: 'threejs-webgl2-photoreal-pbr',
    ready: rigs.loaded,
    frame0Loaded: rigs.loaded,
    sequenceLoaded: rigs.loaded,
    currentStep: st.step,
    masterTime: +st.masterTime.toFixed(3),
    stepTime: +st.stepTime.toFixed(3),
    directorMode: director.mode,
    phase: st.phase,
    animComplete: st.animComplete,
    cameraTransitioning: director.mode === 'camera_glide',
    cameraPos: [
      +camera.position.x.toFixed(4),
      +camera.position.y.toFixed(4),
      +camera.position.z.toFixed(4),
    ],
    cameraAzimuth: +st.cameraAzimuth.toFixed(4),
    renderStyle: 'photoreal-pbr',
    corkAttached: st.corkAttached,
    calyxPried: st.calyxPried,
    paperMode: 0,
    introProgress: +st.intro.toFixed(3),
    fps: Math.round(st.fpsEst),
    framesRendered: st.framesRendered,
    plate: st.plate,
    caption: st.caption,
    canvasWidth: canvas.width,
    canvasHeight: canvas.height,
    fallbackUsed: false,
  });

  window.SourceCocoStage = { goToStep, setPaperMode, setRenderStyle, getState };
  window.__lnStageReady = false;
  window.__lnStageState = getState;

  resize();
  distScaleCur = getDistScale();
  applyCameraPose(0);
  syncPips(0);
  syncCaption(0);
  if (typeof window.__sourceCocoStep === 'number' && window.__sourceCocoStep !== 0) {
    goToStep(window.__sourceCocoStep);
  }
  startLoop();
}

