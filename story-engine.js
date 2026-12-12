/**
 * Source Coco — From Palm to Hands
 * Full-Viewport 3D WebGPU Interactive Story Engine (Three.js WebGPU + TSL Node Shaders)
 *
 * Mobile & iPhone 14 Pro Max Optimized:
 *   - Phase 1 Instant Boot: renders Chapter 01 (TSL Dawn Sky, Ocean & Living Palm Canopy)
 *     on Frame 1 with zero wait for GLB/texture downloads.
 *   - Phase 2 Silent Hydration: streams sculpted high-poly GLBs & PBR maps in parallel
 *     in the background and mounts them seamlessly without blocking the UI.
 *   - Bulletproof iOS WebGPU -> WebGL2 fallback: catches init failures or timeouts and
 *     automatically retries with forceWebGL: true, plus disables expensive multi-pass
 *     transmission FBOs on mobile GPUs so iPhone Safari stays locked at 60fps.
 */
import * as THREE from 'three/webgpu';
import {
  color,
  mix,
  smoothstep,
  positionLocal,
  positionWorld,
  normalWorld,
  uv,
  time,
  sin,
  cos,
  dot,
  normalize,
  cameraPosition,
  uniform,
  float,
  vec3,
  pow,
  clamp,
  abs,
  fract,
  max,
} from 'three/tsl';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const ASSETS = {
  heroGlb: './preview-3d/assets/studio_hero_m1.glb',
  calyxGlb: './studio/viewer/coco_flower_cap.glb',
  corkGlb: './studio/viewer/coconut_conical_cork.glb',
  ballNor: './preview-3d/assets/ball_emboss_nor.png',
  ballBump: './preview-3d/assets/ball_emboss_bump.png',
  teakDiff: './preview-3d/assets/teak_diff.webp',
  teakNor: './preview-3d/assets/teak_nor.webp',
  teakRough: './preview-3d/assets/teak_rough.webp',
  barkDiff: './assets/bark_diff.jpg',
};

const IS_MOBILE = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') || (navigator.maxTouchPoints > 1 && window.innerWidth < 1024);

// ---------------------------------------------------------------------------
// Math & Easing Helpers
// ---------------------------------------------------------------------------
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const clampRange = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOutCubic = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

// ---------------------------------------------------------------------------
// Procedural High-Contrast Studio & Coastal PMREM IBL
// ---------------------------------------------------------------------------
function buildCoastalStudioEnv(renderer) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();

    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(14, 24, 12),
      new THREE.MeshBasicMaterial({ color: '#2b2a29', side: THREE.BackSide })
    );
    envScene.add(shell);

    const addPanel = (w, h, col, pos, rx = 0, ry = 0) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })
      );
      m.position.set(pos[0], pos[1], pos[2]);
      m.rotation.set(rx, ry, 0);
      envScene.add(m);
    };

    addPanel(12, 7, new THREE.Color(3.6, 3.2, 2.7), [0, 6.8, 0.5], Math.PI / 2, 0);
    addPanel(2.8, 8.2, new THREE.Color(5.6, 4.4, 3.2), [6.2, 2.4, 2.0], 0, -Math.PI * 0.42);
    addPanel(3.4, 7.0, new THREE.Color(2.2, 3.1, 3.9), [-6.4, 2.8, 2.2], 0, Math.PI * 0.40);
    addPanel(10.0, 3.4, new THREE.Color(4.4, 3.2, 2.2), [0, 1.5, -7.8], 0, 0);
    addPanel(2.6, 8.2, new THREE.Color(0.06, 0.06, 0.07), [-3.8, 1.8, 5.4], 0, Math.PI * 0.18);
    addPanel(2.6, 8.2, new THREE.Color(0.07, 0.07, 0.08), [3.8, 1.8, 5.4], 0, -Math.PI * 0.18);
    addPanel(16, 16, new THREE.Color(0.58, 0.44, 0.30), [0, -4.5, 0], -Math.PI / 2, 0);

    const rt = pmrem.fromScene(envScene, 0.035);
    pmrem.dispose();
    return rt.texture;
  } catch (err) {
    console.warn('PMREM environment fallback skipped:', err);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Soft Radial Contact Shadow Texture
// ---------------------------------------------------------------------------
function makeContactShadowTex() {
  const s = 128;
  const cv = document.createElement('canvas');
  cv.width = s;
  cv.height = s;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, s * 0.05, s / 2, s / 2, s * 0.48);
  g.addColorStop(0.0, 'rgba(12, 10, 8, 0.56)');
  g.addColorStop(0.45, 'rgba(12, 10, 8, 0.24)');
  g.addColorStop(0.78, 'rgba(12, 10, 8, 0.05)');
  g.addColorStop(1.0, 'rgba(12, 10, 8, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(cv);
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// TSL Procedural Sky Dome
// ---------------------------------------------------------------------------
function buildTslSkyDome() {
  const uZenith = uniform(new THREE.Color('#132d46'));
  const uHorizon = uniform(new THREE.Color('#f09d62'));
  const uGround = uniform(new THREE.Color('#132830'));
  const uSunCol = uniform(new THREE.Color('#ffe8b6'));
  const uSunDir = uniform(new THREE.Vector3(0.42, 0.15, -0.89).normalize());

  const dir = normalize(positionLocal);
  const elev = clamp(dir.y, -1.0, 1.0);
  const skyGrad = pow(clamp(elev, 0.0, 1.0), 0.52);
  const upperCol = mix(uHorizon, uZenith, skyGrad);
  const belowMask = smoothstep(float(-0.18), float(0.02), elev);
  const baseSky = mix(uGround, upperCol, belowMask);

  const horizonGlow = pow(float(1.0).sub(clamp(abs(elev), 0.0, 1.0)), 6.0).mul(0.28);
  const sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
  const sunHalo = pow(sunAmt, 14.0).mul(0.42);
  const sunCore = pow(sunAmt, 240.0).mul(1.8);
  const finalCol = baseSky
    .add(uSunCol.mul(horizonGlow))
    .add(uSunCol.mul(sunHalo))
    .add(uSunCol.mul(sunCore));

  const mat = new THREE.MeshBasicNodeMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  mat.colorNode = finalCol;

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(85, 32, 20), mat);
  mesh.renderOrder = -10;
  return {
    mesh,
    uniforms: { uZenith, uHorizon, uGround, uSunCol, uSunDir },
  };
}

// ---------------------------------------------------------------------------
// TSL Animated Atlantic Ocean Plane
// ---------------------------------------------------------------------------
function buildTslOcean() {
  const uDeepCol = uniform(new THREE.Color('#0c3448'));
  const uShallowCol = uniform(new THREE.Color('#1d6c72'));
  const uSunCol = uniform(new THREE.Color('#ffe8b6'));
  const uSunDir = uniform(new THREE.Vector3(0.42, 0.15, -0.89).normalize());
  const uWaveSpeed = uniform(1.0);

  const wp = positionWorld;
  const t = time.mul(uWaveSpeed);

  const w1 = sin(wp.x.mul(0.55).add(wp.z.mul(0.32)).add(t.mul(1.1)));
  const w2 = cos(wp.x.mul(0.28).sub(wp.z.mul(0.75)).add(t.mul(0.85)));
  const w3 = sin(wp.x.mul(1.35).add(wp.z.mul(1.15)).sub(t.mul(1.65))).mul(0.45);
  const ripple = w1.add(w2).add(w3).mul(0.33);

  const viewDir = normalize(cameraPosition.sub(wp));
  const pseudoNorm = normalize(
    vec3(
      w1.mul(0.08).add(w3.mul(0.06)),
      float(1.0),
      w2.mul(0.08).sub(w3.mul(0.05))
    )
  );

  const fresnel = pow(float(1.0).sub(max(dot(viewDir, pseudoNorm), 0.0)), 3.2);
  const waterBase = mix(uDeepCol, uShallowCol, clamp(ripple.mul(0.5).add(0.5), 0.0, 1.0));
  const halfVec = normalize(normalize(uSunDir).add(viewDir));
  const spec = pow(max(dot(pseudoNorm, halfVec), 0.0), 96.0).mul(1.45);
  const broadGlint = pow(max(dot(pseudoNorm, halfVec), 0.0), 14.0).mul(0.28);

  const dist = clamp(wp.z.negate().sub(4.0).div(52.0), 0.0, 1.0);
  const col = mix(waterBase, uSunCol.mul(0.65), fresnel.mul(0.55))
    .add(uSunCol.mul(spec.add(broadGlint)))
    .mul(float(1.0).sub(dist.mul(0.18)));

  const mat = new THREE.MeshBasicNodeMaterial({
    transparent: true,
    opacity: 0.96,
  });
  mat.colorNode = col;

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(140, 88, 1, 1), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(4.0, -1.65, -38);
  return {
    mesh,
    uniforms: { uDeepCol, uShallowCol, uSunCol, uSunDir, uWaveSpeed },
  };
}

// ---------------------------------------------------------------------------
// TSL Animated Crystal Coconut Water Pour Stream Material
// ---------------------------------------------------------------------------
function createTslWaterStreamMaterial() {
  const uOpacity = uniform(0.0);
  const uFlowSpeed = uniform(3.8);

  const vUv = uv();
  const viewDir = normalize(cameraPosition.sub(positionWorld));
  const nW = normalize(normalWorld);
  const fresnel = pow(float(1.0).sub(abs(dot(viewDir, nW))), 2.1);

  const flowPhase = vUv.x.mul(16.0).sub(time.mul(uFlowSpeed));
  const shimmer = sin(flowPhase).mul(0.5).add(0.5);
  const fineStreaks = sin(vUv.y.mul(24.0).add(flowPhase.mul(1.6))).mul(0.5).add(0.5);

  const coreCol = color('#eef8f3');
  const rimCol = color('#fff8df');
  const finalCol = mix(coreCol, rimCol, clamp(fresnel.mul(0.75).add(shimmer.mul(0.25)), 0.0, 1.0))
    .add(vec3(0.24, 0.26, 0.22).mul(fineStreaks.mul(0.35)));

  const mat = new THREE.MeshBasicNodeMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  mat.colorNode = finalCol;
  mat.opacityNode = uOpacity.mul(clamp(float(0.68).add(fresnel.mul(0.32)), 0.0, 1.0));

  return { mat, uniforms: { uOpacity, uFlowSpeed } };
}

// ---------------------------------------------------------------------------
// TSL Glowing Miami Cold-Chain Courier Arc Material (Chapter 05)
// ---------------------------------------------------------------------------
function createTslCourierArcMaterial(phaseOffset = 0.0) {
  const uReveal = uniform(0.0);
  const uSpeed = uniform(0.52);

  const vUv = uv();
  const pulsePos = fract(time.mul(uSpeed).add(float(phaseOffset)));
  const distToPulse = abs(vUv.x.sub(pulsePos));
  const headGlow = smoothstep(float(0.16), float(0.0), distToPulse);
  const trail = smoothstep(float(0.38), float(0.0), distToPulse).mul(0.45);

  const baseCol = color('#71c3d4');
  const goldPulse = color('#ffe6a3');
  const outCol = mix(baseCol, goldPulse, clamp(headGlow.add(trail), 0.0, 1.0))
    .add(goldPulse.mul(headGlow.mul(1.3)));

  const mat = new THREE.MeshBasicNodeMaterial({
    transparent: true,
    depthWrite: false,
  });
  mat.colorNode = outCol;
  mat.opacityNode = uReveal.mul(float(0.38).add(headGlow.mul(0.62)).add(trail.mul(0.35)));

  return { mat, uniforms: { uReveal, uSpeed } };
}

// ---------------------------------------------------------------------------
// Procedural Fast Young Green Coconut (Instant Phase 1 Placeholder -> Upgraded by GLB)
// ---------------------------------------------------------------------------
function createProceduralGreenCoconut() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 18, 14),
    new THREE.MeshStandardMaterial({ color: '#5b8f2d', roughness: 0.38, metalness: 0.02 })
  );
  body.scale.set(0.95, 1.12, 0.95);
  body.position.y = 0.068;
  g.add(body);
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.032, 0.022, 10),
    new THREE.MeshStandardMaterial({ color: '#697834', roughness: 0.65 })
  );
  cap.position.y = 0.132;
  g.add(cap);
  return g;
}

// ---------------------------------------------------------------------------
// Procedural 3D Living Miami Coconut Palm Canopy (Instant Frame 1 Build!)
// ---------------------------------------------------------------------------
function createPinnateFrondGeometry(len = 2.6, arch = 0.72, leafletPairs = 22) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vIdx = 0;

  const pushTri = (a, b, c, na, nb, nc, ua, ub, uc) => {
    positions.push(...a, ...b, ...c);
    normals.push(...na, ...nb, ...nc);
    uvs.push(...ua, ...ub, ...uc);
    indices.push(vIdx, vIdx + 1, vIdx + 2);
    vIdx += 3;
  };

  const spineSegs = 14;
  const spinePts = [];
  for (let i = 0; i <= spineSegs; i++) {
    const t = i / spineSegs;
    const z = t * len;
    const y = Math.sin(t * Math.PI * 0.72) * 0.32 - Math.pow(t, 2.2) * arch;
    spinePts.push([0, y, z, t]);
  }
  for (let i = 0; i < spineSegs; i++) {
    const [x0, y0, z0, t0] = spinePts[i];
    const [x1, y1, z1, t1] = spinePts[i + 1];
    const w0 = lerp(0.034, 0.005, t0);
    const w1 = lerp(0.034, 0.005, t1);
    pushTri([x0 - w0, y0, z0], [x0 + w0, y0, z0], [x1 + w1, y1, z1], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, t0], [1, t0], [1, t1]);
    pushTri([x0 - w0, y0, z0], [x1 + w1, y1, z1], [x1 - w1, y1, z1], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, t0], [1, t1], [0, t1]);
  }

  for (let i = 2; i <= leafletPairs; i++) {
    const t = i / (leafletPairs + 1);
    const z = t * len;
    const y = Math.sin(t * Math.PI * 0.72) * 0.32 - Math.pow(t, 2.2) * arch;
    const env = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const leafLen = (0.28 + 0.62 * env) * (len / 2.6);
    const leafW = 0.028 * (0.55 + 0.45 * env);

    for (const side of [-1, 1]) {
      const sweepZ = 0.24 * leafLen * (0.5 + 0.7 * t);
      const midX = side * leafLen * 0.54;
      const midY = y + 0.055 * env - 0.04;
      const midZ = z + sweepZ * 0.45;
      const tipX = side * leafLen;
      const tipY = y - 0.16 * leafLen - 0.03 * t;
      const tipZ = z + sweepZ;

      const rootF = [0, y, z + leafW];
      const rootB = [0, y, z - leafW];
      const midF = [midX, midY, midZ + leafW * 0.8];
      const midB = [midX, midY, midZ - leafW * 0.8];
      const tip = [tipX, tipY, tipZ];
      const n = [side * 0.22, 0.94, 0.14];

      pushTri(rootB, rootF, midF, n, n, n, [0, 0], [0, 1], [0.5, 1]);
      pushTri(rootB, midF, midB, n, n, n, [0, 0], [0.5, 1], [0.5, 0]);
      pushTri(midB, midF, tip, n, n, n, [0.5, 0], [0.5, 1], [1, 0.5]);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildLivingPalmCanopy() {
  const group = new THREE.Group();

  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.85, -1.7, -2.35),
    new THREE.Vector3(-1.22, 1.1, -1.60),
    new THREE.Vector3(-0.58, 3.85, -0.82),
    new THREE.Vector3(-0.14, 5.75, -0.26),
    new THREE.Vector3(0.0, 6.26, -0.14),
  ]);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 36, 0.20, 12, false);
  const posAttr = trunkGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vy = posAttr.getY(i);
    const t = clamp01((vy + 1.7) / 7.96);
    const ring = 1.0 + Math.sin(vy * 24.0) * 0.036;
    const taper = lerp(1.36, 0.64, t) * ring;
    const center = trunkCurve.getPoint(t);
    posAttr.setX(i, center.x + (posAttr.getX(i) - center.x) * taper);
    posAttr.setZ(i, center.z + (posAttr.getZ(i) - center.z) * taper);
  }
  trunkGeo.computeVertexNormals();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#8f7b65',
    roughness: 0.92,
    metalness: 0.02,
  });
  const trunkMesh = new THREE.Mesh(trunkGeo, trunkMat);
  group.add(trunkMesh);

  const crownCenter = new THREE.Vector3(0.0, 6.26, -0.14);
  const crownLathePts = [
    new THREE.Vector2(0.128, -0.22),
    new THREE.Vector2(0.138, -0.06),
    new THREE.Vector2(0.162, 0.12),
    new THREE.Vector2(0.155, 0.28),
    new THREE.Vector2(0.118, 0.42),
    new THREE.Vector2(0.045, 0.50),
    new THREE.Vector2(0.0, 0.52),
  ];
  const crownCoreMat = new THREE.MeshStandardMaterial({
    color: '#5a4630',
    roughness: 0.94,
  });
  const crownCore = new THREE.Mesh(new THREE.LatheGeometry(crownLathePts, 18), crownCoreMat);
  crownCore.position.copy(crownCenter);
  group.add(crownCore);

  const petioleMat = new THREE.MeshStandardMaterial({ color: '#4d6629', roughness: 0.68 });
  const stipuleMat = new THREE.MeshStandardMaterial({ color: '#4f3a25', roughness: 0.94 });
  for (let i = 0; i < 10; i++) {
    const az = (i / 10) * Math.PI * 2;
    const pCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.04, 0.09),
      new THREE.Vector3(0, 0.22, 0.14),
      new THREE.Vector3(0, 0.36, 0.22),
    ]);
    const pGeo = new THREE.TubeGeometry(pCurve, 8, 0.020, 7, false);
    const pMesh = new THREE.Mesh(pGeo, i % 2 === 0 ? petioleMat : stipuleMat);
    pMesh.position.copy(crownCenter).add(new THREE.Vector3(0, (i % 3) * 0.03, 0));
    pMesh.rotation.y = az;
    group.add(pMesh);
  }

  const spadixGroup = new THREE.Group();
  spadixGroup.position.copy(crownCenter).add(new THREE.Vector3(0.05, 0.02, 0.10));
  group.add(spadixGroup);

  const spadixMat = new THREE.MeshStandardMaterial({ color: '#70582d', roughness: 0.80 });
  const spadixCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.06, -0.05),
    new THREE.Vector3(0.09, 0.0, 0.12),
    new THREE.Vector3(0.14, -0.18, 0.22),
  ]);
  spadixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(spadixCurve, 12, 0.020, 8, false), spadixMat));

  // Sibling slots (immediately populated with fast procedural green coconuts, then upgraded once GLB lands!)
  const sibSlots = new THREE.Group();
  spadixGroup.add(sibSlots);

  const sibSpecs = [
    { pos: [0.01, -0.34, 0.14], rot: [0.14, 0.4, 0.22], sc: 0.94 },
    { pos: [0.24, -0.31, 0.13], rot: [-0.12, -0.5, -0.24], sc: 0.92 },
    { pos: [0.13, -0.24, 0.02], rot: [0.18, 1.1, 0.08], sc: 0.88 },
  ];
  for (const sb of sibSpecs) {
    const twig = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.11, -0.08, 0.15),
      new THREE.Vector3(sb.pos[0], sb.pos[1] + 0.13, sb.pos[2]),
    ]);
    spadixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(twig, 6, 0.008, 6, false), spadixMat));

    const placeholder = createProceduralGreenCoconut();
    placeholder.position.set(...sb.pos);
    placeholder.rotation.set(...sb.rot);
    placeholder.scale.setScalar(sb.sc);
    sibSlots.add(placeholder);
  }

  const frondGeoA = createPinnateFrondGeometry(2.75, 0.78, IS_MOBILE ? 18 : 24);
  const frondGeoB = createPinnateFrondGeometry(2.25, 0.56, IS_MOBILE ? 14 : 18);
  const frondMat = new THREE.MeshStandardMaterial({
    color: '#3c7328',
    roughness: 0.46,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const frondSunMat = new THREE.MeshStandardMaterial({
    color: '#5d9534',
    roughness: 0.40,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const fronds = [];
  const frondSpecs = [
    { az: -2.6, pitch: -0.22, roll: 0.08, geo: frondGeoA, mat: frondMat },
    { az: -1.9, pitch: -0.10, roll: -0.06, geo: frondGeoA, mat: frondSunMat },
    { az: -1.15, pitch: -0.28, roll: 0.10, geo: frondGeoA, mat: frondMat },
    { az: -0.42, pitch: -0.34, roll: -0.05, geo: frondGeoB, mat: frondSunMat },
    { az: 0.32, pitch: -0.18, roll: 0.06, geo: frondGeoA, mat: frondSunMat },
    { az: 1.05, pitch: -0.25, roll: -0.08, geo: frondGeoA, mat: frondMat },
    { az: 1.82, pitch: -0.12, roll: 0.04, geo: frondGeoA, mat: frondSunMat },
    { az: 2.58, pitch: -0.26, roll: -0.07, geo: frondGeoB, mat: frondMat },
    { az: -2.2, pitch: -0.58, roll: 0.03, geo: frondGeoB, mat: frondSunMat },
    { az: -0.8, pitch: -0.62, roll: -0.04, geo: frondGeoB, mat: frondSunMat },
    { az: 0.72, pitch: -0.56, roll: 0.05, geo: frondGeoB, mat: frondSunMat },
    { az: 2.1, pitch: -0.60, roll: -0.03, geo: frondGeoB, mat: frondSunMat },
  ];

  for (let i = 0; i < frondSpecs.length; i++) {
    const sp = frondSpecs[i];
    const pivot = new THREE.Group();
    pivot.position.copy(crownCenter).add(new THREE.Vector3(0, 0.24, 0));
    pivot.rotation.order = 'YXZ';
    pivot.rotation.y = sp.az;
    pivot.rotation.x = sp.pitch;
    pivot.rotation.z = sp.roll;
    pivot.add(new THREE.Mesh(sp.geo, sp.mat));
    group.add(pivot);
    fronds.push({ pivot, basePitch: sp.pitch, baseRoll: sp.roll, phase: i * 0.73 });
  }

  const bgPalmMat = new THREE.MeshStandardMaterial({ color: '#1b3526', roughness: 0.9 });
  for (const [bx, bz, sc, lean] of [
    [-7.5, -14.0, 1.05, 0.18],
    [-4.2, -16.5, 0.92, -0.14],
    [5.6, -15.5, 1.12, -0.22],
    [9.4, -18.0, 0.95, 0.16],
  ]) {
    const pGroup = new THREE.Group();
    const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 6.4, 8), bgPalmMat);
    tMesh.position.y = 3.2;
    tMesh.rotation.z = lean;
    pGroup.add(tMesh);
    for (let k = 0; k < 5; k++) {
      const f = new THREE.Mesh(frondGeoB, bgPalmMat);
      f.position.set(-Math.sin(lean) * 3.1, 6.2, 0);
      f.rotation.order = 'YXZ';
      f.rotation.y = (k / 5) * Math.PI * 2;
      f.rotation.x = -0.22;
      f.scale.setScalar(0.85);
      pGroup.add(f);
    }
    pGroup.position.set(bx, -1.6, bz);
    pGroup.scale.setScalar(sc);
    group.add(pGroup);
  }

  const heroHangAnchor = new THREE.Vector3(0.18, 5.90, 0.21);

  return {
    group,
    fronds,
    spadixGroup,
    heroHangAnchor,
    applyBarkTexture(tex) {
      if (!tex) return;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 12);
      tex.colorSpace = THREE.SRGBColorSpace;
      trunkMat.map = tex;
      trunkMat.needsUpdate = true;
      crownCoreMat.map = tex;
      crownCoreMat.needsUpdate = true;
    },
    upgradeSiblings(cocoTemplate, calyxTemplate) {
      if (!cocoTemplate) return;
      sibSlots.clear();
      for (const sb of sibSpecs) {
        const sib = cocoTemplate.clone(true);
        const bc = sib.getObjectByName('Hero_Coconut_Bore_BoreCavity');
        const br = sib.getObjectByName('Hero_Coconut_Bore_WhiteMeatRim');
        if (bc) bc.visible = false;
        if (br) br.visible = false;
        if (calyxTemplate) {
          const cap = calyxTemplate.clone(true);
          cap.position.set(0, 0.132, 0);
          sib.add(cap);
        }
        sib.position.set(...sb.pos);
        sib.rotation.set(...sb.rot);
        sib.scale.setScalar(sb.sc);
        sibSlots.add(sib);
      }
    },
  };
}

// ---------------------------------------------------------------------------
// Reclaimed Teak Workbench (Instant Build, Textures Hydrate Seamlessly)
// ---------------------------------------------------------------------------
function buildTeakWorkbench() {
  const group = new THREE.Group();

  const plankMat = new THREE.MeshStandardMaterial({
    color: '#b8926d',
    roughness: 0.72,
    metalness: 0.02,
  });

  const plankCount = 5;
  const plankDepth = 0.145;
  const plankGap = 0.004;
  const totalD = plankCount * plankDepth + (plankCount - 1) * plankGap;
  for (let i = 0; i < plankCount; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.042, plankDepth), plankMat);
    p.position.set(0, -0.021, -totalD / 2 + plankDepth / 2 + i * (plankDepth + plankGap));
    p.receiveShadow = true;
    group.add(p);
  }

  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.085, totalD - 0.08),
    new THREE.MeshStandardMaterial({ color: '#5b422c', roughness: 0.88 })
  );
  apron.position.set(0, -0.084, 0);
  group.add(apron);

  const basketGroup = new THREE.Group();
  basketGroup.position.set(0.38, 0, -0.20);
  const basketRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.145, 0.108, 0.125, 20, 1, true),
    new THREE.MeshStandardMaterial({ color: '#8f6b43', roughness: 0.90, side: THREE.DoubleSide })
  );
  basketRim.position.y = 0.0625;
  basketGroup.add(basketRim);

  const basketFloor = new THREE.Mesh(
    new THREE.CircleGeometry(0.106, 18),
    new THREE.MeshStandardMaterial({ color: '#6b4d2e', roughness: 0.95 })
  );
  basketFloor.rotation.x = -Math.PI / 2;
  basketFloor.position.y = 0.004;
  basketGroup.add(basketFloor);

  const extraCocoMat = new THREE.MeshStandardMaterial({ color: '#4c7b2d', roughness: 0.44 });
  for (const [cx, cy, cz, rz] of [
    [-0.045, 0.085, -0.02, 0.3],
    [0.045, 0.082, 0.025, -0.45],
    [0.0, 0.125, -0.01, 0.18],
  ]) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 10), extraCocoMat);
    c.scale.set(0.92, 1.12, 0.92);
    c.position.set(cx, cy, cz);
    c.rotation.z = rz;
    basketGroup.add(c);
  }
  group.add(basketGroup);

  const frondGeo = createPinnateFrondGeometry(1.45, 0.42, 16);
  const eaveFrond = new THREE.Mesh(
    frondGeo,
    new THREE.MeshStandardMaterial({ color: '#3f762b', roughness: 0.48, side: THREE.DoubleSide })
  );
  eaveFrond.position.set(0.62, 0.56, -0.45);
  eaveFrond.rotation.set(-0.22, -2.35, 0.12);
  group.add(eaveFrond);

  const trayRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.0022, 10, 44),
    new THREE.MeshStandardMaterial({ color: '#b89656', roughness: 0.34, metalness: 0.85 })
  );
  trayRing.rotation.x = Math.PI / 2;
  trayRing.position.set(0.16, 0.0018, 0.015);
  group.add(trayRing);

  return {
    group,
    applyTextures(diff, nor, rough) {
      for (const t of [diff, nor, rough]) {
        if (!t) continue;
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(2.2, 1.3);
      }
      if (diff) {
        diff.colorSpace = THREE.SRGBColorSpace;
        plankMat.color.set('#c9a684');
        plankMat.map = diff;
      }
      if (nor) {
        plankMat.normalMap = nor;
        plankMat.normalScale.set(0.85, 0.85);
      }
      if (rough) plankMat.roughnessMap = rough;
      plankMat.needsUpdate = true;
    },
  };
}

// ---------------------------------------------------------------------------
// Chapter 05: 3D Architectural Miami Coastline Relief & Courier Route Arcs
// ---------------------------------------------------------------------------
function buildMiamiColdChainScene() {
  const group = new THREE.Group();
  group.position.set(4.6, 0.0, 0.0);

  const bayWater = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.24, 0.032, 48),
    new THREE.MeshStandardMaterial({ color: '#0e2c3c', roughness: 0.24, metalness: 0.35 })
  );
  bayWater.position.y = -0.016;
  group.add(bayWater);

  const bezel = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.006, 10, 56),
    new THREE.MeshStandardMaterial({ color: '#c4a262', roughness: 0.3, metalness: 0.88 })
  );
  bezel.rotation.x = Math.PI / 2;
  bezel.position.y = 0.001;
  group.add(bezel);

  const landMat = new THREE.MeshStandardMaterial({ color: '#2b3e46', roughness: 0.70, metalness: 0.14 });
  const hiLandMat = new THREE.MeshStandardMaterial({ color: '#3b535c', roughness: 0.60, metalness: 0.18 });
  for (const b of [
    { pos: [-0.42, 0.012, 0.32], size: [0.46, 0.024, 0.42], mat: hiLandMat },
    { pos: [-0.66, 0.010, -0.08], size: [0.36, 0.020, 0.48], mat: landMat },
    { pos: [-0.22, 0.015, -0.10], size: [0.30, 0.030, 0.36], mat: hiLandMat },
    { pos: [-0.24, 0.012, -0.52], size: [0.36, 0.024, 0.30], mat: landMat },
    { pos: [0.36, 0.010, 0.42], size: [0.16, 0.020, 0.34], mat: landMat },
    { pos: [0.46, 0.013, -0.22], size: [0.18, 0.026, 0.78], mat: hiLandMat },
  ]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...b.size), b.mat);
    m.position.set(...b.pos);
    group.add(m);
  }

  const towerMat = new THREE.MeshStandardMaterial({ color: '#6b8692', roughness: 0.34, metalness: 0.56 });
  for (const [tx, ty, tz, sx, sy, sz] of [
    [-0.24, 0.06, -0.08, 0.03, 0.075, 0.03],
    [-0.18, 0.055, -0.14, 0.028, 0.062, 0.028],
    [-0.29, 0.048, -0.16, 0.032, 0.048, 0.026],
    [0.45, 0.052, -0.16, 0.028, 0.056, 0.032],
    [0.47, 0.046, -0.34, 0.026, 0.044, 0.03],
  ]) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), towerMat);
    t.position.set(tx, ty, tz);
    group.add(t);
  }

  const origin = new THREE.Vector3(-0.34, 0.032, 0.26);
  const destinations = [
    { pt: new THREE.Vector3(-0.18, 0.036, -0.10), peak: 0.26, phase: 0.0 },
    { pt: new THREE.Vector3(0.45, 0.034, -0.18), peak: 0.36, phase: 0.25 },
    { pt: new THREE.Vector3(-0.62, 0.028, -0.04), peak: 0.22, phase: 0.50 },
    { pt: new THREE.Vector3(-0.22, 0.030, -0.50), peak: 0.32, phase: 0.75 },
  ];

  const beaconMat = new THREE.MeshBasicMaterial({ color: '#ffe5a8' });
  const originPin = new THREE.Mesh(new THREE.SphereGeometry(0.020, 12, 10), beaconMat);
  originPin.position.copy(origin);
  group.add(originPin);

  const arcMaterials = [];
  for (const d of destinations) {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), beaconMat);
    pin.position.copy(d.pt);
    group.add(pin);

    const mid = origin.clone().lerp(d.pt, 0.5);
    mid.y += d.peak;
    const curve = new THREE.QuadraticBezierCurve3(origin, mid, d.pt);
    const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.0062, 7, false);
    const { mat, uniforms } = createTslCourierArcMaterial(d.phase);
    arcMaterials.push(uniforms);
    group.add(new THREE.Mesh(tubeGeo, mat));
  }

  const carrierGroup = new THREE.Group();
  carrierGroup.position.set(0.08, 0.016, 0.14);
  const carrierBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.038, 0.155),
    new THREE.MeshStandardMaterial({ color: '#dcd7cc', roughness: 0.54, metalness: 0.14 })
  );
  carrierBase.position.y = 0.019;
  carrierGroup.add(carrierBase);

  const frostTrim = new THREE.Mesh(
    new THREE.BoxGeometry(0.288, 0.006, 0.163),
    new THREE.MeshStandardMaterial({ color: '#b4c5ce', roughness: 0.22, metalness: 0.88 })
  );
  frostTrim.position.y = 0.039;
  carrierGroup.add(frostTrim);

  const mistCount = 42;
  const mistGeo = new THREE.BufferGeometry();
  const mistPos = new Float32Array(mistCount * 3);
  const mistPhases = new Float32Array(mistCount);
  for (let i = 0; i < mistCount; i++) {
    const ang = (i / mistCount) * Math.PI * 2 + (i % 7) * 0.4;
    const rad = 0.06 + (i % 10) * 0.022;
    mistPos[i * 3] = Math.cos(ang) * rad;
    mistPos[i * 3 + 1] = 0.04 + (i % 8) * 0.026;
    mistPos[i * 3 + 2] = Math.sin(ang) * rad * 0.72;
    mistPhases[i] = i * 0.41;
  }
  mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
  const mistPoints = new THREE.Points(
    mistGeo,
    new THREE.PointsMaterial({ color: '#d8f2fc', size: 0.018, transparent: true, opacity: 0.46, depthWrite: false })
  );
  carrierGroup.add(mistPoints);

  group.add(carrierGroup);
  return { group, carrierGroup, arcMaterials, mistPoints, mistPos, mistPhases };
}

// ---------------------------------------------------------------------------
// Chapter 06: Sunlit Miami Travertine Terrace & Crystal Tumbler
// ---------------------------------------------------------------------------
function buildTerraceHandsScene(shadowTex, glassMat, waterMat, iceMat) {
  const group = new THREE.Group();
  group.position.set(9.4, 0.0, 0.0);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#c9b394',
    roughness: 0.66,
    metalness: 0.03,
  });
  const tabletop = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.62, 0.056, 48), stoneMat);
  tabletop.position.y = -0.028;
  group.add(tabletop);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.68, 28), stoneMat);
  pedestal.position.y = -0.39;
  group.add(pedestal);

  const loopRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.21, 0.0026, 10, 64),
    new THREE.MeshStandardMaterial({ color: '#c49f59', roughness: 0.28, metalness: 0.88 })
  );
  loopRing.rotation.x = Math.PI / 2;
  loopRing.position.set(0.0, 0.0014, 0.0);
  group.add(loopRing);

  const tumblerGroup = new THREE.Group();
  tumblerGroup.position.set(0.105, 0, 0.045);

  const tumblerPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.036, 0.0),
    new THREE.Vector2(0.039, 0.018),
    new THREE.Vector2(0.043, 0.098),
    new THREE.Vector2(0.040, 0.098),
    new THREE.Vector2(0.036, 0.020),
    new THREE.Vector2(0.0, 0.020),
  ];
  const tumblerMesh = new THREE.Mesh(new THREE.LatheGeometry(tumblerPts, 36), glassMat);
  tumblerMesh.renderOrder = 3;
  tumblerGroup.add(tumblerMesh);

  const drink = new THREE.Mesh(new THREE.CylinderGeometry(0.0385, 0.035, 0.064, 28), waterMat);
  drink.position.y = 0.052;
  drink.renderOrder = 1;
  tumblerGroup.add(drink);

  const iceCubes = [];
  for (const [ix, iy, iz, rx, ry] of [
    [-0.011, 0.072, 0.008, 0.25, 0.4],
    [0.012, 0.070, -0.009, -0.32, 0.8],
    [0.002, 0.062, 0.002, 0.55, -0.25],
  ]) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.018), iceMat);
    cube.position.set(ix, iy, iz);
    cube.rotation.set(rx, ry, rx * 0.5);
    cube.renderOrder = 2;
    tumblerGroup.add(cube);
    iceCubes.push({ mesh: cube, baseY: iy, phase: ix * 40 });
  }

  const tShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.14),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.52, depthWrite: false })
  );
  tShadow.rotation.x = -Math.PI / 2;
  tShadow.position.y = 0.0012;
  tumblerGroup.add(tShadow);

  const jarTerraceShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.17, 0.17),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.55, depthWrite: false })
  );
  jarTerraceShadow.rotation.x = -Math.PI / 2;
  jarTerraceShadow.position.set(-0.075, 0.0012, -0.025);
  group.add(jarTerraceShadow);

  group.add(tumblerGroup);

  const railTop = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.026, 0.035),
    new THREE.MeshStandardMaterial({ color: '#ece7dd', roughness: 0.5 })
  );
  railTop.position.set(0, 0.18, -1.55);
  group.add(railTop);

  return { group, tumblerGroup, iceCubes, loopRing };
}

// ---------------------------------------------------------------------------
// Ambient Coastal Pollen Motes
// ---------------------------------------------------------------------------
function buildSunlitMotes() {
  const count = IS_MOBILE ? 64 : 110;
  const geo = new THREE.BufferGeometry();
  const base = new Float32Array(count * 3);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const x = ((i * 73.13) % 13.5) - 2.0;
    const y = ((i * 31.71) % 7.0) - 0.1;
    const z = ((i * 19.37) % 3.0) - 1.5;
    base[i * 3] = pos[i * 3] = x;
    base[i * 3 + 1] = pos[i * 3 + 1] = y;
    base[i * 3 + 2] = pos[i * 3 + 2] = z;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return {
    points: new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: '#ffe9b8', size: 0.022, transparent: true, opacity: 0.42, depthWrite: false })
    ),
    base,
    pos,
  };
}

// ---------------------------------------------------------------------------
// Chapter Mood Palettes
// ---------------------------------------------------------------------------
const CHAPTER_MOODS = [
  {
    zenith: new THREE.Color('#132d46'), horizon: new THREE.Color('#f09d62'), ground: new THREE.Color('#132830'),
    sunCol: new THREE.Color('#ffe8b6'), sunDir: new THREE.Vector3(0.42, 0.15, -0.89),
    keyCol: new THREE.Color('#ffd39e'), keyInt: 3.1, fillCol: new THREE.Color('#7caad4'), fillInt: 1.25,
    exposure: 1.12, oceanDeep: new THREE.Color('#0c3448'), oceanShallow: new THREE.Color('#1d6c72'),
  },
  {
    zenith: new THREE.Color('#275572'), horizon: new THREE.Color('#f3be83'), ground: new THREE.Color('#223322'),
    sunCol: new THREE.Color('#fff0c8'), sunDir: new THREE.Vector3(0.48, 0.24, -0.84),
    keyCol: new THREE.Color('#ffe0b2'), keyInt: 3.35, fillCol: new THREE.Color('#95bed6'), fillInt: 1.38,
    exposure: 1.16, oceanDeep: new THREE.Color('#0e4157'), oceanShallow: new THREE.Color('#238585'),
  },
  {
    zenith: new THREE.Color('#1c333f'), horizon: new THREE.Color('#d8a774'), ground: new THREE.Color('#1b2219'),
    sunCol: new THREE.Color('#ffe6bc'), sunDir: new THREE.Vector3(0.56, 0.28, -0.78),
    keyCol: new THREE.Color('#ffebd0'), keyInt: 3.55, fillCol: new THREE.Color('#9ab8cc'), fillInt: 1.48,
    exposure: 1.18, oceanDeep: new THREE.Color('#0e3c4f'), oceanShallow: new THREE.Color('#20797b'),
  },
  {
    zenith: new THREE.Color('#224964'), horizon: new THREE.Color('#f6be79'), ground: new THREE.Color('#1f2a22'),
    sunCol: new THREE.Color('#fff3d4'), sunDir: new THREE.Vector3(0.18, 0.22, -0.96),
    keyCol: new THREE.Color('#ffe2b4'), keyInt: 3.65, fillCol: new THREE.Color('#9fc9e0'), fillInt: 1.52,
    exposure: 1.22, oceanDeep: new THREE.Color('#10485e'), oceanShallow: new THREE.Color('#259291'),
  },
  {
    zenith: new THREE.Color('#0c2033'), horizon: new THREE.Color('#427c9c'), ground: new THREE.Color('#091620'),
    sunCol: new THREE.Color('#d6f1ff'), sunDir: new THREE.Vector3(0.32, 0.36, -0.87),
    keyCol: new THREE.Color('#d7eeff'), keyInt: 3.1, fillCol: new THREE.Color('#7bc6e6'), fillInt: 1.65,
    exposure: 1.18, oceanDeep: new THREE.Color('#082334'), oceanShallow: new THREE.Color('#134f66'),
  },
  {
    zenith: new THREE.Color('#3b82b2'), horizon: new THREE.Color('#f5e8d0'), ground: new THREE.Color('#849fa8'),
    sunCol: new THREE.Color('#fff9ea'), sunDir: new THREE.Vector3(0.45, 0.44, -0.77),
    keyCol: new THREE.Color('#fff4e2'), keyInt: 3.45, fillCol: new THREE.Color('#b6dcf0'), fillInt: 1.65,
    exposure: 1.20, oceanDeep: new THREE.Color('#146a87'), oceanShallow: new THREE.Color('#39b7b0'),
  },
];

// ---------------------------------------------------------------------------
// Bulletproof Renderer Init (Tries WebGPU -> Automatically Recovers to WebGL2)
// ---------------------------------------------------------------------------
async function createResilientRenderer(canvas) {
  const initWithTimeout = (r, ms = 3500) =>
    Promise.race([
      r.init().then(() => r),
      new Promise((_, reject) => setTimeout(() => reject(new Error('Renderer init timed out')), ms)),
    ]);

  try {
    const primary = new THREE.WebGPURenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    await initWithTimeout(primary, 3500);
    return primary;
  } catch (err) {
    console.warn('Primary WebGPU init failed, retrying with WebGL2 backend:', err);
    const fallback = new THREE.WebGPURenderer({
      canvas,
      antialias: !IS_MOBILE,
      forceWebGL: true,
    });
    await initWithTimeout(fallback, 4000);
    return fallback;
  }
}

// ---------------------------------------------------------------------------
// Main Story Engine Export
// ---------------------------------------------------------------------------
export async function initCoconutStoryEngine({ canvas, onReady, onBackendDetected, onAssetsLoaded }) {
  const renderer = await createResilientRenderer(canvas);

  const isWebGPU = Boolean(renderer.backend?.isWebGPUBackend);
  const useHeavyDesktopEffects = isWebGPU && !IS_MOBILE;

  // Cap DPR to 1.5 on iPhone/mobile (A16 Retina stays razor-sharp at 2.25x less fillrate than DPR 3)
  const targetDpr = IS_MOBILE ? Math.min(window.devicePixelRatio || 1, 1.5) : isWebGPU ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  renderer.setPixelRatio(targetDpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = useHeavyDesktopEffects;

  if (onBackendDetected) {
    onBackendDetected(isWebGPU ? 'WebGPU' : 'WebGL2 Fallback', isWebGPU);
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.03, 180);
  camera.position.set(0.46, 5.62, 1.18);

  scene.environment = buildCoastalStudioEnv(renderer);

  // Lights
  scene.add(new THREE.HemisphereLight('#cde4f5', '#614a34', 0.95));

  const keyLight = new THREE.DirectionalLight('#ffe0b2', 3.2);
  keyLight.position.set(3.2, 5.5, 2.8);
  if (useHeavyDesktopEffects) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 18;
    const sc = 2.4;
    keyLight.shadow.camera.left = -sc;
    keyLight.shadow.camera.right = sc;
    keyLight.shadow.camera.top = sc;
    keyLight.shadow.camera.bottom = -sc;
    keyLight.shadow.bias = -0.0005;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#ffd79c', 2.2);
  rimLight.position.set(-1.5, 2.8, -3.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#92bed9', 1.35);
  fillLight.position.set(-3.2, 2.2, 2.4);
  scene.add(fillLight);

  // -------------------------------------------------------------------------
  // PHASE 1: Instant Scene Construction (ZERO Network Wait!)
  // -------------------------------------------------------------------------
  const skyDome = buildTslSkyDome();
  scene.add(skyDome.mesh);

  const ocean = buildTslOcean();
  scene.add(ocean.mesh);

  const shadowTex = makeContactShadowTex();

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#dce2e6',
    roughness: 0.22,
    metalness: 0.94,
    envMapIntensity: 1.35,
  });

  // Mobile & WebGL2 use ultra-fast single-pass clearcoat physical glass (no expensive multi-pass transmission FBO!)
  const jarGlassMat = useHeavyDesktopEffects
    ? new THREE.MeshPhysicalMaterial({
        color: '#f8fbfa',
        transmission: 0.92,
        ior: 1.52,
        thickness: 0.018,
        roughness: 0.05,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transparent: true,
      })
    : new THREE.MeshPhysicalMaterial({
        color: '#edf5f3',
        opacity: 0.34,
        transparent: true,
        depthWrite: false,
        roughness: 0.05,
        metalness: 0.08,
        ior: 1.52,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.1,
      });

  const tumblerGlassMat = useHeavyDesktopEffects
    ? new THREE.MeshPhysicalMaterial({
        color: '#f8fcfb',
        transmission: 0.93,
        ior: 1.52,
        thickness: 0.022,
        roughness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transparent: true,
      })
    : new THREE.MeshPhysicalMaterial({
        color: '#eef7f5',
        opacity: 0.32,
        transparent: true,
        depthWrite: false,
        roughness: 0.04,
        metalness: 0.08,
        ior: 1.52,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.2,
      });

  const cocoWaterMat = new THREE.MeshPhysicalMaterial({
    color: '#e5f2ea',
    opacity: 0.84,
    transparent: true,
    roughness: 0.08,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.45,
  });

  const iceMat = new THREE.MeshPhysicalMaterial({
    color: '#f0f9ff',
    opacity: 0.68,
    transparent: true,
    roughness: 0.10,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.8,
  });

  const lidMetalMat = new THREE.MeshStandardMaterial({
    color: '#d3d9de',
    roughness: 0.26,
    metalness: 0.92,
    envMapIntensity: 1.3,
  });

  const dewMat = new THREE.MeshStandardMaterial({
    color: '#f5fbff',
    roughness: 0.08,
    metalness: 0.1,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });

  const palmCanopy = buildLivingPalmCanopy();
  scene.add(palmCanopy.group);

  const workbenchGroup = new THREE.Group();
  const workbenchTable = buildTeakWorkbench();
  workbenchGroup.add(workbenchTable.group);
  scene.add(workbenchGroup);

  const coldChain = buildMiamiColdChainScene();
  scene.add(coldChain.group);

  const terrace = buildTerraceHandsScene(shadowTex, tumblerGlassMat, cocoWaterMat, iceMat);
  scene.add(terrace.group);

  const motes = buildSunlitMotes();
  scene.add(motes.points);

  // Instant procedural hero coconut visible on Frame 1 -> swapped seamlessly when studio_hero_m1.glb resolves!
  let coconutRig = createProceduralGreenCoconut();
  let calyxRig = new THREE.Group();
  let furadorRig = new THREE.Group();
  let pitcherRig = new THREE.Group();
  let jarRig = new THREE.Group();
  let lidRig = new THREE.Group();
  let corkRig = new THREE.Group();
  let jarLiquid = null;
  let jarDew = null;
  let pitcherLiquid = null;
  let boreCavity = null;
  let boreRim = null;

  scene.add(coconutRig);
  scene.add(calyxRig);
  workbenchGroup.add(furadorRig, pitcherRig, jarRig, lidRig, corkRig);

  const makeShadowDisc = (size = 0.18) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.6, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.0012;
    workbenchGroup.add(m);
    return m;
  };
  const cocoShadow = makeShadowDisc(0.20);
  const pitcherShadow = makeShadowDisc(0.18);
  const jarShadow = makeShadowDisc(0.18);

  // TSL Pour Streams & Jar Micro-Bubbles
  const streamCocoToPitcherCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.078, 0.215, 0.005),
    new THREE.Vector3(-0.026, 0.185, -0.005),
    new THREE.Vector3(0.006, 0.125, -0.014),
    new THREE.Vector3(0.015, 0.068, -0.016),
  ]);
  const streamCocoMat = createTslWaterStreamMaterial();
  const streamCocoMesh = new THREE.Mesh(
    new THREE.TubeGeometry(streamCocoToPitcherCurve, 24, 0.0068, 9, false),
    streamCocoMat.mat
  );
  streamCocoMesh.renderOrder = 5;
  workbenchGroup.add(streamCocoMesh);

  const streamPitcherToJarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.114, 0.214, 0.012),
    new THREE.Vector3(0.142, 0.192, 0.014),
    new THREE.Vector3(0.158, 0.140, 0.015),
    new THREE.Vector3(0.160, 0.055, 0.015),
  ]);
  const streamJarMat = createTslWaterStreamMaterial();
  const streamJarMesh = new THREE.Mesh(
    new THREE.TubeGeometry(streamPitcherToJarCurve, 24, 0.0074, 9, false),
    streamJarMat.mat
  );
  streamJarMesh.renderOrder = 5;
  workbenchGroup.add(streamJarMesh);

  const bubbleCount = 32;
  const bubbleGeo = new THREE.BufferGeometry();
  const bubblePos = new Float32Array(bubbleCount * 3);
  const bubbleSeeds = [];
  for (let i = 0; i < bubbleCount; i++) {
    const a = i * 2.39996;
    const r = 0.006 + (i % 7) * 0.0046;
    bubbleSeeds.push({ a, r, speed: 0.035 + (i % 5) * 0.012, offset: (i * 0.17) % 1.0 });
  }
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePos, 3));
  const bubbleMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.0068, transparent: true, opacity: 0.0, depthWrite: false });
  const jarBubbles = new THREE.Points(bubbleGeo, bubbleMat);
  jarBubbles.position.set(0.16, 0.0, 0.015);
  jarBubbles.renderOrder = 2;
  workbenchGroup.add(jarBubbles);

  // -------------------------------------------------------------------------
  // Interactive State & iOS Safari Resize/Touch Safeguards
  // -------------------------------------------------------------------------
  let targetStoryPos = 0.0;
  let currentStoryPos = 0.0;
  let paused = false;
  let needsRender = true;
  let reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
  let pointerX = 0;
  let pointerY = 0;
  let dragYaw = 0;
  let dragPitch = 0;
  let dragging = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let lastW = window.innerWidth;
  let lastH = window.innerHeight;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    }
    if (dragging) {
      const dx = (e.clientX - lastPtrX) / window.innerWidth;
      const dy = (e.clientY - lastPtrY) / window.innerHeight;
      // On touch devices only orbit horizontally on Chapter 06 so vertical scrolling stays 100% native
      if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx) * 1.15) return;
      dragYaw += dx * 3.2;
      if (e.pointerType !== 'touch') {
        dragPitch = clampRange(dragPitch + dy * 1.4, -0.35, 0.45);
      }
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      needsRender = true;
    }
  }, { passive: true });

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' && currentStoryPos < 4.35) return;
    dragging = true;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
  });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointercancel', () => { dragging = false; });

  // Guard against iOS Safari URL-bar height micro-resizes during scroll (prevents swapchain thrashing)
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (IS_MOBILE && w === lastW && Math.abs(h - lastH) < 120) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      camera.aspect = lastW / lastH;
      camera.updateProjectionMatrix();
      renderer.setSize(lastW, lastH, false);
      needsRender = true;
    }, 80);
  });

  // -------------------------------------------------------------------------
  // Exact Signature Camera Stops (Desktop & Mobile Portrait Tuned!)
  // -------------------------------------------------------------------------
  function getExactChapterCamera(idx, isWide) {
    const shiftX = isWide ? -0.14 : 0.0;
    // On tall mobile portrait screens (e.g. iPhone 14 Pro Max 430x932), shift look target slightly DOWN
    // so the 3D hero frames cleanly in the open upper 52% above the bottom glass chapter card!
    const mobileLiftY = isWide ? 0.0 : -0.055;

    switch (idx) {
      case 0:
        return {
          pos: new THREE.Vector3(isWide ? 0.46 : 0.36, isWide ? 5.62 : 5.56, isWide ? 1.18 : 1.38),
          target: new THREE.Vector3(0.06 + shiftX * 1.7, isWide ? 6.00 : 5.84, 0.05),
          fov: isWide ? 43 : 50,
        };
      case 1:
        return {
          pos: new THREE.Vector3(isWide ? -0.08 : -0.12, 0.34, isWide ? 0.72 : 0.86),
          target: new THREE.Vector3(-0.14 + shiftX * 1.15, 0.085 + mobileLiftY, 0.0),
          fov: isWide ? 39 : 46,
        };
      case 2:
        return {
          pos: new THREE.Vector3(isWide ? -0.01 : -0.08, 0.305, isWide ? 0.59 : 0.72),
          target: new THREE.Vector3(-0.14 + shiftX * 0.90, 0.145 + mobileLiftY, 0.02),
          fov: isWide ? 37 : 44,
        };
      case 3:
        return {
          pos: new THREE.Vector3(isWide ? 0.05 : 0.08, isWide ? 0.285 : 0.30, isWide ? 0.74 : 0.96),
          target: new THREE.Vector3((isWide ? 0.05 : 0.085) + shiftX * 1.15, isWide ? 0.135 : 0.045, 0.01),
          fov: isWide ? 39 : 46,
        };
      case 4:
        return {
          pos: new THREE.Vector3(4.6 + 0.12, isWide ? 0.56 : 0.64, isWide ? 1.14 : 1.42),
          target: new THREE.Vector3(4.6 + shiftX * 1.55, isWide ? 0.11 : 0.01, 0.04),
          fov: isWide ? 40 : 48,
        };
      default: {
        const orbit = dragYaw;
        const radius = isWide ? 0.64 : 0.92;
        return {
          pos: new THREE.Vector3(
            9.4 + Math.sin(orbit) * radius,
            (isWide ? 0.24 : 0.28) + dragPitch * 0.24,
            Math.cos(orbit) * radius
          ),
          target: new THREE.Vector3(9.4 + shiftX * 0.85, isWide ? 0.092 : -0.015, 0.01),
          fov: isWide ? 37 : 45,
        };
      }
    }
  }

  const curZenith = new THREE.Color();
  const curHorizon = new THREE.Color();
  const curGround = new THREE.Color();
  const curSunCol = new THREE.Color();
  const curSunDir = new THREE.Vector3();
  const curKeyCol = new THREE.Color();
  const curFillCol = new THREE.Color();
  const curOceanDeep = new THREE.Color();
  const curOceanShallow = new THREE.Color();
  const camPos = new THREE.Vector3();
  const camTarget = new THREE.Vector3();

  let elapsed = 0;
  let lastNow = performance.now();

  function updateScene(dt) {
    const movingStory = Math.abs(targetStoryPos - currentStoryPos) > 0.0008;
    if (paused && !movingStory && !needsRender) return;
    needsRender = false;

    if (!paused && !reducedMotion) elapsed += dt;

    const damp = reducedMotion ? 1.0 : 1 - Math.exp(-dt * 12.0);
    currentStoryPos = lerp(currentStoryPos, targetStoryPos, damp);
    if (Math.abs(targetStoryPos - currentStoryPos) < 0.0008) currentStoryPos = targetStoryPos;

    if (currentStoryPos < 4.4) {
      dragYaw = lerp(dragYaw, 0, Math.min(1, dt * 4.0));
      dragPitch = lerp(dragPitch, 0, Math.min(1, dt * 4.0));
    }

    const s = clampRange(currentStoryPos, 0, 5);
    const chIdx = Math.min(4, Math.floor(s));
    const frac = s - chIdx;
    const isWide = window.innerWidth >= 900;

    // 1. Zone Visibility Culling
    palmCanopy.group.visible = s < 2.35;
    workbenchGroup.visible = s > 0.35 && s < 3.75;
    coconutRig.visible = s < 3.75;
    calyxRig.visible = s < 3.75;
    coldChain.group.visible = s > 3.25 && s < 4.75;
    terrace.group.visible = s > 4.25;

    // 2. Atmosphere & Lighting
    const mA = CHAPTER_MOODS[chIdx];
    const mB = CHAPTER_MOODS[chIdx + 1];
    const blendM = easeInOutCubic(frac);

    curZenith.copy(mA.zenith).lerp(mB.zenith, blendM);
    curHorizon.copy(mA.horizon).lerp(mB.horizon, blendM);
    curGround.copy(mA.ground).lerp(mB.ground, blendM);
    curSunCol.copy(mA.sunCol).lerp(mB.sunCol, blendM);
    curSunDir.copy(mA.sunDir).lerp(mB.sunDir, blendM).normalize();
    curKeyCol.copy(mA.keyCol).lerp(mB.keyCol, blendM);
    curFillCol.copy(mA.fillCol).lerp(mB.fillCol, blendM);
    curOceanDeep.copy(mA.oceanDeep).lerp(mB.oceanDeep, blendM);
    curOceanShallow.copy(mA.oceanShallow).lerp(mB.oceanShallow, blendM);

    skyDome.uniforms.uZenith.value.copy(curZenith);
    skyDome.uniforms.uHorizon.value.copy(curHorizon);
    skyDome.uniforms.uGround.value.copy(curGround);
    skyDome.uniforms.uSunCol.value.copy(curSunCol);
    skyDome.uniforms.uSunDir.value.copy(curSunDir);

    ocean.uniforms.uDeepCol.value.copy(curOceanDeep);
    ocean.uniforms.uShallowCol.value.copy(curOceanShallow);
    ocean.uniforms.uSunCol.value.copy(curSunCol);
    ocean.uniforms.uSunDir.value.copy(curSunDir);
    ocean.uniforms.uWaveSpeed.value = paused || reducedMotion ? 0.0 : 0.9;

    keyLight.color.copy(curKeyCol);
    keyLight.intensity = lerp(mA.keyInt, mB.keyInt, blendM);
    fillLight.color.copy(curFillCol);
    fillLight.intensity = lerp(mA.fillInt, mB.fillInt, blendM);
    renderer.toneMappingExposure = lerp(mA.exposure, mB.exposure, blendM);

    const zoneCenterX = s < 3.4 ? 0 : s < 4.4 ? lerp(0, 4.6, sstep(3.4, 4.4, s)) : lerp(4.6, 9.4, sstep(4.4, 5.0, s));
    keyLight.position.set(zoneCenterX + 3.2, 5.5, 2.8);
    keyLight.target.position.set(zoneCenterX, 0, 0);
    keyLight.target.updateMatrixWorld();

    // 3. Camera Interpolation
    const camA = getExactChapterCamera(chIdx, isWide);
    const camB = getExactChapterCamera(chIdx + 1, isWide);
    const camBlend = easeInOutCubic(frac);

    camPos.copy(camA.pos).lerp(camB.pos, camBlend);
    camTarget.copy(camA.target).lerp(camB.target, camBlend);

    if (!reducedMotion && !paused && !IS_MOBILE) {
      camPos.x += pointerX * 0.025;
      camPos.y += -pointerY * 0.015;
    }

    camera.position.copy(camPos);
    camera.fov = lerp(camA.fov, camB.fov, camBlend);
    camera.updateProjectionMatrix();
    camera.lookAt(camTarget);
    skyDome.mesh.position.copy(camera.position);

    // 4. Living Palm Canopy Sway
    if (palmCanopy.group.visible) {
      for (const f of palmCanopy.fronds) {
        const sway = Math.sin(elapsed * 1.15 + f.phase) * 0.042;
        const flutter = Math.cos(elapsed * 2.1 + f.phase * 1.7) * 0.016;
        f.pivot.rotation.x = f.basePitch + sway;
        f.pivot.rotation.z = f.baseRoll + flutter;
      }
    }

    // 5. Hero Coconut Choreography
    const dropP = sstep(0.18, 0.80, s);
    const landBounceP = sstep(0.76, 0.98, s);
    const borePhase = clamp01((s - 1.25) / 0.85);
    const pourCocoPhase = clamp01((s - 2.30) / 0.55);
    const pourJarPhase = clamp01((s - 2.68) / 0.72);

    let cocoX = -0.15;
    let cocoY = 0.0;
    let cocoZ = 0.015;
    let cocoRx = 0.0;
    let cocoRy = 0.14;
    let cocoRz = 0.0;

    if (s < 0.82) {
      const grav = dropP * dropP;
      cocoX = lerp(palmCanopy.heroHangAnchor.x, -0.15, dropP);
      cocoY = lerp(palmCanopy.heroHangAnchor.y, 0.0, grav);
      cocoZ = lerp(palmCanopy.heroHangAnchor.z, 0.015, dropP);
      const hangRock = (1 - dropP) * Math.sin(elapsed * 1.7) * 0.055;
      cocoRz = hangRock + dropP * 0.35 * (1 - dropP);
      cocoRy = 0.14 + dropP * 0.7;
    } else if (s < 1.25) {
      const b = Math.abs(Math.sin(landBounceP * Math.PI * 2.0)) * Math.exp(-landBounceP * 4.5) * 0.028;
      cocoY = b;
      cocoRy = 0.25 + Math.sin(elapsed * 0.45) * 0.08;
      cocoRz = Math.sin(landBounceP * Math.PI * 3.0) * Math.exp(-landBounceP * 4.5) * 0.07;
    } else if (s < 2.28) {
      const pryKick = Math.sin(sstep(0.08, 0.34, borePhase) * Math.PI) * 0.05;
      const twistKick = Math.sin(sstep(0.45, 0.78, borePhase) * Math.PI * 2.0) * 0.03;
      cocoRz = pryKick;
      cocoRy = 0.38 + twistKick;
    } else {
      const liftUp = sstep(0.0, 0.26, pourCocoPhase);
      const liftDown = 1.0 - sstep(0.76, 1.0, pourCocoPhase);
      const liftEnv = liftUp * liftDown;
      cocoX = lerp(-0.15, -0.095, liftEnv);
      cocoY = lerp(0.0, 0.235, liftEnv);
      cocoZ = lerp(0.015, 0.005, liftEnv);
      cocoRz = lerp(0.0, -2.08, sstep(0.16, 0.42, pourCocoPhase) * liftDown);
      cocoRy = 0.38;
    }

    coconutRig.position.set(cocoX, cocoY, cocoZ);
    coconutRig.rotation.set(cocoRx, cocoRy, cocoRz);

    if (boreCavity) boreCavity.visible = borePhase > 0.35;
    if (boreRim) boreRim.visible = borePhase > 0.20;

    cocoShadow.position.set(cocoX, 0.0012, cocoZ);
    cocoShadow.material.opacity = clamp01(1.0 - cocoY * 2.8) * (s > 0.72 ? 0.62 : 0.0);

    // 6. Calyx Flower Cap
    const pryPop = sstep(0.16, 0.38, borePhase);
    if (pryPop <= 0.001) {
      calyxRig.position.set(cocoX, cocoY + 0.132, cocoZ);
      calyxRig.rotation.set(cocoRx, cocoRy, cocoRz);
    } else {
      const arcY = Math.sin(pryPop * Math.PI) * 0.085;
      calyxRig.position.set(
        lerp(-0.15, -0.265, pryPop),
        lerp(0.132, 0.011, pryPop) + arcY,
        lerp(0.015, 0.095, pryPop)
      );
      calyxRig.rotation.set(pryPop * 3.1, 0.4 + pryPop * 1.4, pryPop * 0.6);
    }

    // 7. Furador & Conical Cork
    if (s < 1.20) {
      furadorRig.position.set(-0.02, 0.008, 0.135);
      furadorRig.rotation.set(Math.PI / 2, -0.45, 0.15);
      corkRig.visible = false;
    } else if (s < 2.25) {
      const pApproach = sstep(0.0, 0.18, borePhase);
      const pPlunge = sstep(0.36, 0.56, borePhase);
      const pTwist = sstep(0.56, 0.76, borePhase);
      const pExtract = sstep(0.74, 0.90, borePhase);
      const pRest = sstep(0.94, 1.0, borePhase);

      const hoverY = lerp(0.195, 0.092, pPlunge) + pExtract * 0.095;
      furadorRig.position.set(
        lerp(-0.02, -0.15, pApproach),
        lerp(0.008, hoverY, pApproach),
        lerp(0.135, 0.015, pApproach)
      );
      furadorRig.rotation.set(
        lerp(Math.PI / 2, 0.0, pApproach),
        lerp(-0.45, pTwist * Math.PI * 2.0, pApproach),
        lerp(0.15, Math.sin(sstep(0.12, 0.30, borePhase) * Math.PI) * 0.22, pApproach)
      );

      corkRig.visible = pExtract > 0.04;
      if (pRest < 0.05) {
        corkRig.position.set(-0.15, hoverY - 0.012, 0.015);
        corkRig.rotation.set(0, pTwist * Math.PI * 2.0, 0);
      } else {
        corkRig.position.set(
          lerp(-0.15, -0.055, pRest),
          lerp(hoverY - 0.012, 0.010, pRest),
          lerp(0.015, 0.088, pRest)
        );
        corkRig.rotation.set(pRest * Math.PI * 0.5, 0.5, 0.2);
      }
    } else {
      furadorRig.position.set(-0.27, 0.008, -0.04);
      furadorRig.rotation.set(Math.PI / 2, 0.35, -0.1);
      corkRig.visible = true;
      corkRig.position.set(-0.055, 0.010, 0.088);
      corkRig.rotation.set(Math.PI * 0.5, 0.5, 0.2);
    }

    // 8. Pitcher & Ball® Jar Pour
    const pLift = sstep(0.0, 0.22, pourJarPhase) * (1.0 - sstep(0.80, 1.0, pourJarPhase));
    const pTilt = sstep(0.16, 0.36, pourJarPhase) * (1.0 - sstep(0.76, 0.96, pourJarPhase));
    pitcherRig.position.set(
      lerp(0.015, 0.070, pLift),
      lerp(0.0, 0.162, pLift),
      lerp(-0.025, 0.012, pLift)
    );
    pitcherRig.rotation.set(0, -0.12, -pTilt * 0.88);
    pitcherShadow.position.set(pitcherRig.position.x, 0.0012, pitcherRig.position.z);
    pitcherShadow.material.opacity = clamp01(1.0 - pitcherRig.position.y * 3.0) * 0.55;

    if (pitcherLiquid) {
      const pLevel = clampRange(
        0.16 + sstep(0.18, 0.76, pourCocoPhase) * 0.78 - sstep(0.22, 0.82, pourJarPhase) * 0.58,
        0.10,
        0.92
      );
      pitcherLiquid.scale.set(0.92, pLevel, 0.92);
    }

    jarRig.position.set(0.16, 0.0, 0.015);
    jarRig.rotation.set(0, -0.12, 0);
    jarShadow.position.set(0.16, 0.0012, 0.015);

    const jarFill = sstep(0.18, 0.85, pourJarPhase);
    if (jarLiquid) {
      jarLiquid.visible = jarFill > 0.01;
      jarLiquid.scale.set(1.0, Math.max(0.05, jarFill * 0.96), 1.0);
    }
    if (jarDew) jarDew.visible = jarFill > 0.18;

    const lidSealP = sstep(0.82, 1.0, pourJarPhase);
    if (lidSealP < 0.02) {
      lidRig.position.set(0.275, 0.0, 0.088);
      lidRig.rotation.set(0, 0.3, 0);
    } else {
      const descend = sstep(0.0, 0.55, lidSealP);
      const threadTurn = sstep(0.55, 1.0, lidSealP);
      lidRig.position.set(
        lerp(0.275, 0.16, descend),
        lerp(0.0, 0.185, descend) - threadTurn * 0.029,
        lerp(0.088, 0.015, descend)
      );
      lidRig.rotation.set(0, -0.12 + threadTurn * Math.PI * 3.0, 0);
    }

    const cocoStreamVis = sstep(0.20, 0.34, pourCocoPhase) * (1.0 - sstep(0.72, 0.86, pourCocoPhase));
    streamCocoMat.uniforms.uOpacity.value = cocoStreamVis * 0.94;
    streamCocoMesh.visible = cocoStreamVis > 0.01;

    const jarStreamVis = sstep(0.20, 0.34, pourJarPhase) * (1.0 - sstep(0.74, 0.88, pourJarPhase));
    streamJarMat.uniforms.uOpacity.value = jarStreamVis * 0.96;
    streamJarMesh.visible = jarStreamVis > 0.01;

    const bubOp = jarFill * 0.76;
    bubbleMat.opacity = bubOp;
    jarBubbles.visible = bubOp > 0.02;
    if (jarBubbles.visible && workbenchGroup.visible) {
      const maxH = 0.018 + jarFill * 0.105;
      for (let i = 0; i < bubbleCount; i++) {
        const sd = bubbleSeeds[i];
        const fracH = (sd.offset + elapsed * sd.speed * 3.2) % 1.0;
        bubblePos[i * 3] = Math.cos(sd.a + elapsed * 0.6) * sd.r;
        bubblePos[i * 3 + 1] = 0.012 + fracH * maxH;
        bubblePos[i * 3 + 2] = Math.sin(sd.a + elapsed * 0.6) * sd.r;
      }
      bubbleGeo.attributes.position.needsUpdate = true;
    }

    // 9. Chapter 05 Cold-Chain
    const coldVis = sstep(3.35, 3.92, s) * (1.0 - sstep(4.55, 4.95, s));
    for (const u of coldChain.arcMaterials) {
      u.uReveal.value = coldVis;
      u.uSpeed.value = paused || reducedMotion ? 0.0 : 0.52;
    }
    if (coldChain.group.visible && !paused && !reducedMotion) {
      const mp = coldChain.mistPos;
      for (let i = 0; i < coldChain.mistPhases.length; i++) {
        const ph = coldChain.mistPhases[i];
        mp[i * 3 + 1] = 0.03 + ((elapsed * 0.045 + ph) % 0.24);
      }
      coldChain.mistPoints.geometry.attributes.position.needsUpdate = true;
    }

    // 10. Chapter 06 Terrace
    if (terrace.group.visible) {
      for (const ic of terrace.iceCubes) {
        ic.mesh.position.y = ic.baseY + Math.sin(elapsed * 1.45 + ic.phase) * 0.0022;
        ic.mesh.rotation.y += paused || reducedMotion ? 0 : dt * 0.14;
      }
      terrace.loopRing.rotation.z = elapsed * 0.15;
    }

    // 11. Floating Pollen Motes
    if (!paused && !reducedMotion) {
      for (let i = 0; i < motes.pos.length / 3; i++) {
        motes.pos[i * 3] = motes.base[i * 3] + Math.sin(elapsed * 0.35 + i) * 0.08;
        motes.pos[i * 3 + 1] = motes.base[i * 3 + 1] + Math.cos(elapsed * 0.42 + i * 0.7) * 0.06;
      }
      motes.points.geometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  // Start rendering IMMEDIATELY on Frame 1!
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    updateScene(dt);
  });

  // Render first frame synchronously & signal instant ready so #boot-veil lifts in < 1s!
  updateScene(0.016);
  if (onReady) onReady({ isWebGPU });

  // -------------------------------------------------------------------------
  // PHASE 2: Non-Blocking Background Hydration of High-Poly GLBs & PBR Maps
  // -------------------------------------------------------------------------
  const texLoader = new THREE.TextureLoader();
  const gltfLoader = new GLTFLoader();
  const loadTex = (url) => new Promise((resolve) => texLoader.load(url, resolve, undefined, () => resolve(null)));
  const loadGlb = (url) => new Promise((resolve) => gltfLoader.load(url, resolve, undefined, () => resolve(null)));

  // Hydrate bark + teak + embossing textures as they arrive
  loadTex(ASSETS.barkDiff).then((t) => {
    palmCanopy.applyBarkTexture(t);
    needsRender = true;
  });

  Promise.all([loadTex(ASSETS.teakDiff), loadTex(ASSETS.teakNor), loadTex(ASSETS.teakRough)]).then(([d, n, r]) => {
    workbenchTable.applyTextures(d, n, r);
    needsRender = true;
  });

  Promise.all([loadTex(ASSETS.ballNor), loadTex(ASSETS.ballBump)]).then(([nor, bump]) => {
    if (nor) {
      jarGlassMat.normalMap = nor;
      jarGlassMat.normalScale = new THREE.Vector2(0.85, 0.85);
    }
    if (bump) {
      jarGlassMat.bumpMap = bump;
      jarGlassMat.bumpScale = 0.0028;
    }
    jarGlassMat.needsUpdate = true;
    needsRender = true;
  });

  // Stream sculpted GLBs in background and mount seamlessly into live rigs
  Promise.all([loadGlb(ASSETS.heroGlb), loadGlb(ASSETS.calyxGlb), loadGlb(ASSETS.corkGlb)]).then(
    ([heroGltf, calyxGltf, corkGltf]) => {
      if (!heroGltf) return;
      const heroRoot = heroGltf.scene;
      heroRoot.traverse((obj) => {
        if (!obj.isMesh) return;
        obj.castShadow = useHeavyDesktopEffects;
        obj.receiveShadow = useHeavyDesktopEffects;
        const n = obj.name || '';
        if (n.includes('Furador') || n.includes('pitcher_body') || n.includes('pitcher_handle')) {
          obj.material = brushedSteelMat;
        } else if (n.includes('jar_glass') || n.includes('neck_thread') || n.includes('flank_ticks')) {
          obj.material = jarGlassMat;
          obj.renderOrder = 3;
        } else if (n.includes('Ball_Jar_Liquid') || n.includes('Pitcher_Liquid')) {
          obj.material = cocoWaterMat;
          obj.renderOrder = 1;
        } else if (n.includes('lid_') || n.includes('knurl_flutes')) {
          obj.material = lidMetalMat;
        } else if (n.includes('Condensation_Dew')) {
          obj.material = dewMat;
          obj.renderOrder = 4;
        } else if (n.includes('Hero_Coconut_Body') && obj.material) {
          obj.material.roughness = 0.42;
          obj.material.metalness = 0.02;
        }
      });

      const nextCoco = heroRoot.getObjectByName('Hero_Coconut_Rig');
      const nextFurador = heroRoot.getObjectByName('Furador_Rig');
      const nextPitcher = heroRoot.getObjectByName('Pitcher_Rig');
      const nextJar = heroRoot.getObjectByName('Ball_Jar_Rig');
      const nextLid = heroRoot.getObjectByName('Ball_Lid_Rig');
      const nextCalyx = calyxGltf?.scene || null;
      const nextCork = corkGltf?.scene || null;

      if (nextCoco) {
        scene.remove(coconutRig);
        nextCoco.position.copy(coconutRig.position);
        nextCoco.rotation.copy(coconutRig.rotation);
        coconutRig = nextCoco;
        boreCavity = coconutRig.getObjectByName('Hero_Coconut_Bore_BoreCavity');
        boreRim = coconutRig.getObjectByName('Hero_Coconut_Bore_WhiteMeatRim');
        scene.add(coconutRig);
        palmCanopy.upgradeSiblings(coconutRig, nextCalyx);
      }

      if (nextCalyx) {
        scene.remove(calyxRig);
        calyxRig = nextCalyx;
        scene.add(calyxRig);
      }
      if (nextFurador) {
        workbenchGroup.remove(furadorRig);
        furadorRig = nextFurador;
        workbenchGroup.add(furadorRig);
      }
      if (nextPitcher) {
        workbenchGroup.remove(pitcherRig);
        pitcherRig = nextPitcher;
        pitcherLiquid = pitcherRig.getObjectByName('Pitcher_Liquid');
        workbenchGroup.add(pitcherRig);
      }
      if (nextJar && nextLid) {
        workbenchGroup.remove(jarRig, lidRig);
        jarRig = nextJar;
        lidRig = nextLid;
        jarLiquid = jarRig.getObjectByName('Ball_Jar_Liquid');
        jarDew = jarRig.getObjectByName('Jar_Condensation_Dew');
        workbenchGroup.add(jarRig, lidRig);

        // Mount twin sealed 32 oz jars in Chapter 05 cold-chain carrier
        const coldJarA = jarRig.clone(true);
        const coldLidA = lidRig.clone(true);
        coldLidA.position.set(0, 0.156, 0);
        coldJarA.add(coldLidA);
        coldJarA.position.set(-0.062, 0.038, 0.0);
        coldChain.carrierGroup.add(coldJarA);

        const coldJarB = jarRig.clone(true);
        const coldLidB = lidRig.clone(true);
        coldLidB.position.set(0, 0.156, 0);
        coldJarB.add(coldLidB);
        coldJarB.position.set(0.062, 0.038, 0.0);
        coldChain.carrierGroup.add(coldJarB);

        // Mount chilled jar + open lid on Chapter 06 travertine terrace
        const terraceJar = jarRig.clone(true);
        terraceJar.position.set(-0.075, 0.0, -0.025);
        terraceJar.rotation.y = 0.24;
        terrace.group.add(terraceJar);

        const terraceLid = lidRig.clone(true);
        terraceLid.position.set(-0.015, 0.0, 0.135);
        terraceLid.rotation.set(0, 0.4, 0);
        terrace.group.add(terraceLid);
      }
      if (nextCork) {
        workbenchGroup.remove(corkRig);
        corkRig = nextCork;
        workbenchGroup.add(corkRig);
      }

      needsRender = true;
      if (onAssetsLoaded) onAssetsLoaded();
    }
  );

  return {
    setStoryProgress(p) {
      targetStoryPos = clampRange(p, 0, 5);
      needsRender = true;
    },
    setPaused(flag) {
      paused = Boolean(flag);
      needsRender = true;
    },
    setReducedMotion(flag) {
      reducedMotion = Boolean(flag);
      needsRender = true;
    },
    getState() {
      return { currentStoryPos, targetStoryPos, paused, isWebGPU, isMobile: IS_MOBILE };
    },
  };
}
