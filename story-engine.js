/**
 * Source Coco — From Palm to Hands
 * Complete 360° Photorealistic WebGPU Story Engine (Three.js WebGPU + TSL Node Shaders)
 *
 * Architecture:
 *   - 100% scroll-scrubbed normalized timeline p ∈ [0.000, 1.000] driven directly by
 *     GSAP ScrollTrigger (zero autonomous chapter loops, zero jumps, smooth micro-stepping).
 *   - Mathematical Safe-Rect Optical Framing (camera.setViewOffset + adaptive safe-radius
 *     distance scaling) so the active 3D hero is ALWAYS 100% visible in the unobstructed
 *     window around the compact floating Story Folio on desktop AND iPhone 14 Pro Max.
 *   - Complete 360° coastal cove, shoaling surf ocean, overhanging palm canopy, palapa
 *     workbench, 3D Biscayne Bay courier map, and sunlit travertine terrace.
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
import {
  clamp01,
  clampRange,
  lerp,
  remap,
  sstep,
  ergonomicEase,
  humanWristArc,
  dampedCosSettle,
  woodSettleTap,
  ballisticWithBounces,
  solveBallisticPour,
  DynamicBallisticStream,
} from './kinematics.js';

const ASSETS = {
  heroGlb: './preview-3d/assets/studio_hero_m1.glb',
  calyxGlb: './studio/viewer/coco_flower_cap.glb',
  corkGlb: './studio/viewer/coconut_conical_cork.glb',
  cupGlb: './studio/viewer/tasting_cup.glb',
  ballNor: './preview-3d/assets/ball_emboss_nor.png',
  ballBump: './preview-3d/assets/ball_emboss_bump.png',
  teakDiff: './preview-3d/assets/teak_diff.webp',
  teakNor: './preview-3d/assets/teak_nor.webp',
  teakRough: './preview-3d/assets/teak_rough.webp',
  barkDiff: './assets/bark_diff.jpg',
  basketDiff: './assets/basket_diff.jpg',
  bowlDiff: './assets/bowl_diff.jpg',
  lanternDiff: './assets/lantern_diff.jpg',
  coastalBokeh: './preview-3d/assets/miami_coastal_bokeh.jpg',
};

const IS_MOBILE =
  /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') ||
  (navigator.maxTouchPoints > 1 && window.innerWidth < 1024);

// Exact measured vertex anchors inside studio_hero_m1.glb (Y-up meters)
const COCO_BORE_LOCAL = new THREE.Vector3(0.0, 0.1359, 0.0);
const COCO_BORE_DIR_LOCAL = new THREE.Vector3(0.0, 1.0, 0.0);
const PITCHER_SPOUT_LOCAL = new THREE.Vector3(0.0597, 0.1452, 0.0);
const PITCHER_SPOUT_DIR_LOCAL = new THREE.Vector3(0.94, -0.34, 0.0).normalize();

// Canonical workbench resting coordinates
const COCO_HOME = new THREE.Vector3(-0.175, 0.0, 0.012);
const PITCHER_HOME = new THREE.Vector3(0.015, 0.0, -0.025);
const JAR_HOME = new THREE.Vector3(0.185, 0.0, 0.015);
const CUP_HOME = new THREE.Vector3(-0.088, 0.0, 0.105);
const LID_PLANK_HOME = new THREE.Vector3(0.285, 0.0, 0.085);
const FURADOR_REST = new THREE.Vector3(-0.045, 0.008, 0.145);
const CALYX_LAND = new THREE.Vector3(-0.285, 0.011, 0.095);
const CORK_LAND = new THREE.Vector3(-0.145, 0.010, 0.115);

// ---------------------------------------------------------------------------
// Photorealistic Coastal + Studio PMREM Environment IBL
// ---------------------------------------------------------------------------
function buildPhotorealCoastalEnv(renderer, bokehTex = null) {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();

    if (bokehTex) {
      bokehTex.colorSpace = THREE.SRGBColorSpace;
      const bgSphere = new THREE.Mesh(
        new THREE.SphereGeometry(16, 32, 16),
        new THREE.MeshBasicMaterial({ map: bokehTex, color: '#e6d8c5', side: THREE.BackSide })
      );
      envScene.add(bgSphere);
    } else {
      const shell = new THREE.Mesh(
        new THREE.SphereGeometry(16, 28, 14),
        new THREE.MeshBasicMaterial({ color: '#2b3236', side: THREE.BackSide })
      );
      envScene.add(shell);
    }

    const addPanel = (w, h, col, pos, rx = 0, ry = 0) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })
      );
      m.position.set(pos[0], pos[1], pos[2]);
      m.rotation.set(rx, ry, 0);
      envScene.add(m);
    };

    addPanel(14, 9, new THREE.Color(3.8, 3.4, 2.9), [0, 7.2, 0.5], Math.PI / 2, 0);
    addPanel(3.2, 8.5, new THREE.Color(6.2, 4.7, 3.2), [6.4, 2.6, 1.8], 0, -Math.PI * 0.42);
    addPanel(4.2, 7.2, new THREE.Color(1.9, 3.3, 4.1), [-6.6, 2.6, 2.0], 0, Math.PI * 0.40);
    addPanel(11.0, 3.8, new THREE.Color(4.8, 3.5, 2.3), [0, 1.6, -8.2], 0, 0);
    addPanel(2.4, 8.2, new THREE.Color(0.05, 0.06, 0.06), [-3.9, 1.8, 5.6], 0, Math.PI * 0.18);
    addPanel(2.4, 8.2, new THREE.Color(0.06, 0.06, 0.07), [3.9, 1.8, 5.6], 0, -Math.PI * 0.18);
    addPanel(18, 18, new THREE.Color(0.72, 0.54, 0.36), [0, -4.5, 0], -Math.PI / 2, 0);

    const rt = pmrem.fromScene(envScene, 0.032);
    pmrem.dispose();
    return rt.texture;
  } catch (err) {
    console.warn('PMREM env skipped:', err);
    return null;
  }
}

function makeContactShadowTex() {
  const s = 128;
  const cv = document.createElement('canvas');
  cv.width = s;
  cv.height = s;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(s / 2, s / 2, s * 0.05, s / 2, s / 2, s * 0.48);
  g.addColorStop(0.0, 'rgba(10, 8, 5, 0.62)');
  g.addColorStop(0.42, 'rgba(10, 8, 5, 0.28)');
  g.addColorStop(0.78, 'rgba(10, 8, 5, 0.06)');
  g.addColorStop(1.0, 'rgba(10, 8, 5, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(cv);
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// TSL Procedural Rayleigh/Mie Sky Dome (Full 360°)
// ---------------------------------------------------------------------------
function buildTslSkyDome() {
  const uZenith = uniform(new THREE.Color('#132d46'));
  const uHorizon = uniform(new THREE.Color('#f09d62'));
  const uGround = uniform(new THREE.Color('#122a34'));
  const uSunCol = uniform(new THREE.Color('#ffe8b6'));
  const uSunDir = uniform(new THREE.Vector3(0.42, 0.15, -0.89).normalize());

  const dir = normalize(positionLocal);
  const elev = clamp(dir.y, -1.0, 1.0);
  const skyGrad = pow(clamp(elev, 0.0, 1.0), 0.48);
  const upperCol = mix(uHorizon, uZenith, skyGrad);
  const belowMask = smoothstep(float(-0.14), float(0.02), elev);
  const baseSky = mix(uGround, upperCol, belowMask);

  const horizonGlow = pow(float(1.0).sub(clamp(abs(elev), 0.0, 1.0)), 5.5).mul(0.32);
  const sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
  const sunHalo = pow(sunAmt, 12.0).mul(0.46);
  const sunCore = pow(sunAmt, 260.0).mul(2.1);

  const cloudWisp = sin(dir.x.mul(7.0).add(dir.z.mul(4.5)).add(time.mul(0.015)))
    .mul(cos(dir.z.mul(6.0).sub(dir.x.mul(3.0))))
    .mul(0.5)
    .add(0.5);
  const cloudMask = smoothstep(float(0.06), float(0.42), elev)
    .mul(smoothstep(float(0.82), float(0.28), elev))
    .mul(smoothstep(float(0.52), float(0.88), cloudWisp))
    .mul(0.22);

  const finalCol = baseSky
    .add(uSunCol.mul(horizonGlow))
    .add(uSunCol.mul(sunHalo))
    .add(uSunCol.mul(sunCore))
    .add(uSunCol.mul(cloudMask));

  const mat = new THREE.MeshBasicNodeMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });
  mat.colorNode = finalCol;

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(145, 36, 24), mat);
  mesh.renderOrder = -10;
  return {
    mesh,
    uniforms: { uZenith, uHorizon, uGround, uSunCol, uSunDir },
  };
}

// ---------------------------------------------------------------------------
// Complete 360° TSL Coastal Atlantic Ocean with Shoaling Swells & Surf Foam
// ---------------------------------------------------------------------------
function buildTsl360Ocean() {
  const uDeepCol = uniform(new THREE.Color('#093247'));
  const uShallowCol = uniform(new THREE.Color('#1d8f8b'));
  const uSunCol = uniform(new THREE.Color('#ffe8b6'));
  const uSunDir = uniform(new THREE.Vector3(0.42, 0.15, -0.89).normalize());
  const uWaveSpeed = uniform(1.0);

  const wp = positionWorld;
  const t = time.mul(uWaveSpeed);

  const dCove = wp.x.mul(wp.x).add(wp.z.mul(wp.z)).sqrt();
  const dxT = wp.x.sub(9.4);
  const dTerrace = dxT.mul(dxT).add(wp.z.mul(wp.z)).sqrt();
  const shoreDist = dCove.min(dTerrace);

  const w1 = sin(wp.x.mul(0.48).add(wp.z.mul(0.62)).add(t.mul(1.25)));
  const w2 = cos(wp.x.mul(0.35).sub(wp.z.mul(0.84)).add(t.mul(0.95)));
  const w3 = sin(wp.x.mul(1.42).add(wp.z.mul(1.18)).sub(t.mul(1.75))).mul(0.45);
  const w4 = cos(wp.x.mul(2.85).sub(wp.z.mul(2.10)).add(t.mul(2.35))).mul(0.22);
  const ripple = w1.add(w2).add(w3).add(w4).mul(0.28);

  const viewDir = normalize(cameraPosition.sub(wp));
  const pseudoNorm = normalize(
    vec3(
      w1.mul(0.11).add(w3.mul(0.08)).add(w4.mul(0.06)),
      float(1.0),
      w2.mul(0.11).sub(w3.mul(0.06)).add(w4.mul(0.05))
    )
  );

  const shallowMask = smoothstep(float(24.0), float(4.2), shoreDist);
  const baseWater = mix(uDeepCol, uShallowCol, clamp(shallowMask.mul(0.75).add(ripple.mul(0.35).add(0.25)), 0.0, 1.0));

  const fresnel = pow(float(1.0).sub(max(dot(viewDir, pseudoNorm), 0.0)), 3.4);
  const halfVec = normalize(normalize(uSunDir).add(viewDir));
  const specSharp = pow(max(dot(pseudoNorm, halfVec), 0.0), 120.0).mul(1.85);
  const specBroad = pow(max(dot(pseudoNorm, halfVec), 0.0), 18.0).mul(0.32);

  const surfWave = sin(shoreDist.mul(1.85).sub(t.mul(1.65)).add(w1.mul(0.9))).mul(0.5).add(0.5);
  const foamCell = sin(wp.x.mul(4.2).add(w2.mul(1.8))).mul(cos(wp.z.mul(4.5).sub(w1.mul(1.6)))).mul(0.5).add(0.5);
  const nearShoreBand = smoothstep(float(8.5), float(3.4), shoreDist);
  const breakerFoam = smoothstep(float(0.58), float(0.92), surfWave.mul(0.75).add(foamCell.mul(0.38))).mul(nearShoreBand);
  const whitecapFoam = smoothstep(float(0.76), float(0.96), ripple.mul(0.5).add(0.5).mul(foamCell.mul(0.5).add(0.6))).mul(0.26);
  const totalFoam = clamp(breakerFoam.add(whitecapFoam), 0.0, 0.88);

  const distFade = smoothstep(float(45.0), float(128.0), shoreDist);
  const waterShaded = mix(baseWater, uSunCol.mul(0.72), fresnel.mul(0.58))
    .add(uSunCol.mul(specSharp.add(specBroad)));
  const withFoam = mix(waterShaded, color('#f4f7f5'), totalFoam);
  const finalCol = mix(withFoam, uSunCol.mul(0.68), distFade.mul(0.45));

  const mat = new THREE.MeshBasicNodeMaterial({ transparent: false });
  mat.colorNode = finalCol;

  const mesh = new THREE.Mesh(new THREE.CircleGeometry(135, 72), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(4.0, -1.65, 0);
  return {
    mesh,
    uniforms: { uDeepCol, uShallowCol, uSunCol, uSunDir, uWaveSpeed },
  };
}

// ---------------------------------------------------------------------------
// TSL Sunlit Translucent Palm Frond Material (Subsurface Golden Backlighting)
// ---------------------------------------------------------------------------
function createTslPalmFrondMaterial(baseHex, sssHex, uSunDir) {
  const mat = new THREE.MeshStandardNodeMaterial({
    roughness: 0.42,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const vUv = uv();
  const veins = sin(vUv.x.mul(36.0)).mul(0.045);
  const tipWarm = smoothstep(float(0.2), float(1.0), vUv.x).mul(0.14);
  const leafCol = mix(color(baseHex), color(sssHex), tipWarm).add(vec3(veins, veins.mul(1.2), float(0.0)));

  const viewDir = normalize(cameraPosition.sub(positionWorld));
  const backLight = pow(max(dot(viewDir.negate(), normalize(uSunDir)), 0.0), 2.8);
  const rimGlow = pow(float(1.0).sub(abs(dot(viewDir, normalize(normalWorld)))), 2.0).mul(0.22);

  mat.colorNode = leafCol;
  mat.emissiveNode = color(sssHex).mul(backLight.mul(0.42).add(rimGlow.mul(0.18)));
  return mat;
}

// ---------------------------------------------------------------------------
// TSL Crystal-Clear Opalescent Raw Coconut Water (Refractive & Translucent)
// ---------------------------------------------------------------------------
function createTslCrystalCoconutWaterMaterial() {
  const vUv = uv();
  const viewDir = normalize(cameraPosition.sub(positionWorld));
  const nW = normalize(normalWorld);
  const fresnel = pow(float(1.0).sub(abs(dot(viewDir, nW))), 2.2);

  const depthGrad = smoothstep(float(0.0), float(1.0), vUv.y);
  const deepCol = color('#9ccbc0');
  const topCol = color('#dcf1e8');
  const baseCol = mix(deepCol, topCol, depthGrad);

  const shimmer = sin(vUv.x.mul(14.0).add(time.mul(1.8))).mul(0.5).add(0.5).mul(0.09);
  const finalCol = mix(baseCol, color('#fffcf2'), clamp(fresnel.mul(0.68).add(shimmer), 0.0, 1.0));

  const mat = new THREE.MeshStandardNodeMaterial({
    roughness: 0.05,
    metalness: 0.04,
    transparent: true,
    depthWrite: false,
  });
  mat.colorNode = finalCol;
  mat.opacityNode = clamp(float(0.28).add(fresnel.mul(0.44)).add(depthGrad.mul(0.06)), 0.24, 0.78);
  return mat;
}

// ---------------------------------------------------------------------------
// TSL Animated Crystal Pour Stream Material
// ---------------------------------------------------------------------------
function createTslWaterStreamMaterial() {
  const uOpacity = uniform(0.0);
  const uFlowSpeed = uniform(4.8);

  const vUv = uv();
  const viewDir = normalize(cameraPosition.sub(positionWorld));
  const nW = normalize(normalWorld);
  const fresnel = pow(float(1.0).sub(abs(dot(viewDir, nW))), 1.9);

  const flowPhase = vUv.x.mul(18.0).sub(time.mul(uFlowSpeed));
  const shimmer = sin(flowPhase).mul(0.5).add(0.5);
  const fineStreaks = sin(vUv.y.mul(22.0).add(flowPhase.mul(1.8))).mul(0.5).add(0.5);

  const coreCol = color('#d4eee6');
  const rimCol = color('#fffbe8');
  const finalCol = mix(coreCol, rimCol, clamp(fresnel.mul(0.76).add(shimmer.mul(0.24)), 0.0, 1.0))
    .add(vec3(0.28, 0.30, 0.25).mul(fineStreaks.mul(0.42)));

  const mat = new THREE.MeshBasicNodeMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  mat.colorNode = finalCol;
  mat.opacityNode = uOpacity.mul(clamp(float(0.44).add(fresnel.mul(0.46)), 0.0, 0.92));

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

function createProceduralGreenCoconut() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 18, 14),
    new THREE.MeshStandardMaterial({ color: '#588c2b', roughness: 0.36, metalness: 0.02 })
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
    const w0 = lerp(0.032, 0.005, t0);
    const w1 = lerp(0.032, 0.005, t1);
    pushTri([x0 - w0, y0, z0], [x0 + w0, y0, z0], [x1 + w1, y1, z1], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, t0], [1, t0], [1, t1]);
    pushTri([x0 - w0, y0, z0], [x1 + w1, y1, z1], [x1 - w1, y1, z1], [0, 1, 0], [0, 1, 0], [0, 1, 0], [0, t0], [1, t1], [0, t1]);
  }

  for (let i = 2; i <= leafletPairs; i++) {
    const t = i / (leafletPairs + 1);
    const z = t * len;
    const y = Math.sin(t * Math.PI * 0.72) * 0.32 - Math.pow(t, 2.2) * arch;
    const env = Math.sin(Math.pow(t, 0.78) * Math.PI);
    const leafLen = (0.28 + 0.64 * env) * (len / 2.6);
    const leafW = 0.028 * (0.55 + 0.45 * env);

    for (const side of [-1, 1]) {
      const sweepZ = 0.24 * leafLen * (0.5 + 0.7 * t);
      const midX = side * leafLen * 0.54;
      const midY = y + 0.055 * env - 0.04;
      const midZ = z + sweepZ * 0.45;
      const tipX = side * leafLen;
      const tipY = y - 0.18 * leafLen - 0.03 * t;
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

// ---------------------------------------------------------------------------
// Complete 360° Miami Beachfront Cove, Sandy Berm & Surround Palms
// ---------------------------------------------------------------------------
function build360CoastalSurroundings(frondGeoB, frondMat, frondSunMat) {
  const group = new THREE.Group();

  const islandGeo = new THREE.CylinderGeometry(5.8, 11.2, 1.25, 56, 8);
  const ipos = islandGeo.attributes.position;
  for (let i = 0; i < ipos.count; i++) {
    const x = ipos.getX(i);
    const y = ipos.getY(i);
    const z = ipos.getZ(i);
    const r = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const contour = 1.0 + 0.11 * Math.sin(ang * 3.0 + 0.7) + 0.06 * Math.cos(ang * 5.0 - 0.4);
    const ripple = Math.sin(x * 1.9 + z * 1.3) * 0.025;
    ipos.setX(i, x * contour);
    ipos.setZ(i, z * contour);
    if (y > 0) ipos.setY(i, y + ripple - Math.max(0, r - 4.4) * 0.14);
  }
  islandGeo.computeVertexNormals();

  const island = new THREE.Mesh(
    islandGeo,
    new THREE.MeshStandardMaterial({ color: '#d8bf97', roughness: 0.90, metalness: 0.0 })
  );
  island.position.set(0, -1.78, 0);
  island.receiveShadow = true;
  group.add(island);

  const rockMat = new THREE.MeshStandardMaterial({ color: '#9c9282', roughness: 0.92 });
  const driftMat = new THREE.MeshStandardMaterial({ color: '#8f7d67', roughness: 0.88 });
  for (const [rx, ry, rz, sx, sy, sz, rotY] of [
    [-3.1, -1.14, -2.8, 0.58, 0.30, 0.46, 0.4],
    [3.3, -1.16, -2.5, 0.64, 0.32, 0.48, -0.6],
    [2.8, -1.14, 2.9, 0.48, 0.26, 0.42, 1.2],
    [-3.4, -1.16, 2.4, 0.58, 0.28, 0.50, -1.1],
    [0.5, -1.22, -4.4, 0.72, 0.30, 0.52, 0.8],
  ]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 1), rockMat);
    r.scale.set(sx, sy, sz);
    r.position.set(rx, ry, rz);
    r.rotation.set(0.2, rotY, -0.15);
    group.add(r);
  }

  const driftwood = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.9, 10), driftMat);
  driftwood.position.set(2.45, -1.12, -3.15);
  driftwood.rotation.set(0.08, 0.55, Math.PI / 2 - 0.08);
  group.add(driftwood);

  const palmTrunkMat = new THREE.MeshStandardMaterial({ color: '#7d6a56', roughness: 0.92 });
  const surroundPalms = [
    { x: -3.4, z: -3.5, h: 6.8, leanX: 0.55, leanZ: 0.35, sc: 1.04 },
    { x: 3.4, z: -3.4, h: 7.1, leanX: -0.60, leanZ: 0.38, sc: 1.06 },
    { x: 4.5, z: -1.2, h: 6.4, leanX: -0.45, leanZ: -0.25, sc: 0.95 },
    { x: 3.9, z: 3.1, h: 6.6, leanX: -0.50, leanZ: -0.55, sc: 0.98 },
    { x: -0.8, z: 4.3, h: 6.9, leanX: 0.22, leanZ: -0.65, sc: 1.02 },
    { x: -4.1, z: 2.9, h: 6.5, leanX: 0.58, leanZ: -0.35, sc: 0.96 },
    { x: -4.6, z: -0.8, h: 6.3, leanX: 0.42, leanZ: 0.18, sc: 0.92 },
  ];

  const surroundFronds = [];
  for (let pIdx = 0; pIdx < surroundPalms.length; pIdx++) {
    const sp = surroundPalms[pIdx];
    const pGroup = new THREE.Group();
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(sp.leanX * 0.45, sp.h * 0.52, sp.leanZ * 0.45),
      new THREE.Vector3(sp.leanX, sp.h, sp.leanZ),
    ]);
    pGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.14, 8, false), palmTrunkMat));

    const crownHub = new THREE.Group();
    crownHub.position.copy(curve.getPoint(1));
    const fCount = IS_MOBILE ? 6 : 8;
    for (let k = 0; k < fCount; k++) {
      const fPivot = new THREE.Group();
      fPivot.rotation.order = 'YXZ';
      fPivot.rotation.y = (k / fCount) * Math.PI * 2 + pIdx * 0.5;
      fPivot.rotation.x = -0.18 - (k % 2) * 0.24;
      fPivot.add(new THREE.Mesh(frondGeoB, k % 2 === 0 ? frondSunMat : frondMat));
      crownHub.add(fPivot);
      surroundFronds.push({ pivot: fPivot, basePitch: fPivot.rotation.x, phase: pIdx * 1.1 + k * 0.6 });
    }
    pGroup.add(crownHub);
    pGroup.position.set(sp.x, -1.65, sp.z);
    pGroup.scale.setScalar(sp.sc);
    group.add(pGroup);
  }

  const fernFrondGeo = createPinnateFrondGeometry(0.92, 0.34, 14);
  for (let fi = 0; fi < 8; fi++) {
    const ang = (fi / 8) * Math.PI * 2 + 0.35;
    const rad = 3.25 + (fi % 2) * 0.55;
    const cluster = new THREE.Group();
    cluster.position.set(Math.cos(ang) * rad, -1.16, Math.sin(ang) * rad);
    for (let b = 0; b < 6; b++) {
      const blade = new THREE.Mesh(fernFrondGeo, b % 2 === 0 ? frondMat : frondSunMat);
      blade.rotation.order = 'YXZ';
      blade.rotation.y = (b / 6) * Math.PI * 2 + fi * 0.5;
      blade.rotation.x = -0.22 - (b % 3) * 0.12;
      blade.scale.setScalar(0.75 + (b % 2) * 0.22);
      cluster.add(blade);
    }
    group.add(cluster);
  }

  return {
    group,
    surroundFronds,
    applyBarkTexture(barkTex) {
      if (barkTex) {
        palmTrunkMat.map = barkTex;
        palmTrunkMat.needsUpdate = true;
      }
    },
  };
}

// ---------------------------------------------------------------------------
// Hero Overhanging Miami Coconut Palm (True Farmstand Overhang directly above Table!)
// Rooted at (-1.05, -1.75, -0.82), arching cleanly to crown (-0.26, 1.62, -0.14),
// with hero coconut hanging vertically above COCO_HOME (-0.175, 1.08, 0.012)!
// ---------------------------------------------------------------------------
function buildHeroOverhangingPalm(frondGeoA, frondGeoB, frondMat, frondSunMat) {
  const group = new THREE.Group();

  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.05, -1.75, -0.82),
    new THREE.Vector3(-0.78, 0.35, -0.68),
    new THREE.Vector3(-0.36, 1.48, -0.24),
    new THREE.Vector3(-0.26, 1.62, -0.14),
  ]);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 32, 0.145, 12, false);
  const posAttr = trunkGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vy = posAttr.getY(i);
    const t = clamp01((vy + 1.75) / 3.37);
    const ring = 1.0 + Math.sin(vy * 26.0) * 0.036;
    const taper = lerp(1.32, 0.68, t) * ring;
    const center = trunkCurve.getPoint(t);
    posAttr.setX(i, center.x + (posAttr.getX(i) - center.x) * taper);
    posAttr.setZ(i, center.z + (posAttr.getZ(i) - center.z) * taper);
  }
  trunkGeo.computeVertexNormals();

  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#8f7b65',
    roughness: 0.90,
    metalness: 0.02,
  });
  group.add(new THREE.Mesh(trunkGeo, trunkMat));

  const crownCenter = new THREE.Vector3(-0.26, 1.62, -0.14);
  const crownLathePts = [
    new THREE.Vector2(0.095, -0.16),
    new THREE.Vector2(0.105, -0.04),
    new THREE.Vector2(0.122, 0.09),
    new THREE.Vector2(0.115, 0.22),
    new THREE.Vector2(0.088, 0.33),
    new THREE.Vector2(0.035, 0.39),
    new THREE.Vector2(0.0, 0.41),
  ];
  const crownCoreMat = new THREE.MeshStandardMaterial({ color: '#5a4630', roughness: 0.94 });
  const crownCore = new THREE.Mesh(new THREE.LatheGeometry(crownLathePts, 18), crownCoreMat);
  crownCore.position.copy(crownCenter);
  group.add(crownCore);

  const petioleMat = new THREE.MeshStandardMaterial({ color: '#4d6629', roughness: 0.64 });
  const stipuleMat = new THREE.MeshStandardMaterial({ color: '#4f3a25', roughness: 0.94 });
  for (let i = 0; i < 9; i++) {
    const az = (i / 9) * Math.PI * 2;
    const pCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.03, 0.07),
      new THREE.Vector3(0, 0.16, 0.11),
      new THREE.Vector3(0, 0.28, 0.17),
    ]);
    const pMesh = new THREE.Mesh(new THREE.TubeGeometry(pCurve, 8, 0.016, 7, false), i % 2 === 0 ? petioleMat : stipuleMat);
    pMesh.position.copy(crownCenter).add(new THREE.Vector3(0, (i % 3) * 0.024, 0));
    pMesh.rotation.y = az;
    group.add(pMesh);
  }

  // Woody spadix arching forward-right from crown (-0.26, 1.56, -0.06) to (-0.175, 1.24, 0.012)
  const spadixGroup = new THREE.Group();
  spadixGroup.position.set(-0.26, 1.56, -0.06);
  group.add(spadixGroup);

  const spadixMat = new THREE.MeshStandardMaterial({ color: '#70582d', roughness: 0.78 });
  const spadixCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.03, -0.03),
    new THREE.Vector3(0.05, -0.10, 0.03),
    new THREE.Vector3(0.085, -0.25, 0.072),
  ]);
  spadixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(spadixCurve, 14, 0.016, 8, false), spadixMat));

  // Hero pedicel stem connecting directly into the hero coconut crown at (-0.175, 1.08 + 0.132, 0.012)
  const heroStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.008, 0.115, 8),
    spadixMat
  );
  heroStem.position.set(0.085, -0.30, 0.072);
  spadixGroup.add(heroStem);

  // Sibling coconuts clustered naturally around the spadix
  const sibSlots = new THREE.Group();
  spadixGroup.add(sibSlots);

  const sibSpecs = [
    { pos: [-0.035, -0.42, 0.11], rot: [0.14, 0.4, 0.22], sc: 0.90 },
    { pos: [0.195, -0.39, 0.095], rot: [-0.12, -0.5, -0.24], sc: 0.92 },
    { pos: [0.095, -0.32, -0.045], rot: [0.18, 1.1, 0.08], sc: 0.86 },
  ];
  for (const sb of sibSpecs) {
    const twig = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.06, -0.16, 0.045),
      new THREE.Vector3(sb.pos[0], sb.pos[1] + 0.13, sb.pos[2]),
    ]);
    spadixGroup.add(new THREE.Mesh(new THREE.TubeGeometry(twig, 6, 0.007, 6, false), spadixMat));

    const placeholder = createProceduralGreenCoconut();
    placeholder.position.set(...sb.pos);
    placeholder.rotation.set(...sb.rot);
    placeholder.scale.setScalar(sb.sc);
    sibSlots.add(placeholder);
  }

  // Arching pinnate palm fronds radiating cleanly from crownCenter
  const fronds = [];
  const frondSpecs = [
    { az: -2.6, pitch: -0.18, roll: 0.08, geo: frondGeoA, mat: frondMat },
    { az: -1.9, pitch: -0.08, roll: -0.06, geo: frondGeoA, mat: frondSunMat },
    { az: -1.15, pitch: -0.22, roll: 0.10, geo: frondGeoA, mat: frondMat },
    { az: -0.42, pitch: -0.28, roll: -0.05, geo: frondGeoB, mat: frondSunMat },
    { az: 0.32, pitch: -0.14, roll: 0.06, geo: frondGeoA, mat: frondSunMat },
    { az: 1.05, pitch: -0.20, roll: -0.08, geo: frondGeoA, mat: frondMat },
    { az: 1.82, pitch: -0.10, roll: 0.04, geo: frondGeoA, mat: frondSunMat },
    { az: 2.58, pitch: -0.22, roll: -0.07, geo: frondGeoB, mat: frondMat },
    { az: -2.2, pitch: -0.54, roll: 0.03, geo: frondGeoB, mat: frondSunMat },
    { az: -0.8, pitch: -0.58, roll: -0.04, geo: frondGeoB, mat: frondSunMat },
    { az: 0.72, pitch: -0.52, roll: 0.05, geo: frondGeoB, mat: frondSunMat },
    { az: 2.1, pitch: -0.56, roll: -0.03, geo: frondGeoB, mat: frondSunMat },
  ];

  for (let i = 0; i < frondSpecs.length; i++) {
    const sp = frondSpecs[i];
    const pivot = new THREE.Group();
    pivot.position.copy(crownCenter).add(new THREE.Vector3(0, 0.22, 0));
    pivot.rotation.order = 'YXZ';
    pivot.rotation.y = sp.az;
    pivot.rotation.x = sp.pitch;
    pivot.rotation.z = sp.roll;
    pivot.scale.setScalar(0.76);
    pivot.add(new THREE.Mesh(sp.geo, sp.mat));
    group.add(pivot);
    fronds.push({ pivot, basePitch: sp.pitch, baseRoll: sp.roll, phase: i * 0.73 });
  }

  // Exact hero coconut hanging directly above COCO_HOME = (-0.175, 0.0, 0.012)
  const heroHangAnchor = new THREE.Vector3(-0.175, 1.08, 0.012);

  return {
    group,
    fronds,
    spadixGroup,
    heroStem,
    heroHangAnchor,
    applyBarkTexture(tex) {
      if (!tex) return;
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(2, 10);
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
// Complete Beachfront Miami Palapa Farmstand Workbench
// ---------------------------------------------------------------------------
function buildPalapaFarmstand(frondGeoB, frondMat) {
  const group = new THREE.Group();

  const plankMat = new THREE.MeshStandardMaterial({
    color: '#c29c76',
    roughness: 0.70,
    metalness: 0.02,
  });

  const plankCount = 5;
  const plankDepth = 0.15;
  const plankGap = 0.004;
  const totalD = plankCount * plankDepth + (plankCount - 1) * plankGap;
  for (let i = 0; i < plankCount; i++) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.044, plankDepth), plankMat);
    p.position.set(0, -0.022, -totalD / 2 + plankDepth / 2 + i * (plankDepth + plankGap));
    p.receiveShadow = true;
    group.add(p);
  }

  const timberMat = new THREE.MeshStandardMaterial({ color: '#5c432d', roughness: 0.88 });
  const apron = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.09, totalD - 0.08), timberMat);
  apron.position.set(0, -0.088, 0);
  group.add(apron);

  for (const [lx, lz] of [
    [-0.68, -0.30], [0.68, -0.30], [-0.68, 0.30], [0.68, 0.30],
  ]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 1.45, 10), timberMat);
    leg.position.set(lx, -0.76, lz);
    group.add(leg);
  }

  // Spacious 4m palapa posts & beams at y = 2.25m (cleanly clearing the palm canopy!)
  const postMat = new THREE.MeshStandardMaterial({ color: '#6b5038', roughness: 0.92 });
  for (const [px, pz] of [
    [-1.75, -1.45], [1.75, -1.45], [-1.75, 1.45], [1.75, 1.45],
  ]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 4.1, 10), postMat);
    post.position.set(px, 0.20, pz);
    group.add(post);
  }
  const beamF = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.6, 10), postMat);
  beamF.rotation.z = Math.PI / 2;
  beamF.position.set(0, 2.22, -1.45);
  group.add(beamF);

  const beamL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.0, 10), postMat);
  beamL.rotation.x = Math.PI / 2;
  beamL.position.set(-1.75, 2.22, 0);
  group.add(beamL);

  const beamR = beamL.clone();
  beamR.position.set(1.75, 2.22, 0);
  group.add(beamR);

  for (let i = 0; i < 6; i++) {
    const f = new THREE.Mesh(frondGeoB, frondMat);
    f.position.set(-1.25 + i * 0.5, 2.28, -1.35);
    f.rotation.set(0.32, (i - 2.5) * 0.18, 0.08);
    f.scale.setScalar(0.86);
    group.add(f);
  }

  const basketMat = new THREE.MeshStandardMaterial({ color: '#9c784c', roughness: 0.88, side: THREE.DoubleSide });
  const basketGroup = new THREE.Group();
  basketGroup.position.set(0.48, 0, -0.21);
  const basketRim = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.112, 0.13, 22, 1, true), basketMat);
  basketRim.position.y = 0.065;
  basketGroup.add(basketRim);
  const basketFloor = new THREE.Mesh(new THREE.CircleGeometry(0.11, 18), new THREE.MeshStandardMaterial({ color: '#6b4d2e', roughness: 0.95 }));
  basketFloor.rotation.x = -Math.PI / 2;
  basketFloor.position.y = 0.004;
  basketGroup.add(basketFloor);

  const extraCocoMat = new THREE.MeshStandardMaterial({ color: '#4c7c2c', roughness: 0.40 });
  for (const [cx, cy, cz, rz] of [
    [-0.048, 0.088, -0.02, 0.3],
    [0.048, 0.084, 0.025, -0.45],
    [0.0, 0.130, -0.01, 0.18],
  ]) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 10), extraCocoMat);
    c.scale.set(0.92, 1.12, 0.92);
    c.position.set(cx, cy, cz);
    c.rotation.z = rz;
    basketGroup.add(c);
  }
  group.add(basketGroup);

  const bowlMat = new THREE.MeshStandardMaterial({ color: '#7a5233', roughness: 0.62 });
  const bowlPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.055, 0.0),
    new THREE.Vector2(0.088, 0.032),
    new THREE.Vector2(0.095, 0.065),
    new THREE.Vector2(0.086, 0.065),
    new THREE.Vector2(0.072, 0.020),
    new THREE.Vector2(0.0, 0.015),
  ];
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 24), bowlMat);
  bowl.position.set(-0.46, 0.0, -0.19);
  group.add(bowl);

  const lanternGroup = new THREE.Group();
  lanternGroup.position.set(-0.62, 0.0, -0.04);
  const lanternBodyMat = new THREE.MeshStandardMaterial({ color: '#443d36', roughness: 0.52, metalness: 0.72 });
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.054, 0.036, 16), lanternBodyMat);
  lBase.position.y = 0.018;
  lanternGroup.add(lBase);
  const lGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.034, 0.034, 0.092, 16),
    new THREE.MeshBasicMaterial({ color: '#ffcf7d', transparent: true, opacity: 0.85 })
  );
  lGlass.position.y = 0.082;
  lanternGroup.add(lGlass);
  const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.036, 16), lanternBodyMat);
  lCap.position.y = 0.145;
  lanternGroup.add(lCap);
  const lanternLight = new THREE.PointLight('#ffb95e', 0.85, 1.4, 2.0);
  lanternLight.position.set(0, 0.09, 0);
  lanternGroup.add(lanternLight);
  group.add(lanternGroup);

  const trayRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.068, 0.0022, 10, 44),
    new THREE.MeshStandardMaterial({ color: '#c49f59', roughness: 0.30, metalness: 0.88 })
  );
  trayRing.rotation.x = Math.PI / 2;
  trayRing.position.set(JAR_HOME.x, 0.0018, JAR_HOME.z);
  group.add(trayRing);

  return {
    group,
    lanternLight,
    applyTextures({ teakDiff, teakNor, teakRough, barkDiff, basketDiff, bowlDiff, lanternDiff }) {
      for (const t of [teakDiff, teakNor, teakRough]) {
        if (!t) continue;
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(2.2, 1.3);
      }
      if (teakDiff) {
        teakDiff.colorSpace = THREE.SRGBColorSpace;
        plankMat.color.set('#cfb08e');
        plankMat.map = teakDiff;
      }
      if (teakNor) {
        plankMat.normalMap = teakNor;
        plankMat.normalScale.set(0.9, 0.9);
      }
      if (teakRough) plankMat.roughnessMap = teakRough;
      plankMat.needsUpdate = true;

      if (barkDiff) {
        postMat.map = barkDiff;
        postMat.needsUpdate = true;
      }
      if (basketDiff) {
        basketDiff.colorSpace = THREE.SRGBColorSpace;
        basketDiff.wrapS = basketDiff.wrapT = THREE.RepeatWrapping;
        basketDiff.repeat.set(3, 1);
        basketMat.map = basketDiff;
        basketMat.color.set('#e5d2b5');
        basketMat.needsUpdate = true;
      }
      if (bowlDiff) {
        bowlDiff.colorSpace = THREE.SRGBColorSpace;
        bowlMat.map = bowlDiff;
        bowlMat.color.set('#cfa982');
        bowlMat.needsUpdate = true;
      }
      if (lanternDiff) {
        lanternDiff.colorSpace = THREE.SRGBColorSpace;
        lanternBodyMat.map = lanternDiff;
        lanternBodyMat.needsUpdate = true;
      }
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
// Chapter 06: Complete 360° Sunlit Miami Coastal Travertine Terrace
// ---------------------------------------------------------------------------
function build360TerraceHandsScene(shadowTex, glassMat, waterMat, iceMat, frondGeoB, frondSunMat) {
  const group = new THREE.Group();
  group.position.set(9.4, 0.0, 0.0);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#bfa786',
    roughness: 0.66,
    metalness: 0.03,
  });
  const tabletop = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.62, 0.056, 48), stoneMat);
  tabletop.position.y = -0.028;
  group.add(tabletop);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.72, 28), stoneMat);
  pedestal.position.y = -0.41;
  group.add(pedestal);

  const deck = new THREE.Mesh(
    new THREE.CylinderGeometry(2.85, 3.05, 0.24, 48),
    new THREE.MeshStandardMaterial({ color: '#d4c5af', roughness: 0.76 })
  );
  deck.position.y = -0.88;
  group.add(deck);

  const railGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(2.74, 2.74, 0.86, 48, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: '#e0f1f4',
      transparent: true,
      opacity: 0.22,
      roughness: 0.06,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  railGlass.position.y = -0.34;
  group.add(railGlass);

  const railCap = new THREE.Mesh(
    new THREE.TorusGeometry(2.74, 0.022, 10, 64),
    new THREE.MeshStandardMaterial({ color: '#ece5d9', roughness: 0.45, metalness: 0.15 })
  );
  railCap.rotation.x = Math.PI / 2;
  railCap.position.y = 0.09;
  group.add(railCap);

  // Corner terracotta/travertine palm planters framing BOTH sides of the horizon cleanly
  const planterMat = new THREE.MeshStandardMaterial({ color: '#b59d81', roughness: 0.78 });
  for (const [px, pz, rotY] of [
    [-1.55, -1.45, 0.4],
    [1.45, -1.45, -0.5],
    [-1.85, 1.75, 1.8],
    [1.85, 1.65, -1.9],
  ]) {
    const p = new THREE.Group();
    p.position.set(px, -0.76, pz);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.56, 18), planterMat);
    pot.position.y = 0.28;
    p.add(pot);
    for (let k = 0; k < 6; k++) {
      const f = new THREE.Mesh(frondGeoB, frondSunMat);
      f.position.y = 0.56;
      f.rotation.order = 'YXZ';
      f.rotation.y = rotY + (k / 6) * Math.PI * 2;
      f.rotation.x = -0.32;
      f.scale.setScalar(0.56);
      p.add(f);
    }
    group.add(p);
  }

  const loopRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.21, 0.0026, 10, 64),
    new THREE.MeshStandardMaterial({ color: '#c49f59', roughness: 0.26, metalness: 0.88 })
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

  const meniscus = new THREE.Mesh(
    new THREE.RingGeometry(0.001, 0.0385, 28),
    new THREE.MeshBasicMaterial({ color: '#f2fcf8', transparent: true, opacity: 0.42, side: THREE.DoubleSide })
  );
  meniscus.rotation.x = -Math.PI / 2;
  meniscus.position.y = 0.0842;
  meniscus.renderOrder = 2;
  tumblerGroup.add(meniscus);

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
  return { group, tumblerGroup, iceCubes, loopRing };
}

function buildSunlitMotes() {
  const count = IS_MOBILE ? 64 : 110;
  const geo = new THREE.BufferGeometry();
  const base = new Float32Array(count * 3);
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const x = ((i * 73.13) % 13.5) - 2.0;
    const y = ((i * 31.71) % 3.2) - 0.1;
    const z = ((i * 19.37) % 3.0) - 1.5;
    base[i * 3] = pos[i * 3] = x;
    base[i * 3 + 1] = pos[i * 3 + 1] = y;
    base[i * 3 + 2] = pos[i * 3 + 2] = z;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return {
    points: new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: '#ffe9b8', size: 0.020, transparent: true, opacity: 0.40, depthWrite: false })
    ),
    base,
    pos,
  };
}

const CHAPTER_MOODS = [
  {
    zenith: new THREE.Color('#132d46'), horizon: new THREE.Color('#f09d62'), ground: new THREE.Color('#132830'),
    sunCol: new THREE.Color('#ffe8b6'), sunDir: new THREE.Vector3(0.42, 0.15, -0.89),
    keyCol: new THREE.Color('#ffd39e'), keyInt: 3.1, fillCol: new THREE.Color('#7caad4'), fillInt: 1.25,
    exposure: 1.12, oceanDeep: new THREE.Color('#093247'), oceanShallow: new THREE.Color('#1c8482'),
  },
  {
    zenith: new THREE.Color('#275572'), horizon: new THREE.Color('#f3be83'), ground: new THREE.Color('#1d3530'),
    sunCol: new THREE.Color('#fff0c8'), sunDir: new THREE.Vector3(0.48, 0.24, -0.84),
    keyCol: new THREE.Color('#ffe0b2'), keyInt: 3.35, fillCol: new THREE.Color('#95bed6'), fillInt: 1.38,
    exposure: 1.15, oceanDeep: new THREE.Color('#0c4158'), oceanShallow: new THREE.Color('#209490'),
  },
  {
    zenith: new THREE.Color('#1e3d50'), horizon: new THREE.Color('#e3b17e'), ground: new THREE.Color('#1b2a26'),
    sunCol: new THREE.Color('#ffe8c2'), sunDir: new THREE.Vector3(0.56, 0.28, -0.78),
    keyCol: new THREE.Color('#ffebd0'), keyInt: 3.55, fillCol: new THREE.Color('#9ab8cc'), fillInt: 1.48,
    exposure: 1.17, oceanDeep: new THREE.Color('#0c3f55'), oceanShallow: new THREE.Color('#1f8a88'),
  },
  {
    zenith: new THREE.Color('#224964'), horizon: new THREE.Color('#f6be79'), ground: new THREE.Color('#1d2e2b'),
    sunCol: new THREE.Color('#fff3d4'), sunDir: new THREE.Vector3(0.18, 0.22, -0.96),
    keyCol: new THREE.Color('#ffe2b4'), keyInt: 3.65, fillCol: new THREE.Color('#9fc9e0'), fillInt: 1.52,
    exposure: 1.20, oceanDeep: new THREE.Color('#0e4960'), oceanShallow: new THREE.Color('#249a96'),
  },
  {
    zenith: new THREE.Color('#0c2033'), horizon: new THREE.Color('#427c9c'), ground: new THREE.Color('#091620'),
    sunCol: new THREE.Color('#d6f1ff'), sunDir: new THREE.Vector3(0.32, 0.36, -0.87),
    keyCol: new THREE.Color('#d7eeff'), keyInt: 3.1, fillCol: new THREE.Color('#7bc6e6'), fillInt: 1.65,
    exposure: 1.16, oceanDeep: new THREE.Color('#072233'), oceanShallow: new THREE.Color('#13556d'),
  },
  {
    zenith: new THREE.Color('#357eb0'), horizon: new THREE.Color('#f5e8d0'), ground: new THREE.Color('#6a93a2'),
    sunCol: new THREE.Color('#fff9ea'), sunDir: new THREE.Vector3(0.45, 0.44, -0.77),
    keyCol: new THREE.Color('#fff4e2'), keyInt: 3.45, fillCol: new THREE.Color('#b6dcf0'), fillInt: 1.65,
    exposure: 1.18, oceanDeep: new THREE.Color('#106786'), oceanShallow: new THREE.Color('#32bbb3'),
  },
];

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

  const targetDpr = IS_MOBILE
    ? Math.min(window.devicePixelRatio || 1, 1.5)
    : isWebGPU
      ? Math.min(window.devicePixelRatio || 1, 2)
      : 1;
  renderer.setPixelRatio(targetDpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = useHeavyDesktopEffects;

  if (onBackendDetected) {
    onBackendDetected(isWebGPU ? 'WebGPU' : 'WebGL2 Fallback', isWebGPU);
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.03, 220);

  scene.environment = buildPhotorealCoastalEnv(renderer, null);
  scene.add(new THREE.HemisphereLight('#cde6f7', '#6c5339', 0.98));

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

  const rimLight = new THREE.DirectionalLight('#ffd79c', 2.4);
  rimLight.position.set(-1.5, 2.8, -3.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#92bed9', 1.4);
  fillLight.position.set(-3.2, 2.2, 2.4);
  scene.add(fillLight);

  const skyDome = buildTslSkyDome();
  scene.add(skyDome.mesh);

  const ocean = buildTsl360Ocean();
  scene.add(ocean.mesh);

  const shadowTex = makeContactShadowTex();

  const frondGeoA = createPinnateFrondGeometry(2.75, 0.78, IS_MOBILE ? 18 : 24);
  const frondGeoB = createPinnateFrondGeometry(2.25, 0.56, IS_MOBILE ? 14 : 18);
  const frondMat = createTslPalmFrondMaterial('#346b24', '#85b33d', skyDome.uniforms.uSunDir);
  const frondSunMat = createTslPalmFrondMaterial('#4d872d', '#a6cc4b', skyDome.uniforms.uSunDir);

  const brushedSteelMat = new THREE.MeshStandardMaterial({
    color: '#dce2e6',
    roughness: 0.21,
    metalness: 0.95,
    envMapIntensity: 1.45,
  });

  const jarGlassMat = useHeavyDesktopEffects
    ? new THREE.MeshPhysicalMaterial({
        color: '#f7fbfa',
        transmission: 0.93,
        ior: 1.52,
        thickness: 0.018,
        roughness: 0.045,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        transparent: true,
      })
    : new THREE.MeshPhysicalMaterial({
        color: '#eaf4f2',
        opacity: 0.30,
        transparent: true,
        depthWrite: false,
        roughness: 0.045,
        metalness: 0.10,
        ior: 1.52,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        envMapIntensity: 2.35,
      });

  const tumblerGlassMat = useHeavyDesktopEffects
    ? new THREE.MeshPhysicalMaterial({
        color: '#f8fcfb',
        transmission: 0.94,
        ior: 1.52,
        thickness: 0.022,
        roughness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        transparent: true,
      })
    : new THREE.MeshPhysicalMaterial({
        color: '#ecf6f5',
        opacity: 0.28,
        transparent: true,
        depthWrite: false,
        roughness: 0.04,
        metalness: 0.10,
        ior: 1.52,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        envMapIntensity: 2.4,
      });

  const cocoWaterMat = createTslCrystalCoconutWaterMaterial();

  const iceMat = new THREE.MeshPhysicalMaterial({
    color: '#eef9ff',
    opacity: 0.56,
    transparent: true,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 2.0,
  });

  const lidMetalMat = new THREE.MeshStandardMaterial({
    color: '#d3d9de',
    roughness: 0.24,
    metalness: 0.93,
    envMapIntensity: 1.4,
  });

  const dewMat = new THREE.MeshStandardMaterial({
    color: '#f5fbff',
    roughness: 0.06,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
  });

  const coastalWorld = build360CoastalSurroundings(frondGeoB, frondMat, frondSunMat);
  scene.add(coastalWorld.group);

  const palmCanopy = buildHeroOverhangingPalm(frondGeoA, frondGeoB, frondMat, frondSunMat);
  scene.add(palmCanopy.group);

  const workbenchGroup = new THREE.Group();
  const palapa = buildPalapaFarmstand(frondGeoB, frondMat);
  workbenchGroup.add(palapa.group);
  scene.add(workbenchGroup);

  const coldChain = buildMiamiColdChainScene();
  scene.add(coldChain.group);

  const terrace = build360TerraceHandsScene(shadowTex, tumblerGlassMat, cocoWaterMat, iceMat, frondGeoB, frondSunMat);
  scene.add(terrace.group);

  const motes = buildSunlitMotes();
  scene.add(motes.points);

  let coconutRig = createProceduralGreenCoconut();
  let calyxRig = new THREE.Group();
  let furadorRig = new THREE.Group();
  let pitcherRig = new THREE.Group();
  let jarRig = new THREE.Group();
  let lidRig = new THREE.Group();
  let corkRig = new THREE.Group();
  let cupRig = new THREE.Group();
  let jarLiquid = null;
  let jarDew = null;
  let pitcherLiquid = null;
  let boreCavity = null;
  let boreRim = null;

  scene.add(coconutRig);
  scene.add(calyxRig);
  workbenchGroup.add(furadorRig, pitcherRig, jarRig, lidRig, corkRig, cupRig);

  const makeShadowDisc = (size = 0.18) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.62, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.0012;
    workbenchGroup.add(m);
    return m;
  };
  const cocoShadow = makeShadowDisc(0.20);
  const pitcherShadow = makeShadowDisc(0.18);
  const jarShadow = makeShadowDisc(0.18);

  const streamCocoMat = createTslWaterStreamMaterial();
  const cocoStream = new DynamicBallisticStream(streamCocoMat.mat, 20, 10);
  workbenchGroup.add(cocoStream.mesh);

  const streamJarMat = createTslWaterStreamMaterial();
  const jarStream = new DynamicBallisticStream(streamJarMat.mat, 20, 10);
  workbenchGroup.add(jarStream.mesh);

  const rippleMat = new THREE.MeshBasicMaterial({
    color: '#f2fcf8',
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const impactRipple = new THREE.Mesh(new THREE.RingGeometry(0.006, 0.022, 24), rippleMat);
  impactRipple.rotation.x = -Math.PI / 2;
  impactRipple.renderOrder = 4;
  workbenchGroup.add(impactRipple);

  const bubbleCount = 34;
  const bubbleGeo = new THREE.BufferGeometry();
  const bubblePos = new Float32Array(bubbleCount * 3);
  const bubbleSeeds = [];
  for (let i = 0; i < bubbleCount; i++) {
    const a = i * 2.39996;
    const r = 0.006 + (i % 7) * 0.0046;
    bubbleSeeds.push({ a, r, speed: 0.038 + (i % 5) * 0.012, offset: (i * 0.17) % 1.0 });
  }
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePos, 3));
  const bubbleMat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.0062, transparent: true, opacity: 0.0, depthWrite: false });
  const jarBubbles = new THREE.Points(bubbleGeo, bubbleMat);
  jarBubbles.position.set(JAR_HOME.x, 0.0, JAR_HOME.z);
  jarBubbles.renderOrder = 2;
  workbenchGroup.add(jarBubbles);

  // -------------------------------------------------------------------------
  // Pure Scroll-Scrubbed State + Dynamic Safe-Rect Frustum Framing
  // -------------------------------------------------------------------------
  let targetProgress = 0.0;
  let currentProgress = 0.0;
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

  // Dynamic unobstructed safe viewport rectangle (updated by index.html from Story Folio bounds)
  const targetSafeRect = {
    left: window.innerWidth >= 900 ? 370 : 14,
    top: 64,
    right: window.innerWidth - 18,
    bottom: window.innerWidth >= 900 ? window.innerHeight - 72 : Math.max(240, window.innerHeight - 230),
  };
  let curSafeLeft = targetSafeRect.left;
  let curSafeTop = targetSafeRect.top;
  let curSafeRight = targetSafeRect.right;
  let curSafeBottom = targetSafeRect.bottom;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    }
    if (dragging) {
      const dx = (e.clientX - lastPtrX) / window.innerWidth;
      const dy = (e.clientY - lastPtrY) / window.innerHeight;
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
    if (e.pointerType === 'touch' && currentProgress < 0.88) return;
    dragging = true;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
  });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointercancel', () => { dragging = false; });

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
      renderer.setSize(lastW, lastH, false);
      needsRender = true;
    }, 60);
  });

  // -------------------------------------------------------------------------
  // Continuous Camera Target + Offset Solver along p ∈ [0.000, 1.000]
  // Guarantees smooth motion and keeps active focus object strictly inside safeRect!
  // -------------------------------------------------------------------------
  const _camTargetOut = new THREE.Vector3();
  const _camOffOut = new THREE.Vector3();

  function evaluateCameraWaypoints(p, cocoWorldY, outTarget, outOffset) {
    // Define smooth milestone keyframes along p ∈ [0, 1]:
    // 0.00 -> Palm overhang hanging coconut
    // 0.06 -> Just before stem snap
    // 0.135 -> Touchdown on teak planks (live-tracks cocoWorldY across 0.06..0.135!)
    // 0.19 -> Harvest resting settle on palapa table
    // 0.255 -> Stem pry & Furador bore macro
    // 0.43 -> Bore finished
    // 0.51 -> Coconut -> Pitcher pour centered
    // 0.58 -> Transition to Jar
    // 0.65 -> Pitcher -> Ball® Jar pour & seal centered
    // 0.72 -> Start aerial flight across Biscayne Bay
    // 0.79 -> Miami 36°F Cold-Chain relief map
    // 0.86 -> Leave relief map across turquoise surf
    // 0.92 -> Sunlit 360° Miami terrace
    // 1.00 -> Terrace finale (with optional orbit)
    let fov = 40;
    let radius = 0.28;

    if (p < 0.06) {
      outTarget.set(-0.175, 1.20, 0.012);
      outOffset.set(0.38, -0.22, 0.84);
      fov = 41;
      radius = 0.26;
    } else if (p < 0.19) {
      // Smooth continuous drop tracking -> widen onto harvest table!
      const dropTrackU = remap(p, 0.06, 0.135);
      const settleU = ergonomicEase(remap(p, 0.135, 0.19), 0.45);
      const trackedY = lerp(1.20, 0.085, 1 - Math.pow(1 - dropTrackU, 2));
      // Blend toward exact live coconut Y mid-drop so coconut never leaves frame!
      const liveY = lerp(trackedY, cocoWorldY + 0.075, Math.sin(dropTrackU * Math.PI) * 0.72);
      outTarget.set(
        lerp(-0.175, -0.06, settleU),
        lerp(liveY, 0.088, settleU),
        lerp(0.012, 0.008, settleU)
      );
      outOffset.set(
        lerp(0.38, 0.14, ergonomicEase(remap(p, 0.06, 0.19), 0.5)),
        lerp(-0.22, 0.28, ergonomicEase(remap(p, 0.06, 0.175), 0.48)),
        lerp(0.84, 0.88, ergonomicEase(remap(p, 0.06, 0.19), 0.5))
      );
      fov = lerp(41, 40, settleU);
      radius = lerp(0.26, 0.30, settleU);
    } else if (p < 0.43) {
      // Glide smoothly into Chapter 03 Stem Pry & Bore Macro, hold cleanly across pry/bore, then widen slightly
      const enterU = ergonomicEase(remap(p, 0.19, 0.235), 0.48);
      outTarget.set(
        lerp(-0.06, -0.175, enterU),
        lerp(0.088, 0.148, enterU),
        lerp(0.008, 0.015, enterU)
      );
      outOffset.set(
        lerp(0.14, 0.16, enterU),
        lerp(0.28, 0.19, enterU),
        lerp(0.88, 0.58, enterU)
      );
      fov = lerp(40, 37, enterU);
      radius = lerp(0.30, 0.19, enterU);
    } else if (p < 0.58) {
      // Glide smoothly to Coconut -> Steel Pitcher pour framing
      const enterU = ergonomicEase(remap(p, 0.43, 0.47), 0.5);
      outTarget.set(
        lerp(-0.175, -0.075, enterU),
        lerp(0.148, 0.155, enterU),
        lerp(0.015, 0.005, enterU)
      );
      outOffset.set(
        lerp(0.16, 0.08, enterU),
        lerp(0.19, 0.16, enterU),
        lerp(0.58, 0.70, enterU)
      );
      fov = lerp(37, 38, enterU);
      radius = lerp(0.19, 0.23, enterU);
    } else if (p < 0.72) {
      // Pan smoothly across to Pitcher -> Embossed Ball® Jar pour & helical lid seal
      const panU = ergonomicEase(remap(p, 0.58, 0.625), 0.5);
      outTarget.set(
        lerp(-0.075, 0.095, panU),
        lerp(0.155, 0.148, panU),
        lerp(0.005, 0.012, panU)
      );
      outOffset.set(
        lerp(0.08, -0.04, panU),
        lerp(0.16, 0.15, panU),
        lerp(0.70, 0.68, panU)
      );
      fov = 38;
      radius = 0.23;
    } else if (p < 0.86) {
      // Continuous coastal flight across Biscayne Bay to 3D Miami Cold-Chain relief map
      const flyU = ergonomicEase(remap(p, 0.72, 0.785), 0.5);
      outTarget.set(
        lerp(0.095, 4.60, flyU),
        lerp(0.148, 0.125, flyU),
        lerp(0.012, 0.04, flyU)
      );
      outOffset.set(
        lerp(-0.04, 0.14, flyU),
        lerp(0.15, 0.48, flyU),
        lerp(0.68, 1.12, flyU)
      );
      fov = lerp(38, 40, flyU);
      radius = lerp(0.23, 0.40, flyU);
    } else {
      // Continuous flight across turquoise surf to 360° Sunlit Miami Terrace
      const flyU = ergonomicEase(remap(p, 0.86, 0.915), 0.5);
      const orbitEnv = sstep(0.90, 0.94, p);
      const yaw = dragYaw * orbitEnv;
      const pitch = dragPitch * orbitEnv;
      const baseDist = lerp(1.22, 0.70, flyU);
      const baseX = lerp(0.14, 0.0, flyU);
      const baseY = lerp(0.48, 0.20, flyU);
      const baseZ = lerp(1.12, 0.68, flyU);
      const ox = Math.sin(yaw) * baseDist + baseX * (1 - orbitEnv);
      const oz = Math.cos(yaw) * baseDist * orbitEnv + baseZ * (1 - orbitEnv);
      outTarget.set(
        lerp(4.60, 9.40, flyU),
        lerp(0.125, 0.088, flyU),
        lerp(0.04, 0.015, flyU)
      );
      outOffset.set(ox, baseY + pitch * 0.24, oz);
      fov = lerp(40, 38, flyU);
      radius = lerp(0.40, 0.22, flyU);
    }

    return { fov, radius };
  }

  // Scratch vectors/colors (zero per-frame GC allocation)
  const curZenith = new THREE.Color();
  const curHorizon = new THREE.Color();
  const curGround = new THREE.Color();
  const curSunCol = new THREE.Color();
  const curSunDir = new THREE.Vector3();
  const curKeyCol = new THREE.Color();
  const curFillCol = new THREE.Color();
  const curOceanDeep = new THREE.Color();
  const curOceanShallow = new THREE.Color();

  const _pTmp = new THREE.Vector3();
  const _pTmp2 = new THREE.Vector3();
  const _nozW = new THREE.Vector3();
  const _exitV = new THREE.Vector3();
  const _corkInTool = new THREE.Vector3(0, 0.022, 0.002);
  const _matTool = new THREE.Matrix4();

  const CROWN_Y = 0.136;
  const WEDGE_LOC = new THREE.Vector3(COCO_HOME.x + 0.036, CROWN_Y + 0.002, COCO_HOME.z + 0.006);
  const PRY_LOAD_LOC = new THREE.Vector3(COCO_HOME.x + 0.020, CROWN_Y + 0.005, COCO_HOME.z + 0.006);
  const PRY_SNAP_LOC = new THREE.Vector3(COCO_HOME.x + 0.004, CROWN_Y + 0.016, COCO_HOME.z + 0.008);
  const ABOVE_CROWN = new THREE.Vector3(COCO_HOME.x, CROWN_Y + 0.062, COCO_HOME.z);
  const TOUCH_CROWN = new THREE.Vector3(COCO_HOME.x, CROWN_Y + 0.001, COCO_HOME.z);
  const PLUNGE_CROWN = new THREE.Vector3(COCO_HOME.x, CROWN_Y - 0.048, COCO_HOME.z);
  const SHOW_CORK_LOC = new THREE.Vector3(COCO_HOME.x + 0.010, CROWN_Y + 0.056, COCO_HOME.z + 0.018);
  const FLICK_LOC = new THREE.Vector3(COCO_HOME.x - 0.015, CROWN_Y + 0.044, COCO_HOME.z + 0.038);
  const FURADOR_LEFT_REST = new THREE.Vector3(-0.32, 0.008, -0.02);

  // Precompute exact Newtonian boundary poses for Chapter 04 pours
  const evalCocoPourPose = (uPour, swirlPhase, outPos, outRot, outNoz, outVel) => {
    const tiltRad = -THREE.MathUtils.degToRad(lerp(106, 146, ergonomicEase(uPour, 0.46)));
    const swayX = THREE.MathUtils.degToRad(0.75 * Math.sin(swirlPhase * 3.1) + 0.3 * Math.sin(swirlPhase * 7.1));
    const swayY = THREE.MathUtils.degToRad(0.55 * Math.cos(swirlPhase * 2.6));
    outRot.set(swayX, swayY, tiltRad, 'XYZ');
    const vExit = lerp(0.34, 0.22, uPour);
    const nozY = lerp(0.265, 0.242, uPour) + 0.0015 * Math.sin(swirlPhase * 3.4);
    const pMenY = 0.014 + 0.095 * ergonomicEase(uPour, 0.48);
    return solveBallisticPour({
      vesselRotEuler: outRot,
      nozzleLocal: COCO_BORE_LOCAL,
      exitDirLocal: COCO_BORE_DIR_LOCAL,
      exitSpeed: vExit,
      nozzleWorldY: nozY,
      targetX: PITCHER_HOME.x,
      targetZ: PITCHER_HOME.z,
      targetMeniscusY: pMenY,
      outVesselPos: outPos,
      outNozzleWorld: outNoz,
      outExitVel: outVel,
    });
  };

  const evalPitcherPourPose = (uPour, swirlPhase, outPos, outRot, outNoz, outVel) => {
    const tiltRad = -THREE.MathUtils.degToRad(lerp(38, 62, ergonomicEase(uPour, 0.48)));
    const swayX = THREE.MathUtils.degToRad(0.5 * Math.sin(swirlPhase * 2.8));
    outRot.set(swayX, 0.0, tiltRad, 'XYZ');
    const vExit = lerp(0.32, 0.22, uPour);
    const nozY = lerp(0.268, 0.246, uPour) + 0.0012 * Math.sin(swirlPhase * 3.0);
    const jMenY = 0.012 + 0.105 * ergonomicEase(uPour, 0.48);
    return solveBallisticPour({
      vesselRotEuler: outRot,
      nozzleLocal: PITCHER_SPOUT_LOCAL,
      exitDirLocal: PITCHER_SPOUT_DIR_LOCAL,
      exitSpeed: vExit,
      nozzleWorldY: nozY,
      targetX: JAR_HOME.x,
      targetZ: JAR_HOME.z,
      targetMeniscusY: jMenY,
      outVesselPos: outPos,
      outNozzleWorld: outNoz,
      outExitVel: outVel,
    });
  };

  const pCocoStart = new THREE.Vector3();
  const rCocoStart = new THREE.Euler();
  const pCocoEnd = new THREE.Vector3();
  const rCocoEnd = new THREE.Euler();
  evalCocoPourPose(0, 0, pCocoStart, rCocoStart, _nozW, _exitV);
  evalCocoPourPose(1, 2.4, pCocoEnd, rCocoEnd, _nozW, _exitV);

  const pPitStart = new THREE.Vector3();
  const rPitStart = new THREE.Euler();
  const pPitEnd = new THREE.Vector3();
  const rPitEnd = new THREE.Euler();
  evalPitcherPourPose(0, 0, pPitStart, rPitStart, _nozW, _exitV);
  evalPitcherPourPose(1, 2.5, pPitEnd, rPitEnd, _nozW, _exitV);

  let elapsed = 0;
  let lastNow = performance.now();

  // -------------------------------------------------------------------------
  // Main Render Frame: Strictly Driven by Normalized Scroll Progress p ∈ [0, 1]
  // -------------------------------------------------------------------------
  function updateScene(dt) {
    const movingProgress = Math.abs(targetProgress - currentProgress) > 0.00015;
    if (paused && !movingProgress && !needsRender) return;
    needsRender = false;

    if (!paused && !reducedMotion) {
      elapsed += dt;
    }

    const pDamp = reducedMotion ? 1.0 : 1 - Math.exp(-dt * 14.0);
    currentProgress = lerp(currentProgress, targetProgress, pDamp);
    if (Math.abs(targetProgress - currentProgress) < 0.00015) currentProgress = targetProgress;
    const p = clamp01(currentProgress);

    if (p < 0.85) {
      dragYaw = lerp(dragYaw, 0, Math.min(1, dt * 4.5));
      dragPitch = lerp(dragPitch, 0, Math.min(1, dt * 4.5));
    }

    // 1. Zone Visibility (generous overlap so flights over Biscayne Bay never pop)
    coastalWorld.group.visible = p < 0.84;
    palmCanopy.group.visible = p < 0.78;
    workbenchGroup.visible = p < 0.82;
    coconutRig.visible = p < 0.82;
    calyxRig.visible = p < 0.82;
    coldChain.group.visible = p > 0.68 && p < 0.92;
    terrace.group.visible = p > 0.80;

    // 2. Smooth Mood Blending across p
    const moodCenters = [0.03, 0.16, 0.31, 0.58, 0.79, 0.95];
    let mIdx = 0;
    let mFrac = 0;
    for (let i = 0; i < moodCenters.length - 1; i++) {
      if (p <= moodCenters[i + 1] || i === moodCenters.length - 2) {
        mIdx = i;
        mFrac = remap(p, moodCenters[i], moodCenters[i + 1]);
        break;
      }
    }
    const mA = CHAPTER_MOODS[mIdx];
    const mB = CHAPTER_MOODS[mIdx + 1];
    const blendM = ergonomicEase(mFrac, 0.5);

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
    ocean.uniforms.uWaveSpeed.value = paused || reducedMotion ? 0.0 : 0.95;

    keyLight.color.copy(curKeyCol);
    keyLight.intensity = lerp(mA.keyInt, mB.keyInt, blendM);
    fillLight.color.copy(curFillCol);
    fillLight.intensity = lerp(mA.fillInt, mB.fillInt, blendM);
    renderer.toneMappingExposure = lerp(mA.exposure, mB.exposure, blendM);

    if (workbenchGroup.visible) {
      palapa.lanternLight.intensity = 0.80 + Math.sin(elapsed * 7.2) * 0.08 + Math.sin(elapsed * 13.7) * 0.05;
    }

    const zoneCenterX = p < 0.72
      ? 0
      : p < 0.84
        ? lerp(0, 4.6, sstep(0.72, 0.80, p))
        : lerp(4.6, 9.4, sstep(0.84, 0.92, p));
    keyLight.position.set(zoneCenterX + 3.2, 5.5, 2.8);
    keyLight.target.position.set(zoneCenterX, 0, 0);
    keyLight.target.updateMatrixWorld();

    // -----------------------------------------------------------------------
    // 3. PURE MONOTONIC p-DRIVEN COCONUT, TOOL & VESSEL CHOREOGRAPHY
    // -----------------------------------------------------------------------
    cocoStream.mesh.visible = false;
    jarStream.mesh.visible = false;
    streamCocoMat.uniforms.uOpacity.value = 0.0;
    streamJarMat.uniforms.uOpacity.value = 0.0;
    rippleMat.opacity = 0.0;

    cupRig.position.copy(CUP_HOME);
    cupRig.rotation.set(0, 0.25, 0);

    let cocoPos = COCO_HOME.clone();
    let cocoRot = new THREE.Euler(0, 0.18, 0, 'XYZ');
    let furadorPos = FURADOR_REST.clone();
    let furadorRot = new THREE.Euler(Math.PI / 2, -0.45, 0.15, 'XYZ');
    let calyxPos = new THREE.Vector3(COCO_HOME.x, CROWN_Y - 0.004, COCO_HOME.z);
    let calyxRot = new THREE.Euler(0, 0.18, 0, 'XYZ');
    let corkVisible = false;
    let corkPos = new THREE.Vector3(COCO_HOME.x, CROWN_Y - 0.045, COCO_HOME.z);
    let corkRot = new THREE.Euler(0, 0, 0, 'XYZ');
    let pitcherPos = PITCHER_HOME.clone();
    let pitcherRot = new THREE.Euler(0, -0.10, 0, 'XYZ');
    let pitcherFillLevel = 0.12;
    let jarFillLevel = 0.0;
    let lidPos = new THREE.Vector3(JAR_HOME.x, 0.156, JAR_HOME.z);
    let lidRot = new THREE.Euler(0, -0.10, 0, 'XYZ');
    let showBoreHole = false;
    let showWhiteRim = false;

    // Spadix spring recoil right after pedicel snaps at p = 0.060
    const snapElapsed = Math.max(0, (p - 0.060) * 18.0);
    palmCanopy.spadixGroup.rotation.x = p > 0.060 ? -dampedCosSettle(snapElapsed, 0.09, 14.0, 0.25) * sstep(0.25, 0.06, p) : 0;
    palmCanopy.heroStem.visible = p < 0.065;

    if (p < 0.060) {
      // === 01 · THE PALM CANOPY (Hanging cleanly on spadix + subtle pre-snap pull 0.045..0.060) ===
      const prePull = sstep(0.045, 0.060, p);
      cocoPos.copy(palmCanopy.heroHangAnchor);
      cocoPos.y -= prePull * 0.006;
      const hangRock = Math.sin(elapsed * 1.55) * 0.045;
      cocoRot.set(0, 0.18, hangRock);
      calyxPos.set(cocoPos.x, cocoPos.y + 0.132, cocoPos.z);
      calyxRot.copy(cocoRot);
    } else if (p < 0.190) {
      // === 02 · THE DROP & HARVEST (Pure scroll-driven g=9.81 drop + damped double-bounce onto teak) ===
      if (p < 0.135) {
        const u = remap(p, 0.060, 0.135);
        cocoPos.set(COCO_HOME.x, lerp(palmCanopy.heroHangAnchor.y - 0.006, 0.0, u * u), COCO_HOME.z);
        cocoRot.set(0.06 * Math.sin(u * Math.PI), lerp(0.18, 0.34, u), 0.12 * Math.sin(u * Math.PI));
      } else {
        const u = remap(p, 0.135, 0.190);
        let bounceY = 0;
        if (u < 0.62) {
          const b = u / 0.62;
          bounceY = 0.042 * 4 * b * (1 - b);
        } else {
          const b = (u - 0.62) / 0.38;
          bounceY = 0.012 * 4 * b * (1 - b);
        }
        const roll = Math.sin(u * Math.PI * 3.0) * (1 - u) * 0.085;
        cocoPos.set(COCO_HOME.x, bounceY, COCO_HOME.z);
        cocoRot.set(0, lerp(0.34, 0.18, u), roll);
      }
      calyxPos.set(cocoPos.x, cocoPos.y + 0.132, cocoPos.z);
      calyxRot.copy(cocoRot);
    } else if (p < 0.430) {
      // === 03 · THE STEM PRY & BORE (Pure scroll-driven human wrist ergonomics!) ===
      const baseYaw = 0.18;
      let rx = 0, ry = baseYaw, rz = 0;

      // Tactile coconut reactions: lever pry rock (0.235..0.310), plunge pressure, 2-phase counter-twist
      if (p >= 0.235 && p <= 0.275) {
        const u = ergonomicEase(remap(p, 0.235, 0.275), 0.60);
        rz = 0.078 * u;
        rx = 0.020 * u;
      } else if (p > 0.275 && p <= 0.310) {
        const u = remap(p, 0.275, 0.310);
        rz = dampedCosSettle(u * 0.75, 0.078, 22.0, 0.30);
        rx = dampedCosSettle(u * 0.75, 0.020, 22.0, 0.30);
      } else if (p >= 0.320 && p <= 0.345) {
        const u = remap(p, 0.320, 0.345);
        rx = 0.024 * Math.sin(u * Math.PI);
        rz = -0.015 * Math.sin(u * Math.PI);
      } else if (p > 0.345 && p <= 0.398) {
        if (p <= 0.364) {
          const u1 = remap(p, 0.345, 0.364);
          ry = baseYaw + 0.058 * Math.sin(u1 * Math.PI * 0.85);
        } else if (p <= 0.371) {
          const ug = remap(p, 0.364, 0.371);
          ry = baseYaw + lerp(0.058 * Math.sin(Math.PI * 0.85), 0.024, sstep(0, 1, ug));
        } else if (p <= 0.390) {
          const u2 = remap(p, 0.371, 0.390);
          ry = baseYaw + lerp(0.024, 0.060, Math.sin(u2 * Math.PI * 0.5)) * (1 - 0.35 * u2 * u2 * u2);
        } else {
          const tr = (p - 0.390) * 18.0;
          ry = baseYaw + dampedCosSettle(tr, 0.038, 24.0, 0.45);
        }
      }
      cocoRot.set(rx, ry, rz);

      const wedgeRot = new THREE.Euler(0.32, -0.22, 1.24, 'XYZ');
      const pryLoadRot = new THREE.Euler(0.34, -0.22, 1.48, 'XYZ');
      const prySnapRot = new THREE.Euler(0.38, -0.24, 1.88, 'XYZ');

      if (p < 0.235) {
        // Approach from plank to wedge tip under stem edge
        const u = remap(p, 0.190, 0.235);
        humanWristArc(furadorPos, FURADOR_REST, WEDGE_LOC, u, 0.085, 0.035, 0.02, 0.42, 0.40);
        const er = ergonomicEase(u, 0.45);
        furadorRot.set(lerp(Math.PI / 2, wedgeRot.x, er), lerp(-0.45, wedgeRot.y, er), lerp(0.15, wedgeRot.z, er));
      } else if (p < 0.275) {
        // Wedge tip under woody calyx stem & lever down
        const u = ergonomicEase(remap(p, 0.235, 0.275), 0.62);
        furadorPos.lerpVectors(WEDGE_LOC, PRY_LOAD_LOC, u);
        furadorRot.set(lerp(wedgeRot.x, pryLoadRot.x, u), lerp(wedgeRot.y, pryLoadRot.y, u), lerp(wedgeRot.z, pryLoadRot.z, u));
      } else if (p < 0.295) {
        // Crisp wrist lever SNAP prying stem rosette off
        const u = ergonomicEase(remap(p, 0.275, 0.295), 0.34);
        furadorPos.lerpVectors(PRY_LOAD_LOC, PRY_SNAP_LOC, u);
        furadorRot.set(lerp(pryLoadRot.x, prySnapRot.x, u), lerp(pryLoadRot.y, prySnapRot.y, u), lerp(pryLoadRot.z, prySnapRot.z, u));
      } else if (p < 0.320) {
        // Reposition upright above snow-white crown pith
        const uArc = remap(p, 0.295, 0.312);
        if (p < 0.312) {
          humanWristArc(furadorPos, PRY_SNAP_LOC, ABOVE_CROWN, uArc, 0.045, 0.022, 0.015, 0.44, 0.42);
          const er = ergonomicEase(uArc, 0.46);
          furadorRot.set(lerp(prySnapRot.x, 0.0, er), lerp(prySnapRot.y, 0.0, er), lerp(prySnapRot.z, 0.0, er));
        } else {
          const uSeat = ergonomicEase(remap(p, 0.312, 0.320), 0.5);
          furadorPos.lerpVectors(ABOVE_CROWN, TOUCH_CROWN, uSeat);
          furadorRot.set(0, 0, 0);
        }
      } else if (p < 0.345) {
        // 48mm fibrous plunge into crown
        const u = ergonomicEase(remap(p, 0.320, 0.345), 0.38);
        furadorPos.lerpVectors(TOUCH_CROWN, PLUNGE_CROWN, u);
        furadorRot.set(0.02 * Math.sin(u * Math.PI * 2), 0, 0);
      } else if (p < 0.390) {
        // Two-phase 360° human wrist twist + brief regrip pause
        furadorPos.copy(PLUNGE_CROWN);
        let twistRad = 0;
        if (p <= 0.364) {
          twistRad = ergonomicEase(remap(p, 0.345, 0.364), 0.45) * THREE.MathUtils.degToRad(195);
        } else if (p <= 0.371) {
          twistRad = THREE.MathUtils.degToRad(195);
        } else {
          twistRad = THREE.MathUtils.degToRad(195 + ergonomicEase(remap(p, 0.371, 0.390), 0.45) * 165);
        }
        furadorRot.set(0, twistRad, 0);
      } else if (p < 0.406) {
        // Suction-break upward lift revealing tapered conical cork
        const u = ergonomicEase(remap(p, 0.390, 0.406), 0.54);
        furadorPos.lerpVectors(PLUNGE_CROWN, SHOW_CORK_LOC, u);
        furadorRot.set(lerp(0, -0.42, sstep(0.45, 1.0, u)), Math.PI * 2 + lerp(0, -0.18, u), lerp(0, 0.24, u));
      } else if (p < 0.415) {
        // Crisp wrist flick tossing cork onto planks
        const u = ergonomicEase(remap(p, 0.406, 0.415), 0.32);
        furadorPos.lerpVectors(SHOW_CORK_LOC, FLICK_LOC, u);
        furadorRot.set(lerp(-0.42, -1.18, u), Math.PI * 2 - 0.18, lerp(0.24, 0.16, u));
      } else {
        // Smooth return to left rest + settle tap
        const u = remap(p, 0.415, 0.430);
        humanWristArc(furadorPos, FLICK_LOC, FURADOR_LEFT_REST, u, 0.04, -0.02, 0.02, 0.45, 0.40);
        const er = ergonomicEase(u, 0.46);
        furadorRot.set(lerp(-1.18, Math.PI / 2, er), lerp(Math.PI * 2 - 0.18, 0.35, er), lerp(0.16, -0.1, er));
      }

      showWhiteRim = p >= 0.275;
      showBoreHole = p >= 0.330;

      // Popped calyx cap ballistic arc + double-bounce
      if (p < 0.275) {
        const preLift = sstep(0.240, 0.275, p);
        calyxPos.set(COCO_HOME.x - preLift * 0.004, CROWN_Y - 0.004 + preLift * 0.008, COCO_HOME.z);
        calyxRot.set(rx, ry, rz + preLift * 0.38);
      } else {
        const uCap = remap(p, 0.275, 0.325);
        _pTmp.set(COCO_HOME.x - 0.004, CROWN_Y + 0.004, COCO_HOME.z);
        ballisticWithBounces(calyxPos, _pTmp, CALYX_LAND, uCap, 0.095, 0.020, 0.006);
        calyxRot.set(lerp(0.3, Math.PI, Math.min(1, uCap * 1.45)), 0.4 + uCap * 1.6, lerp(0.4, 0.12, uCap));
      }

      // Extracted conical cork inside U-gouge -> ballistic arc onto planks
      if (p >= 0.391 && p < 0.412) {
        corkVisible = true;
        _matTool.makeRotationFromEuler(furadorRot);
        corkPos.copy(_corkInTool).applyMatrix4(_matTool).add(furadorPos);
        corkRot.copy(furadorRot);
      } else if (p >= 0.412) {
        corkVisible = true;
        const uCork = remap(p, 0.412, 0.430);
        _matTool.makeRotationFromEuler(new THREE.Euler(-0.92, Math.PI * 2 - 0.18, 0.18, 'XYZ'));
        _pTmp2.copy(_corkInTool).applyMatrix4(_matTool).add(FLICK_LOC);
        ballisticWithBounces(corkPos, _pTmp2, CORK_LAND, uCork, 0.075, 0.016, 0.005);
        corkRot.set(lerp(-0.9, Math.PI * 0.5, Math.min(1, uCork * 1.4)), 0.5 + uCork * 2.2, 0.2);
      }
    } else {
      // === 04 · THE RAW POURS & HELICAL SEAL (0.430 -> 0.720, holds sealed state cleanly > 0.720) ===
      showWhiteRim = true;
      showBoreHole = true;
      calyxPos.copy(CALYX_LAND);
      calyxRot.set(Math.PI, 2.0, 0.12);
      corkVisible = true;
      corkPos.copy(CORK_LAND);
      corkRot.set(Math.PI * 0.5, 2.7, 0.2);
      furadorPos.copy(FURADOR_LEFT_REST);
      furadorRot.set(Math.PI / 2, 0.35, -0.1);

      // Part A: Coconut -> Steel Pitcher (0.430 .. 0.585)
      if (p < 0.465) {
        const u = remap(p, 0.430, 0.465);
        humanWristArc(cocoPos, COCO_HOME, pCocoStart, u, 0.048, 0.0, 0.02, 0.55, 0.44);
        const er = ergonomicEase(remap(p, 0.436, 0.465), 0.48);
        cocoRot.set(lerp(0, rCocoStart.x, er), lerp(0.18, rCocoStart.y, er), lerp(0, rCocoStart.z, er));
      } else if (p < 0.555) {
        const u = remap(p, 0.465, 0.555);
        const tau = evalCocoPourPose(u, u * 2.4, cocoPos, cocoRot, _nozW, _exitV);
        const lead = sstep(0.0, 0.08, u);
        const tail = sstep(0.92, 1.0, u);
        cocoStream.update(_nozW, _exitV, tau, 0.0062, lead, tail, elapsed);
        streamCocoMat.uniforms.uOpacity.value = 0.92 * (1 - tail);
        pitcherFillLevel = lerp(0.10, 0.90, ergonomicEase(u, 0.48));

        if (lead > 0.85 && tail < 0.15) {
          const rPhase = (elapsed * 3.2) % 1.0;
          impactRipple.position.set(PITCHER_HOME.x, 0.014 + 0.095 * ergonomicEase(u, 0.48), PITCHER_HOME.z);
          impactRipple.scale.setScalar(0.55 + rPhase * 1.15);
          rippleMat.opacity = (1.0 - rPhase) * 0.52;
        }
      } else if (p < 0.585) {
        const u = remap(p, 0.555, 0.578);
        humanWristArc(cocoPos, pCocoEnd, COCO_HOME, u, 0.036, -0.01, 0.015, 0.44, 0.38);
        const er = ergonomicEase(u, 0.46);
        cocoRot.set(lerp(rCocoEnd.x, 0.14, er), lerp(rCocoEnd.y, 0.18, er), lerp(rCocoEnd.z, 0.0, er));
        if (p >= 0.578) {
          const tap = woodSettleTap(remap(p, 0.578, 0.585), 0.0022, 0.025);
          cocoPos.y += tap.dy;
          cocoRot.x -= tap.rock;
        }
        pitcherFillLevel = 0.90;
      } else {
        cocoPos.copy(COCO_HOME);
        cocoRot.set(0.14, 0.18, 0);
        pitcherFillLevel = 0.90;
      }

      // Part B: Ball® Lid unscrews onto right plank (0.575..0.605) & stays flat while Jar pours
      const lidHoverPos = new THREE.Vector3(JAR_HOME.x, 0.170, JAR_HOME.z);
      if (p < 0.575) {
        lidPos.set(JAR_HOME.x, 0.156, JAR_HOME.z);
        lidRot.set(0, -0.10, 0);
      } else if (p < 0.590) {
        const uUnscrew = ergonomicEase(remap(p, 0.575, 0.590), 0.48);
        lidPos.set(JAR_HOME.x, lerp(0.156, 0.170, uUnscrew), JAR_HOME.z);
        lidRot.set(0, -0.10 - uUnscrew * Math.PI * 3.0, 0);
      } else if (p < 0.610) {
        const uMove = remap(p, 0.590, 0.610);
        humanWristArc(lidPos, lidHoverPos, LID_PLANK_HOME, uMove, 0.048, 0, 0.01, 0.44, 0.40);
        lidRot.set(0, lerp(-0.10 - Math.PI * 3.0, 0.35, ergonomicEase(uMove, 0.45)), 0);
      } else if (p < 0.695) {
        lidPos.copy(LID_PLANK_HOME);
        lidRot.set(0, 0.35, 0);
      } else if (p < 0.708) {
        const uBack = remap(p, 0.695, 0.708);
        humanWristArc(lidPos, LID_PLANK_HOME, lidHoverPos, uBack, 0.055, 0, 0.01, 0.44, 0.42);
        lidRot.set(0, lerp(0.35, -0.10, ergonomicEase(uBack, 0.45)), 0);
      } else {
        const sp = ergonomicEase(remap(p, 0.708, 0.720), 0.48);
        lidPos.set(JAR_HOME.x, lerp(0.170, 0.156, sp), JAR_HOME.z);
        lidRot.set(0, -0.10 + sp * Math.PI * 3.0, 0);
      }

      // Part C: Brushed 304 Pitcher -> Embossed Ball® Jar Pour (0.585 .. 0.708)
      if (p < 0.585) {
        pitcherPos.copy(PITCHER_HOME);
        pitcherRot.set(0, -0.10, 0);
        jarFillLevel = 0.0;
      } else if (p < 0.612) {
        const u = remap(p, 0.585, 0.612);
        humanWristArc(pitcherPos, PITCHER_HOME, pPitStart, u, 0.038, 0.0, 0.015, 0.54, 0.44);
        const er = ergonomicEase(remap(p, 0.590, 0.612), 0.48);
        pitcherRot.set(lerp(0, rPitStart.x, er), lerp(-0.10, 0, er), lerp(0, rPitStart.z, er));
      } else if (p < 0.690) {
        const u = remap(p, 0.612, 0.690);
        const tau = evalPitcherPourPose(u, u * 2.5, pitcherPos, pitcherRot, _nozW, _exitV);
        const lead = sstep(0.0, 0.08, u);
        const tail = sstep(0.92, 1.0, u);
        jarStream.update(_nozW, _exitV, tau, 0.0068, lead, tail, elapsed);
        streamJarMat.uniforms.uOpacity.value = 0.95 * (1 - tail);
        jarFillLevel = ergonomicEase(u, 0.48) * 0.94;
        pitcherFillLevel = lerp(0.90, 0.18, ergonomicEase(u, 0.5));

        if (lead > 0.85 && tail < 0.15) {
          const rPhase = (elapsed * 3.5) % 1.0;
          impactRipple.position.set(JAR_HOME.x, 0.012 + 0.105 * jarFillLevel, JAR_HOME.z);
          impactRipple.scale.setScalar(0.55 + rPhase * 1.25);
          rippleMat.opacity = (1.0 - rPhase) * 0.55;
        }
      } else if (p < 0.712) {
        const u = remap(p, 0.690, 0.706);
        humanWristArc(pitcherPos, pPitEnd, PITCHER_HOME, u, 0.032, 0.0, 0.014, 0.44, 0.36);
        const er = ergonomicEase(u, 0.42);
        pitcherRot.set(lerp(rPitEnd.x, 0, er), lerp(0, -0.10, er), lerp(rPitEnd.z, 0, er));
        if (p >= 0.706) {
          const tap = woodSettleTap(remap(p, 0.706, 0.712), 0.0016, 0.018);
          pitcherPos.y += tap.dy;
        }
        pitcherFillLevel = 0.18;
        jarFillLevel = 0.94;
      } else {
        pitcherPos.copy(PITCHER_HOME);
        pitcherRot.set(0, -0.10, 0);
        pitcherFillLevel = 0.18;
        jarFillLevel = 0.94;
      }
    }

    // Apply transforms to scene props
    coconutRig.position.copy(cocoPos);
    coconutRig.rotation.copy(cocoRot);
    if (boreCavity) boreCavity.visible = showBoreHole;
    if (boreRim) boreRim.visible = showWhiteRim;

    calyxRig.position.copy(calyxPos);
    calyxRig.rotation.copy(calyxRot);

    furadorRig.position.copy(furadorPos);
    furadorRig.rotation.copy(furadorRot);

    corkRig.visible = corkVisible;
    corkRig.position.copy(corkPos);
    corkRig.rotation.copy(corkRot);

    pitcherRig.position.copy(pitcherPos);
    pitcherRig.rotation.copy(pitcherRot);
    if (pitcherLiquid) {
      pitcherLiquid.scale.set(0.92, clampRange(pitcherFillLevel, 0.08, 0.94), 0.92);
    }

    jarRig.position.copy(JAR_HOME);
    jarRig.rotation.set(0, -0.10, 0);
    if (jarLiquid) {
      jarLiquid.visible = jarFillLevel > 0.01;
      jarLiquid.scale.set(1.0, Math.max(0.05, jarFillLevel), 1.0);
    }
    if (jarDew) jarDew.visible = jarFillLevel > 0.18;

    lidRig.position.copy(lidPos);
    lidRig.rotation.copy(lidRot);

    cocoShadow.position.set(cocoPos.x, 0.0012, cocoPos.z);
    cocoShadow.material.opacity = clamp01(1.0 - cocoPos.y * 2.8) * (p > 0.12 ? 0.62 : 0.0);
    pitcherShadow.position.set(pitcherPos.x, 0.0012, pitcherPos.z);
    pitcherShadow.material.opacity = clamp01(1.0 - pitcherPos.y * 3.0) * 0.56;
    jarShadow.position.set(JAR_HOME.x, 0.0012, JAR_HOME.z);

    // -----------------------------------------------------------------------
    // 4. MATHEMATICAL SAFE-RECT CAMERA FRAMING (setViewOffset + minDist)
    // -----------------------------------------------------------------------
    const { fov, radius } = evaluateCameraWaypoints(p, cocoPos.y, _camTargetOut, _camOffOut);

    const W = Math.max(320, window.innerWidth);
    const H = Math.max(320, window.innerHeight);

    // Smooth safe-rect interpolation when Story Folio changes corners
    const rectDamp = reducedMotion ? 1.0 : 1 - Math.exp(-dt * 10.0);
    curSafeLeft = lerp(curSafeLeft, targetSafeRect.left, rectDamp);
    curSafeTop = lerp(curSafeTop, targetSafeRect.top, rectDamp);
    curSafeRight = lerp(curSafeRight, targetSafeRect.right, rectDamp);
    curSafeBottom = lerp(curSafeBottom, targetSafeRect.bottom, rectDamp);

    const safeW = Math.max(160, curSafeRight - curSafeLeft);
    const safeH = Math.max(160, curSafeBottom - curSafeTop);
    const safeCx = 0.5 * (curSafeLeft + curSafeRight);
    const safeCy = 0.5 * (curSafeTop + curSafeBottom);

    // Enforce adaptive safe framing distance so hero sphere NEVER clips outside safeRect!
    const aspect = W / H;
    const portraitFovBoost = clamp01((0.85 - aspect) / 0.45) * 10.0;
    const effFov = fov + portraitFovBoost;
    const vFovRad = THREE.MathUtils.degToRad(effFov);
    const halfTanV = Math.tan(vFovRad * 0.5);
    const halfVFovSafe = Math.atan(halfTanV * (safeH / H));
    const halfHFovSafe = Math.atan(halfTanV * aspect * (safeW / W));
    const minHalfAng = Math.max(0.12, Math.min(halfVFovSafe, halfHFovSafe));
    const minDist = (radius * 1.18) / Math.sin(minHalfAng);
    const baseDist = _camOffOut.length();
    if (baseDist < minDist && baseDist > 1e-5) {
      _camOffOut.multiplyScalar(minDist / baseDist);
    }

    if (!reducedMotion && !paused && !IS_MOBILE) {
      _camOffOut.x += pointerX * 0.018;
      _camOffOut.y += -pointerY * 0.012;
    }

    camera.fov = effFov;
    camera.setViewOffset(W, H, 0.5 * W - safeCx, 0.5 * H - safeCy, W, H);

    camera.position.copy(_camTargetOut).add(_camOffOut);
    camera.lookAt(_camTargetOut);
    skyDome.mesh.position.copy(camera.position);

    // 5. Ambient Living Motion (Trade wind sway, water bubbles, courier pulse, bobbing ice)
    if (palmCanopy.group.visible) {
      for (const f of palmCanopy.fronds) {
        f.pivot.rotation.x = f.basePitch + Math.sin(elapsed * 1.15 + f.phase) * 0.042;
        f.pivot.rotation.z = f.baseRoll + Math.cos(elapsed * 2.1 + f.phase * 1.7) * 0.016;
      }
    }
    if (coastalWorld.group.visible) {
      for (const f of coastalWorld.surroundFronds) {
        f.pivot.rotation.x = f.basePitch + Math.sin(elapsed * 1.05 + f.phase) * 0.038;
      }
    }

    const bubOp = jarFillLevel * 0.78;
    bubbleMat.opacity = bubOp;
    jarBubbles.visible = bubOp > 0.02 && workbenchGroup.visible;
    if (jarBubbles.visible) {
      const maxH = 0.018 + jarFillLevel * 0.105;
      for (let i = 0; i < bubbleCount; i++) {
        const sd = bubbleSeeds[i];
        const fracH = (sd.offset + elapsed * sd.speed * 3.2) % 1.0;
        bubblePos[i * 3] = Math.cos(sd.a + elapsed * 0.6) * sd.r;
        bubblePos[i * 3 + 1] = 0.012 + fracH * maxH;
        bubblePos[i * 3 + 2] = Math.sin(sd.a + elapsed * 0.6) * sd.r;
      }
      bubbleGeo.attributes.position.needsUpdate = true;
    }

    // Chapter 05 courier route progressive reveal driven directly by p across [0.74..0.85]
    const coldVis = sstep(0.73, 0.80, p) * (1.0 - sstep(0.86, 0.92, p));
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

    if (terrace.group.visible) {
      for (const ic of terrace.iceCubes) {
        ic.mesh.position.y = ic.baseY + Math.sin(elapsed * 1.45 + ic.phase) * 0.0022;
        ic.mesh.rotation.y += paused || reducedMotion ? 0 : dt * 0.14;
      }
      terrace.loopRing.rotation.z = elapsed * 0.15;
    }

    if (!paused && !reducedMotion) {
      for (let i = 0; i < motes.pos.length / 3; i++) {
        motes.pos[i * 3] = motes.base[i * 3] + Math.sin(elapsed * 0.35 + i) * 0.08;
        motes.pos[i * 3 + 1] = motes.base[i * 3 + 1] + Math.cos(elapsed * 0.42 + i * 0.7) * 0.06;
      }
      motes.points.geometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    updateScene(dt);
  });

  // Render Frame 1 immediately!
  updateScene(0.016);
  if (onReady) onReady({ isWebGPU });

  // -------------------------------------------------------------------------
  // PHASE 2: Non-Blocking Background Hydration of Sculpted GLBs & PBR Textures
  // -------------------------------------------------------------------------
  const texLoader = new THREE.TextureLoader();
  const gltfLoader = new GLTFLoader();
  const loadTex = (url) => new Promise((resolve) => texLoader.load(url, resolve, undefined, () => resolve(null)));
  const loadGlb = (url) => new Promise((resolve) => gltfLoader.load(url, resolve, undefined, () => resolve(null)));

  loadTex(ASSETS.coastalBokeh).then((bokeh) => {
    if (!bokeh) return;
    const upgradedEnv = buildPhotorealCoastalEnv(renderer, bokeh);
    if (upgradedEnv) {
      scene.environment = upgradedEnv;
      needsRender = true;
    }
  });

  Promise.all([
    loadTex(ASSETS.teakDiff),
    loadTex(ASSETS.teakNor),
    loadTex(ASSETS.teakRough),
    loadTex(ASSETS.barkDiff),
    loadTex(ASSETS.basketDiff),
    loadTex(ASSETS.bowlDiff),
    loadTex(ASSETS.lanternDiff),
  ]).then(([teakDiff, teakNor, teakRough, barkDiff, basketDiff, bowlDiff, lanternDiff]) => {
    palmCanopy.applyBarkTexture(barkDiff);
    coastalWorld.applyBarkTexture(barkDiff);
    palapa.applyTextures({ teakDiff, teakNor, teakRough, barkDiff, basketDiff, bowlDiff, lanternDiff });
    needsRender = true;
  });

  Promise.all([loadTex(ASSETS.ballNor), loadTex(ASSETS.ballBump)]).then(([nor, bump]) => {
    if (nor) {
      jarGlassMat.normalMap = nor;
      jarGlassMat.normalScale = new THREE.Vector2(0.9, 0.9);
    }
    if (bump) {
      jarGlassMat.bumpMap = bump;
      jarGlassMat.bumpScale = 0.003;
    }
    jarGlassMat.needsUpdate = true;
    needsRender = true;
  });

  Promise.all([
    loadGlb(ASSETS.heroGlb),
    loadGlb(ASSETS.calyxGlb),
    loadGlb(ASSETS.corkGlb),
    loadGlb(ASSETS.cupGlb),
  ]).then(([heroGltf, calyxGltf, corkGltf, cupGltf]) => {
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
        obj.material.roughness = 0.36;
        obj.material.metalness = 0.02;
        if ('clearcoat' in obj.material) {
          obj.material.clearcoat = 0.28;
          obj.material.clearcoatRoughness = 0.34;
        }
      }
    });

    const nextCoco = heroRoot.getObjectByName('Hero_Coconut_Rig');
    const nextFurador = heroRoot.getObjectByName('Furador_Rig');
    const nextPitcher = heroRoot.getObjectByName('Pitcher_Rig');
    const nextJar = heroRoot.getObjectByName('Ball_Jar_Rig');
    const nextLid = heroRoot.getObjectByName('Ball_Lid_Rig');
    const nextCalyx = calyxGltf?.scene || null;
    const nextCork = corkGltf?.scene || null;
    const nextCup = cupGltf?.scene || null;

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
    if (nextCup) {
      nextCup.traverse((o) => { if (o.isMesh) o.material = brushedSteelMat; });
      workbenchGroup.remove(cupRig);
      cupRig = nextCup;
      workbenchGroup.add(cupRig);
    }
    if (nextJar && nextLid) {
      workbenchGroup.remove(jarRig, lidRig);
      jarRig = nextJar;
      lidRig = nextLid;
      jarLiquid = jarRig.getObjectByName('Ball_Jar_Liquid');
      jarDew = jarRig.getObjectByName('Jar_Condensation_Dew');
      workbenchGroup.add(jarRig, lidRig);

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
  });

  return {
    setProgress(p) {
      targetProgress = clamp01(p);
      needsRender = true;
    },
    snapToProgress(p) {
      const cp = clamp01(p);
      targetProgress = cp;
      currentProgress = cp;
      needsRender = true;
    },
    setSafeViewportRect(rect, immediate = false) {
      if (!rect) return;
      targetSafeRect.left = rect.left;
      targetSafeRect.top = rect.top;
      targetSafeRect.right = rect.right;
      targetSafeRect.bottom = rect.bottom;
      if (immediate) {
        curSafeLeft = rect.left;
        curSafeTop = rect.top;
        curSafeRight = rect.right;
        curSafeBottom = rect.bottom;
      }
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
      return { currentProgress, targetProgress, paused, isWebGPU, isMobile: IS_MOBILE };
    },
  };
}
