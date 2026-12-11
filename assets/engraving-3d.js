/**
 * Source Coco — Real-Time 60fps 3D Copperplate Intaglio Engraving Stage
 * Combines sculpted high-poly 3D studio assets (coconut, calyx, conical cork, 304 INOX furador,
 * brushed steel pitcher, embossed Ball® Mason jar + knurled lid, living 3D Miami palms)
 * with a custom multi-pass WebGL2 copperplate/woodcut burin engraving & contour shader.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const HERO_GLB = './preview-3d/assets/studio_hero_m1.glb';
const CALYX_GLB = './studio/viewer/coco_flower_cap.glb';
const CORK_GLB = './studio/viewer/coconut_conical_cork.glb';
const BALL_NOR = './preview-3d/assets/ball_emboss_nor.png';
const BALL_BUMP = './preview-3d/assets/ball_emboss_bump.png';

const PLATES = [
  ['PLATE I · PALM GROVE', 'MIAMI HARVEST · BOTANICAL STIPPLE'],
  ['PLATE II · 304 STEEL BORE', 'CALYX PRY & CONICAL CORK'],
  ['PLATE III · BALL® GLASS', 'COLD GRAVITY POUR · 36°F'],
  ['PLATE IV · SEALED 36°F', '64 OZ GLASS · READY TO DISPATCH'],
];

const INTRO_DURATION = 1.80;
const MARKS = [0.0, 4.30, 8.10, 9.95];
const MASTER_END = 9.95;

const $ = (id) => document.getElementById(id);
const canvas = $('ln-stage-canvas');
const stageEl = $('ln-stage-frame') || canvas?.parentElement;
const plateNumEl = $('ln-plate-num');
const plateCapEl = $('ln-plate-caption');
const fallbackImg = $('ln-stage-fallback');
const stepPips = Array.from(document.querySelectorAll('[data-plate-step]'));
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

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
// Custom View-Normal + Linear Depth Shader (Pass 2: Crisp Silhouette & Crease Map)
// ---------------------------------------------------------------------------
function createNormalDepthMaterial(normalMap = null, normalScale = 1.0) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uCameraNear: { value: 0.05 },
      uCameraFar: { value: 6.5 },
      uHasNormalMap: { value: normalMap ? 1.0 : 0.0 },
      uNormalMap: { value: normalMap },
      uNormalScale: { value: normalScale },
    },
    vertexShader: /* glsl */ `
      varying vec3 vViewNormal;
      varying float vViewZ;
      varying vec2 vUv;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vViewZ = -mvPos.z;
        vViewNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uCameraNear;
      uniform float uCameraFar;
      uniform float uHasNormalMap;
      uniform sampler2D uNormalMap;
      uniform float uNormalScale;
      varying vec3 vViewNormal;
      varying float vViewZ;
      varying vec2 vUv;
      varying vec3 vViewPos;

      vec3 perturbNormal(vec3 N, vec3 V, vec2 uv) {
        vec3 dp1 = dFdx(V);
        vec3 dp2 = dFdy(V);
        vec2 duv1 = dFdx(uv);
        vec2 duv2 = dFdy(uv);
        vec3 dp2perp = cross(dp2, N);
        vec3 dp1perp = cross(N, dp1);
        vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
        vec3 B = dp2perp * duv1.y + dp1perp * duv2.y;
        float invmax = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-8);
        mat3 TBN = mat3(T * invmax, B * invmax, N);
        vec3 mapN = texture2D(uNormalMap, uv).xyz * 2.0 - 1.0;
        mapN.xy *= uNormalScale;
        return normalize(TBN * mapN);
      }

      void main() {
        vec3 N = normalize(vViewNormal);
        if (!gl_FrontFacing) N = -N;
        if (uHasNormalMap > 0.5) {
          N = perturbNormal(N, normalize(vViewPos), vUv);
        }
        float linDepth = clamp((vViewZ - uCameraNear) / (uCameraFar - uCameraNear), 0.0, 0.995);
        gl_FragColor = vec4(N * 0.5 + 0.5, linDepth);
      }
    `,
    side: THREE.DoubleSide,
  });
}

// ---------------------------------------------------------------------------
// Museum Copperplate Intaglio Engraving Composite Shader (Pass 3)
// Warm Beige Cotton Paper + Deep Botanical Charcoal-Forest Ink
// + Brushed Aluminum Specular + Champagne Gold Accents
// ---------------------------------------------------------------------------
const ENGRAVING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const ENGRAVING_FRAG = /* glsl */ `
  precision highp float;

  uniform sampler2D uToneTex;
  uniform sampler2D uNormalDepthTex;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uIntro;
  uniform float uPaperMode; // Always 1.0: Warm Archival Beige Copperplate
  uniform float uCamYaw;
  uniform float uCamPitch;
  uniform float uStyle;

  varying vec2 vUv;

  const float PI = 3.14159265359;
  const float TAU = 6.28318530718;

  // Deterministic smooth value noise for subtle hand-engraved copperplate tooth
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Analytically anti-aliased burin line grating (zero moire, razor-crisp on retina!)
  float burinGrating(float coord, float duty) {
    float phase = fract(coord);
    float dist = abs(phase - 0.5) * 2.0;
    float fw = max(fwidth(coord) * 1.45, 0.015);
    return 1.0 - smoothstep(duty - fw, duty + fw, dist);
  }

  // Soft sculpted cumulus cloud signed distance in sky UV
  float cloudMask(vec2 p, vec2 center, float sc) {
    vec2 q = (p - center) / sc;
    float d = 1e5;
    d = min(d, length((q - vec2(-0.11, 0.01)) * vec2(0.82, 1.32)) - 0.068);
    d = min(d, length((q - vec2(-0.03, 0.04)) * vec2(0.76, 1.18)) - 0.088);
    d = min(d, length((q - vec2( 0.06, 0.03)) * vec2(0.78, 1.24)) - 0.078);
    d = min(d, length((q - vec2( 0.13, 0.005)) * vec2(0.85, 1.35)) - 0.056);
    float baseCut = -0.028 - q.y;
    return max(d, baseCut);
  }

  // Procedural Copperplate Ruled Sky, Gilded Sun Corona, Clouds & Biscayne Bay
  // Returns vec2(inkDensity, goldWeight)
  vec2 evalBackdrop(vec2 uv, vec2 px) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 skyUv = uv + vec2(uCamYaw * 0.14, uCamPitch * 0.08);
    float horizon = 0.485;

    // 1. Biscayne Bay ocean below horizon (perspective wave engraving + sun glint path)
    if (skyUv.y < horizon) {
      float depthFrac = clamp((horizon - skyUv.y) / 0.24, 0.0, 1.0);
      float invZ = mix(1.0, 0.26, pow(depthFrac, 0.65));
      float waveY = skyUv.y * uResolution.y * 0.165 / invZ;
      float ripple = sin(skyUv.x * 26.0 - uTime * 1.35 + floor(waveY) * 1.9) * 0.35
                   + cos(skyUv.x * 52.0 + uTime * 0.95) * 0.18;
      float waveLine = burinGrating(waveY + ripple, mix(0.24, 0.38, depthFrac));

      float segMask = smoothstep(0.22, 0.72, vnoise(vec2(skyUv.x * mix(16.0, 7.0, depthFrac) + uTime * 0.28, floor(waveY) * 1.37)));

      float sunX = 0.735;
      float dxSun = abs(skyUv.x - sunX);
      float glintEnv = exp(-(dxSun * dxSun) / (2.0 * pow(mix(0.038, 0.135, depthFrac), 2.0)));
      float glintFlicker = 0.55 + 0.45 * sin(uTime * 2.8 + floor(waveY) * 2.7 + skyUv.x * 38.0);

      float hLine = 1.0 - smoothstep(0.0, 1.4 / uResolution.y, abs(skyUv.y - horizon));

      float oceanInk = waveLine * segMask * mix(0.40, 0.56, depthFrac);
      oceanInk = mix(oceanInk, 0.05, glintEnv * glintFlicker * 0.85);
      float bayGold = glintEnv * glintFlicker * waveLine * 0.32;
      return vec2(clamp(max(oceanInk, hLine * 0.68), 0.0, 0.85), bayGold);
    }

    // 2. Upper Sky: Copperplate horizontal ruled lines parting cleanly around Sun & Clouds
    vec2 pAsp = vec2(skyUv.x * aspect, skyUv.y);
    vec2 sunC = vec2(0.735 * aspect, 0.805);
    float dSun = length(pAsp - sunC);
    float sunR = 0.068;
    float haloR = 0.135;

    float c1x = fract(0.22 + uTime * 0.0045) * 1.35 - 0.18;
    float c2x = fract(0.78 + uTime * 0.0032) * 1.35 - 0.18;
    float dC1 = cloudMask(pAsp, vec2(c1x * aspect, 0.855), 0.82);
    float dC2 = cloudMask(pAsp, vec2(c2x * aspect, 0.675), 0.68);
    float dCloud = min(dC1, dC2);

    float skyGrad = smoothstep(horizon, 0.98, skyUv.y);
    float ruleFreq = uResolution.y * 0.145;
    float ruleDuty = mix(0.14, 0.27, skyGrad);
    float skyRules = burinGrating(skyUv.y * ruleFreq, ruleDuty);

    float partMask = smoothstep(haloR - 0.008, haloR + 0.008, dSun)
                   * smoothstep(-0.004, 0.006, dCloud);
    float inkVal = skyRules * partMask * mix(0.24, 0.42, skyGrad);

    // Radiant copperplate sun disk + champagne-gold sunbeams
    float ang = atan(pAsp.y - sunC.y, pAsp.x - sunC.x) + uTime * 0.035;
    float rayWave = burinGrating(ang * (28.0 / TAU), 0.20);
    float rayOuter = mix(sunR + 0.026, haloR - 0.008, step(0.5, fract(ang * (14.0 / TAU))));
    float inRays = smoothstep(sunR + 0.008, sunR + 0.014, dSun)
                 * (1.0 - smoothstep(rayOuter - 0.006, rayOuter + 0.006, dSun));
    float sunRim1 = 1.0 - smoothstep(0.0018, 0.0042, abs(dSun - sunR));
    float sunRim2 = 1.0 - smoothstep(0.0012, 0.0032, abs(dSun - (sunR - 0.010)));

    float raysVal = rayWave * inRays * 0.62;
    float rimVal = max(sunRim1 * 0.80, sunRim2 * 0.55);
    float sunGoldWeight = clamp((raysVal * 0.95 + sunRim2 * 0.85 + sunRim1 * 0.48), 0.0, 1.0);

    inkVal = max(inkVal, max(raysVal, rimVal));

    // Crisp engraved cloud contour + delicate underside horizontal shadow hatching
    float cloudContour = 1.0 - smoothstep(0.0014, 0.0038, abs(dCloud));
    float cloudUnder = (1.0 - smoothstep(-0.002, 0.002, dCloud))
                     * smoothstep(-0.032, -0.004, dCloud)
                     * burinGrating(skyUv.y * ruleFreq * 1.15, 0.24) * 0.34;
    float cloudInk = max(cloudContour * 0.62, cloudUnder);
    if (cloudInk > raysVal && cloudInk > rimVal) {
      sunGoldWeight *= 0.2;
    }
    inkVal = max(inkVal, cloudInk);

    // 4 tiny gliding distant gulls across upper sky
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float gx = fract(0.32 + fi * 0.19 + uTime * (0.016 + fi * 0.003)) * 1.16 - 0.08;
      float gy = 0.72 + fi * 0.038 + sin(uTime * 1.2 + fi * 2.1) * 0.012;
      vec2 gp = (pAsp - vec2(gx * aspect, gy)) / (0.019 - fi * 0.002);
      float flap = sin(uTime * 4.5 + fi * 1.9) * 0.35;
      float wing = abs(gp.y - (abs(gp.x) * (0.28 + flap) - gp.x * gp.x * 0.35));
      float bird = (1.0 - smoothstep(0.06, 0.14, wing)) * (1.0 - smoothstep(0.85, 1.05, abs(gp.x)));
      if (bird > 0.1) sunGoldWeight = 0.0;
      inkVal = max(inkVal, bird * 0.76);
    }

    return vec2(clamp(inkVal, 0.0, 0.92), sunGoldWeight);
  }

  void main() {
    vec2 px = vUv * uResolution;
    vec2 texel = 1.0 / uResolution;

    vec4 toneS = texture2D(uToneTex, vUv);
    vec4 ndC = texture2D(uNormalDepthTex, vUv);
    vec3 N = normalize(ndC.rgb * 2.0 - 1.0);
    float depth = ndC.a;

    // ------------------------------------------------------------------
    // 1. Razor-Fine Sub-Pixel Roberts Cross Silhouette & Crease Contours
    //    (0.48-texel tight diagonal kernel -> delicate ~0.9px etching nib)
    // ------------------------------------------------------------------
    vec2 off = texel * 0.48;
    vec4 ndTL = texture2D(uNormalDepthTex, vUv + vec2(-off.x,  off.y));
    vec4 ndTR = texture2D(uNormalDepthTex, vUv + vec2( off.x,  off.y));
    vec4 ndBL = texture2D(uNormalDepthTex, vUv + vec2(-off.x, -off.y));
    vec4 ndBR = texture2D(uNormalDepthTex, vUv + vec2( off.x, -off.y));

    float dEdge = length(vec2(ndTR.a - ndBL.a, ndTL.a - ndBR.a));
    float nEdge = length(ndTR.rgb - ndBL.rgb) + length(ndTL.rgb - ndBR.rgb);

    vec3 lightDir = normalize(vec3(-0.62, 0.65, 0.44));
    float ndl = dot(N, lightDir);
    float burinWeight = mix(1.08, 0.68, clamp(ndl * 0.5 + 0.5, 0.0, 1.0));

    // Delicate fine-nib outer contour + crisp subtle internal relief (Ball® emboss, threads, flutes)
    float silInk = smoothstep(0.015, 0.062, dEdge * burinWeight) * 0.78;
    float creaseInk = smoothstep(0.24, 0.78, nEdge) * 0.54;
    float contourInk = clamp(max(silInk, creaseInk), 0.0, 1.0);

    // ------------------------------------------------------------------
    // 2. Style-Driven Surface Line Art + Backdrop
    // ------------------------------------------------------------------
    float inkDensity = 0.0;
    float goldWeight = 0.0;
    float metalMix = 0.0;
    float specGlow = 0.0;
    vec3 celTint = vec3(0.0);
    float celMix = 0.0;

    if (depth >= 0.992) {
      vec2 bg = evalBackdrop(vUv, px);
      // Keep sky backdrop super clean; no outer dark silhouette halo bleeding onto sky!
      float skyScale = (uStyle > 1.5 && uStyle < 3.5) ? 0.42 : 0.88;
      inkDensity = bg.x * skyScale;
      goldWeight = bg.y;
    } else {
      float lum = clamp(toneS.r, 0.0, 1.0);
      float spec = clamp(toneS.g, 0.0, 1.0);
      float matClass = toneS.b;
      float isTable = smoothstep(0.75, 0.95, matClass);
      float isMetal = smoothstep(0.22, 0.44, matClass) * (1.0 - smoothstep(0.56, 0.78, matClass));
      metalMix = isMetal;
      specGlow = smoothstep(0.26, 0.82, spec);
      float dark = pow(clamp(1.0 - lum, 0.0, 1.0), 1.24);

      if (uStyle < 0.5) {
        // STYLE 0 (DEFAULT): Fine-Nib Copperplate Intaglio Engraving
        vec2 warp = N.xy * mix(16.0, 5.0, isMetal);
        float organicWobble = (vnoise(px * 0.025) - 0.5) * 1.25 * (1.0 - isMetal * 0.55);
        vec2 hp = px + warp + organicWobble;

        float ang1 = mix(0.68, 1.5708, isTable);
        float ang2 = mix(-0.64, 1.18, isTable);
        float ang3 = 0.16;

        float c1 = (hp.x * cos(ang1) + hp.y * sin(ang1)) * mix(0.265, 0.250, isTable);
        float c2 = (hp.x * cos(ang2) + hp.y * sin(ang2)) * 0.255;
        float c3 = (hp.x * cos(ang3) + hp.y * sin(ang3)) * 0.320;

        float duty1 = smoothstep(0.20, 0.78, dark) * 0.44;
        float h1 = burinGrating(c1, duty1) * smoothstep(0.15, 0.29, dark);
        float duty2 = smoothstep(0.48, 0.90, dark) * 0.40;
        float h2 = burinGrating(c2, duty2) * smoothstep(0.44, 0.58, dark);
        float duty3 = smoothstep(0.74, 0.97, dark) * 0.38;
        float h3 = burinGrating(c3, duty3) * smoothstep(0.70, 0.82, dark);

        float stippleGrid = burinGrating(hp.x * 0.36, 0.24) * burinGrating(hp.y * 0.36, 0.24);
        float stippleBand = smoothstep(0.08, 0.20, dark) * (1.0 - smoothstep(0.26, 0.44, dark));

        float hatch = max(max(h1 * 0.76, h2 * 0.82), h3 * 0.88);
        hatch = max(hatch, stippleGrid * stippleBand * 0.32);

        float brushedHairline = burinGrating((px.y + N.y * 10.0) * 0.46, 0.14) * 0.11 * isMetal * (1.0 - specGlow);
        hatch = max(hatch, brushedHairline);

        float deepCore = smoothstep(0.88, 0.99, dark) * 0.64;
        inkDensity = max(hatch, deepCore);
        inkDensity *= mix(1.0, 0.60, isTable * (1.0 - contourInk * 0.5));
        inkDensity *= (1.0 - smoothstep(0.30, 0.76, spec) * 0.92);
        inkDensity = clamp(max(inkDensity, contourInk * 0.86), 0.0, 1.0);

      } else if (uStyle < 1.5) {
        // STYLE 1: Botanical Ink Stippling & Pointillism (Aesop / 19th-c. Flora Monograph)
        vec2 cell = floor(px * 0.42);
        vec2 f = fract(px * 0.42) - 0.5;
        vec2 jitter = vec2(hash21(cell) - 0.5, hash21(cell + 71.3) - 0.5) * 0.58;
        float dDot = length(f - jitter);
        float dotR = smoothstep(0.12, 0.95, dark) * 0.38;
        float dot1 = 1.0 - smoothstep(dotR - 0.07, dotR + 0.07, dDot);

        // Secondary finer stipple tier in deeper shadows
        vec2 cell2 = floor(px * 0.68 + 13.7);
        vec2 f2 = fract(px * 0.68 + 13.7) - 0.5;
        vec2 j2 = vec2(hash21(cell2) - 0.5, hash21(cell2 + 37.1) - 0.5) * 0.52;
        float dotR2 = smoothstep(0.45, 0.98, dark) * 0.34;
        float dot2 = 1.0 - smoothstep(dotR2 - 0.08, dotR2 + 0.08, length(f2 - j2));

        float stipple = max(dot1 * 0.84, dot2 * 0.72) * mix(1.0, 0.52, isTable);
        stipple *= (1.0 - smoothstep(0.32, 0.75, spec) * 0.92);
        inkDensity = clamp(max(stipple, contourInk * 0.78), 0.0, 1.0);

      } else if (uStyle < 2.5) {
        // STYLE 2: Architectural Fine-Liner / Minimal Technical Pen (Kinfolk / Rotring 0.25mm)
        float fineSil = smoothstep(0.018, 0.056, dEdge) * 0.78;
        float fineCrease = smoothstep(0.20, 0.64, nEdge) * 0.52;
        float techLine = max(fineSil, fineCrease);
        // Ultra-airy single cast-shadow indication only where deeply occluded
        float shadowOnly = burinGrating((px.x + px.y) * 0.22, 0.18) * smoothstep(0.68, 0.92, dark) * 0.34;
        inkDensity = clamp(max(techLine, shadowOnly), 0.0, 1.0);

      } else if (uStyle < 3.5) {
        // STYLE 3: French Ligne Claire (Moebius / Hermès Silk Editorial)
        // Delicate uniform ink outline + sunlit 3-band flat warm architectural washes
        float lcLine = clamp(max(smoothstep(0.018, 0.055, dEdge) * 0.76, smoothstep(0.26, 0.72, nEdge) * 0.48), 0.0, 1.0);
        vec3 litBand = mix(vec3(0.96, 0.94, 0.89), vec3(0.92, 0.94, 0.95), isMetal);
        vec3 midBand = mix(vec3(0.84, 0.85, 0.78), vec3(0.82, 0.78, 0.71), isTable);
        vec3 shdBand = mix(vec3(0.66, 0.70, 0.63), vec3(0.72, 0.67, 0.59), isTable);
        celTint = lum > 0.66 ? litBand : (lum > 0.34 ? midBand : shdBand);
        celTint = mix(celTint, vec3(0.99, 0.98, 0.96), smoothstep(0.55, 0.85, spec) * 0.75);
        celMix = 0.95;
        inkDensity = lcLine;

      } else if (uStyle < 4.5) {
        // STYLE 4: Sumi-e Dry-Brush & Soft Ink Wash (Japanese Washi Woodblock)
        float brushNoise = vnoise(px * 0.085) * 0.55 + vnoise(px * 0.24) * 0.45;
        float dryContour = smoothstep(0.012, 0.068, dEdge * (0.75 + 0.65 * brushNoise)) * smoothstep(0.22, 0.62, brushNoise);
        float wash = smoothstep(0.28, 0.96, dark + (brushNoise - 0.5) * 0.22) * 0.56 * mix(1.0, 0.58, isTable);
        wash *= (1.0 - smoothstep(0.32, 0.78, spec) * 0.90);
        inkDensity = clamp(max(wash, max(dryContour * 0.88, creaseInk * 0.52)), 0.0, 1.0);

      } else {
        // STYLE 5: Luxury Banknote Guilloché / Flowing 3D Contour Ribbons
        float isoPhase = (N.y * 14.0 + N.x * 6.0 + depth * 52.0) + sin(px.x * 0.018) * 1.4;
        float tablePhase = px.y * 0.22 + sin(px.x * 0.014) * 1.8;
        float gCoord = mix(isoPhase, tablePhase, isTable);
        float gDuty = mix(0.14, 0.46, smoothstep(0.14, 0.88, dark));
        float guilloche = burinGrating(gCoord, gDuty) * smoothstep(0.08, 0.22, dark) * mix(0.84, 0.48, isTable);
        guilloche *= (1.0 - smoothstep(0.30, 0.74, spec) * 0.92);
        inkDensity = clamp(max(guilloche, contourInk * 0.76), 0.0, 1.0);
      }
    }

    // ------------------------------------------------------------------
    // 3. Printmaker Proof-Pull Intro Sweep (1.8s smooth etching reveal)
    // ------------------------------------------------------------------
    float introNoise = vnoise(px * 0.018) * 0.14;
    float introFront = uIntro * 1.28 - (vUv.x * 0.45 + (1.0 - vUv.y) * 0.35 + introNoise);
    float introMask = smoothstep(-0.08, 0.16, introFront);
    inkDensity *= mix(1.0, introMask, step(uIntro, 0.999));

    // Delicate copperplate border rule (champagne gold plate mark)
    float tooth = (vnoise(px * 0.65) - 0.5) * 0.020;
    float edgeM = min(min(px.x, uResolution.x - px.x), min(px.y, uResolution.y - px.y));
    float frameOuter = (1.0 - smoothstep(0.0, 1.05, abs(edgeM - 10.0))) * 0.42;
    float frameInner = (1.0 - smoothstep(0.0, 0.85, abs(edgeM - 15.0))) * 0.22;
    float frameRule = max(frameOuter, frameInner);
    if (frameRule > inkDensity) {
      goldWeight = max(goldWeight, 0.85);
    }
    inkDensity = clamp(max(inkDensity, frameRule), 0.0, 1.0);

    // ------------------------------------------------------------------
    // 4. Warm Archival Beige + Brushed Aluminum + Champagne Gold + Forest Ink
    // ------------------------------------------------------------------
    vec3 warmBeigePaper = vec3(0.953, 0.929, 0.886) + tooth;
    vec3 aluminumBase   = vec3(0.910, 0.922, 0.938) + tooth * 0.42;
    vec3 silverGleam    = vec3(0.978, 0.984, 0.992);
    vec3 forestInk      = vec3(0.095, 0.125, 0.105);
    vec3 champagneGold  = vec3(0.70, 0.57, 0.34);

    vec3 metalPaper = mix(aluminumBase, silverGleam, specGlow);
    vec3 basePaper  = mix(warmBeigePaper, metalPaper, metalMix * 0.82);
    basePaper       = mix(basePaper, celTint + tooth * 0.35, celMix);
    vec3 activeInk  = mix(forestInk, champagneGold, clamp(goldWeight, 0.0, 1.0));

    vec3 finalCol = mix(basePaper, activeInk, inkDensity);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

// ---------------------------------------------------------------------------
// Engraving-Optimized 3D Lighting Material Factory (Pass 1)
// Outputs R = lit luminance (with shadows), G = crisp specular highlight, B = matClass
// (0.0 = botanical/organic, 0.5 = 304 INOX / brushed metal / Ball® glass, 1.0 = teak plinth)
// ---------------------------------------------------------------------------
function makeToneMaterial(opts = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(opts.albedo ?? 0xdcdcdc),
    roughness: opts.roughness ?? 0.52,
    metalness: opts.metalness ?? 0.0,
    normalMap: opts.normalMap ?? null,
    normalScale: new THREE.Vector2(opts.normalScale ?? 1.0, opts.normalScale ?? 1.0),
    bumpMap: opts.bumpMap ?? null,
    bumpScale: opts.bumpScale ?? 0.0,
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1.0,
    depthWrite: opts.depthWrite ?? !(opts.transparent ?? false),
  });

  const matClass = opts.isTable ? 1.0 : (opts.isMetal ? 0.5 : 0.0);
  const specBoost = opts.specBoost ?? 1.0;
  const fresnelBoost = opts.fresnelBoost ?? 0.0;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMatClass = { value: matClass };
    shader.uniforms.uSpecBoost = { value: specBoost };
    shader.uniforms.uFresnelBoost = { value: fresnelBoost };
    shader.fragmentShader =
      `uniform float uMatClass;\nuniform float uSpecBoost;\nuniform float uFresnelBoost;\n` +
      shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `
        #include <dithering_fragment>
        float litLum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        float specEst = clamp(pow(max(litLum - 0.52, 0.0) * 2.15, 1.8) * uSpecBoost, 0.0, 1.0);
        if (uFresnelBoost > 0.01) {
          float fr = pow(1.0 - abs(normalize(vNormal).z), 2.4) * uFresnelBoost;
          litLum = clamp(litLum * 0.65 + fr * 0.85, 0.0, 1.0);
          specEst = clamp(max(specEst, fr * 0.92), 0.0, 1.0);
        }
        gl_FragColor = vec4(clamp(litLum, 0.0, 1.0), specEst, uMatClass, gl_FragColor.a);
        `
      );
  };
  return mat;
}

// ---------------------------------------------------------------------------
// Procedural 3D Living Miami Coconut Palm & Hanging Coconut Cluster
// ---------------------------------------------------------------------------
function buildLivingPalmEnvironment(toneMatDark, toneMatMid, ndMat) {
  const palmRoot = new THREE.Group();
  const animatedFronds = [];
  const hangingClusters = [];

  function registerMesh(mesh, toneMat) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.toneMat = toneMat;
    mesh.userData.ndMat = ndMat;
    mesh.material = toneMat;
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
    frondGroup.add(registerMesh(new THREE.Mesh(rachisGeo, toneMatMid), toneMatMid));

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
    frondGroup.add(registerMesh(new THREE.Mesh(leafGeo, toneMatMid), toneMatMid));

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
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 22, 0.025, 10, false);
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
  palmRoot.add(registerMesh(new THREE.Mesh(trunkGeo, toneMatDark), toneMatDark));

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
  const nutGeo = new THREE.SphereGeometry(0.026, 16, 14);
  nutGeo.scale(0.92, 1.12, 0.92);
  const nutOffsets = [
    [-0.022, -0.020,  0.018],
    [ 0.024, -0.018,  0.020],
    [ 0.000, -0.036,  0.028],
    [-0.014, -0.044, -0.008],
    [ 0.022, -0.042, -0.006],
  ];
  for (const [nx, ny, nz] of nutOffsets) {
    const nMesh = registerMesh(new THREE.Mesh(nutGeo, toneMatMid), toneMatMid);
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
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.autoClear = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);

  const camera = new THREE.PerspectiveCamera(38, 4 / 5, 0.05, 6.5);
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

  // --- Studio Lighting Optimized for Copperplate Tonal Chiaroscuro ---
  scene.add(new THREE.HemisphereLight(0xf6f4ee, 0x262420, 0.62));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.75);
  keyLight.position.set(-0.95, 1.35, 0.88);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.25;
  keyLight.shadow.camera.far = 3.8;
  keyLight.shadow.camera.left = -0.68;
  keyLight.shadow.camera.right = 0.68;
  keyLight.shadow.camera.top = 0.65;
  keyLight.shadow.camera.bottom = -0.45;
  keyLight.shadow.bias = -0.00045;
  keyLight.shadow.normalBias = 0.0022;
  keyLight.shadow.radius = 2.6;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf5f5f5, 1.48);
  rimLight.position.set(0.85, 0.72, -1.05);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xeaeaea, 0.44);
  fillLight.position.set(0.95, 0.42, 0.95);
  scene.add(fillLight);

  // --- Offscreen Multi-Pass Render Targets ---
  const rtOpts = {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
  };
  const toneRT = new THREE.WebGLRenderTarget(512, 640, rtOpts);
  const ndRT = new THREE.WebGLRenderTarget(512, 640, rtOpts);

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMat = new THREE.ShaderMaterial({
    uniforms: {
      uToneTex: { value: toneRT.texture },
      uNormalDepthTex: { value: ndRT.texture },
      uResolution: { value: new THREE.Vector2(512, 640) },
      uTime: { value: 0 },
      uIntro: { value: reducedMotion ? 1.0 : 0.0 },
      uPaperMode: { value: 1.0 },
      uCamYaw: { value: 0.0 },
      uCamPitch: { value: 0.0 },
      uStyle: { value: 1.0 },
    },
    vertexShader: ENGRAVING_VERT,
    fragmentShader: ENGRAVING_FRAG,
    depthTest: false,
    depthWrite: false,
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

  // --- Shared Normal-Depth Material + Embossed Ball® Normal-Depth Material ---
  const texLoader = new THREE.TextureLoader();
  const ballEmbossNor = texLoader.load(BALL_NOR);
  ballEmbossNor.wrapS = THREE.ClampToEdgeWrapping;
  ballEmbossNor.wrapT = THREE.ClampToEdgeWrapping;
  ballEmbossNor.flipY = false;

  const ballEmbossBump = texLoader.load(BALL_BUMP);
  ballEmbossBump.wrapS = THREE.ClampToEdgeWrapping;
  ballEmbossBump.wrapT = THREE.ClampToEdgeWrapping;
  ballEmbossBump.flipY = false;

  const defaultNDMat = createNormalDepthMaterial(null, 1.0);
  const ballNDMat = createNormalDepthMaterial(ballEmbossNor, 2.45);

  // --- Sculpted Multi-Plank Teak Studio Plinth ---
  const teakMat = makeToneMaterial({ albedo: 0x9b9b9b, roughness: 0.78, isTable: true, specBoost: 0.25 });
  const plankGeo = new THREE.BoxGeometry(1.75, 0.042, 0.1178);
  for (let i = 0; i < 9; i++) {
    const plank = new THREE.Mesh(plankGeo, teakMat);
    plank.position.set(0, -0.021, -0.34 + 0.058 + i * 0.119);
    plank.receiveShadow = true;
    plank.userData.toneMat = teakMat;
    plank.userData.ndMat = defaultNDMat;
    scene.add(plank);
  }

  // --- Living 3D Coastal Palms + Hanging Coconut Cluster ---
  const palmDarkMat = makeToneMaterial({ albedo: 0x8a8a8a, roughness: 0.82, specBoost: 0.35, doubleSide: true });
  const palmMidMat = makeToneMaterial({ albedo: 0xbcbcbc, roughness: 0.68, specBoost: 0.55, doubleSide: true });
  const palmEnv = buildLivingPalmEnvironment(palmDarkMat, palmMidMat, defaultNDMat);
  scene.add(palmEnv.palmRoot);

  // --- Dynamic 3D Parabolic Coconut Water Pour Stream (Plate III) ---
  const streamMat = makeToneMaterial({ albedo: 0xfbfbfb, roughness: 0.08, specBoost: 1.85, fresnelBoost: 0.70 });
  const streamMesh = new THREE.Mesh(new THREE.BufferGeometry(), streamMat);
  streamMesh.visible = false;
  streamMesh.frustumCulled = false;
  streamMesh.renderOrder = 1;
  streamMesh.userData.toneMat = streamMat;
  streamMesh.userData.ndMat = defaultNDMat;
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

  // --- Load Sculpted 3D Assets (Studio Hero + Botanical Calyx + Conical Cork) ---
  const loader = new GLTFLoader();

  function registerLoadedMesh(obj, toneMat, ndMat = defaultNDMat) {
    obj.castShadow = true;
    obj.receiveShadow = true;
    obj.userData.toneMat = toneMat;
    obj.userData.ndMat = ndMat;
    obj.material = toneMat;
  }

  const cocoMat = makeToneMaterial({ albedo: 0xcacaca, roughness: 0.62, specBoost: 0.72 });
  const whiteMeatMat = makeToneMaterial({ albedo: 0xf4f2ec, roughness: 0.44, specBoost: 0.95 });
  const calyxMat = makeToneMaterial({ albedo: 0x90948e, roughness: 0.76, specBoost: 0.32 });
  const corkMat = makeToneMaterial({ albedo: 0xf7f4ec, roughness: 0.42, specBoost: 1.05 });
  const cavityMat = makeToneMaterial({ albedo: 0x161616, roughness: 0.96, specBoost: 0.04 });
  const inoxMat = makeToneMaterial({ albedo: 0xe8edf2, roughness: 0.18, metalness: 0.26, isMetal: true, specBoost: 1.65, fresnelBoost: 0.38 });
  const pitcherMat = makeToneMaterial({ albedo: 0xd8dee4, roughness: 0.26, metalness: 0.24, isMetal: true, specBoost: 1.45, fresnelBoost: 0.32 });
  const tinplateMat = makeToneMaterial({ albedo: 0xdbe0e5, roughness: 0.24, metalness: 0.22, isMetal: true, specBoost: 1.40, fresnelBoost: 0.28 });
  const ballGlassMat = makeToneMaterial({
    albedo: 0xeef3f6,
    roughness: 0.12,
    normalMap: ballEmbossNor,
    normalScale: 2.2,
    bumpMap: ballEmbossBump,
    bumpScale: 0.0026,
    isMetal: true,
    specBoost: 1.75,
    fresnelBoost: 0.95,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const glassTrimMat = makeToneMaterial({
    albedo: 0xf2f6f8,
    roughness: 0.12,
    isMetal: true,
    specBoost: 1.55,
    fresnelBoost: 0.85,
  });
  const liquidMat = makeToneMaterial({
    albedo: 0xe6e8e2,
    roughness: 0.22,
    specBoost: 1.20,
    fresnelBoost: 0.35,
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
      const n = obj.name;
      if (n.includes('Hero_Coconut_Body')) {
        const cm = makeToneMaterial({
          albedo: 0xc8c8c8,
          roughness: 0.64,
          normalMap: obj.material?.normalMap || null,
          normalScale: 1.15,
          specBoost: 0.78,
        });
        registerLoadedMesh(obj, cm);
      } else if (n.includes('Bore_WhiteMeatRim')) {
        registerLoadedMesh(obj, whiteMeatMat);
      } else if (n.includes('Bore_BoreCavity')) {
        registerLoadedMesh(obj, cavityMat);
      } else if (n.includes('BallJar_jar_glass')) {
        registerLoadedMesh(obj, ballGlassMat, ballNDMat);
        obj.castShadow = false;
        obj.renderOrder = 3;
      } else if (n.includes('BallJar_neck_thread') || n.includes('BallJar_flank_ticks')) {
        registerLoadedMesh(obj, glassTrimMat);
        obj.castShadow = false;
        obj.renderOrder = 3;
      } else if (n.includes('Ball_Jar_Liquid') || n.includes('Pitcher_Liquid')) {
        registerLoadedMesh(obj, liquidMat);
        obj.castShadow = false;
        obj.renderOrder = 1;
      } else if (n.includes('Condensation_Dew')) {
        obj.visible = false;
      } else if (n.includes('Pitcher_pitcher')) {
        registerLoadedMesh(obj, pitcherMat);
      } else if (n.includes('Furador_Rig')) {
        registerLoadedMesh(obj, inoxMat);
      } else if (n.includes('BallJar_lid') || n.includes('BallJar_knurl')) {
        registerLoadedMesh(obj, tinplateMat);
      } else {
        registerLoadedMesh(obj, cocoMat);
      }
    });

    if (calyxGltf) {
      rigs.calyx = calyxGltf.scene;
      rigs.calyx.traverse((o) => {
        if (!o.isMesh) return;
        if (o.name.includes('CutUnderside')) registerLoadedMesh(o, whiteMeatMat);
        else registerLoadedMesh(o, calyxMat);
      });
      scene.add(rigs.calyx);
    }

    if (corkGltf) {
      rigs.cork = corkGltf.scene;
      rigs.cork.traverse((o) => {
        if (o.isMesh) {
          registerLoadedMesh(o, corkMat);
          o.receiveShadow = false;
        }
      });
      scene.add(rigs.cork);
    }

    rigs.loaded = true;
    if (fallbackImg) fallbackImg.classList.remove('visible');
    window.__lnStageReady = true;
    evalSceneAtTime(st.masterTime, st.totalTime);
  }).catch((err) => {
    console.error('[SourceCoco 3D Engraving] Asset load error:', err);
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
        rigs.lid.position.y += 0.022 * Math.sin(u * Math.PI);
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
  // Dual-Pass Render Pipeline
  // ---------------------------------------------------------------------------
  function setPassMaterials(useND) {
    scene.traverse((obj) => {
      if (!obj.isMesh || !obj.userData.toneMat) return;
      obj.material = useND ? obj.userData.ndMat : obj.userData.toneMat;
    });
  }

  function renderFrame() {
    if (st.cw < 2 || st.ch < 2) return;

    // Pass 1: Shaded Lit Luminance + Shadow Map -> toneRT
    setPassMaterials(false);
    scene.background = new THREE.Color(0x000000);
    renderer.setClearColor(0x000000, 1.0);
    renderer.setRenderTarget(toneRT);
    renderer.clear();
    renderer.render(scene, camera);

    // Pass 2: View-Space Normal + Linear Depth -> ndRT (sky cleared to alpha = 1.0)
    setPassMaterials(true);
    scene.background = null;
    renderer.setClearColor(0x8080ff, 1.0);
    renderer.setRenderTarget(ndRT);
    renderer.clear();
    renderer.render(scene, camera);

    // Pass 3: Museum Copperplate Intaglio Engraving Composite -> Screen
    renderer.setRenderTarget(null);
    renderer.setClearColor(0xf3ede2, 1.0);
    postMat.uniforms.uToneTex.value = toneRT.texture;
    postMat.uniforms.uNormalDepthTex.value = ndRT.texture;
    postMat.uniforms.uTime.value = st.totalTime;
    postMat.uniforms.uIntro.value = st.intro;
    postMat.uniforms.uPaperMode.value = 1.0;
    postMat.uniforms.uCamYaw.value = Math.atan2(camera.position.x - camCur.target.x, camera.position.z - camCur.target.z);
    postMat.uniforms.uCamPitch.value = camera.position.y - camCur.target.y;
    renderer.render(postScene, postCam);

    st.framesRendered++;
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
      const camDt = Math.min(dt, 0.033);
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
    if (!st.ts) st.ts = now;
    const rawDt = Math.max(0, now - st.ts);
    const dt = Math.min(0.08, rawDt * 0.001);
    st.ts = now;

    if (rawDt > 0 && rawDt < 140) {
      st.fpsEst = lerp(st.fpsEst, 1000 / rawDt, 0.08);
    }

    if (!document.hidden && st.visible) {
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
    }

    requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------------------
  // Resize, UI Sync & Public API
  // ---------------------------------------------------------------------------
  function resize() {
    const rect = (stageEl || canvas).getBoundingClientRect();
    st.cw = Math.max(2, Math.round(rect.width));
    st.ch = Math.max(2, Math.round(rect.height));
    st.dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2.0);
    const rw = Math.round(st.cw * st.dpr);
    const rh = Math.round(st.ch * st.dpr);

    renderer.setPixelRatio(1);
    renderer.setSize(rw, rh, false);
    camera.aspect = st.cw / st.ch;
    camera.updateProjectionMatrix();

    toneRT.setSize(rw, rh);
    ndRT.setSize(rw, rh);
    postMat.uniforms.uResolution.value.set(rw, rh);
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
      el.classList.toggle('active', idx === stepIdx);
      el.classList.toggle('done', idx < stepIdx);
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
  }

  function setPaperMode() {
    st.paperMode = 1.0;
    postMat.uniforms.uPaperMode.value = 1.0;
  }

  function setRenderStyle(styleIndex) {
    const idx = clamp(Math.round(Number(styleIndex) || 0), 0, 5);
    postMat.uniforms.uStyle.value = idx;
    renderFrame();
    return idx;
  }

  if (typeof ResizeObserver !== 'undefined' && (stageEl || canvas)) {
    new ResizeObserver(resize).observe(stageEl || canvas);
  }
  window.addEventListener('resize', resize, { passive: true });

  if (typeof IntersectionObserver !== 'undefined' && (stageEl || canvas)) {
    new IntersectionObserver((entries) => {
      st.visible = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.02 }).observe(stageEl || canvas);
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
    pip.style.cursor = 'pointer';
    pip.setAttribute('role', 'button');
    pip.setAttribute('tabindex', '0');
    const trigger = () => goToStep(Number(pip.dataset.plateStep));
    pip.addEventListener('click', trigger);
    pip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); trigger(); }
    });
  });

  const getState = () => ({
    engine: 'threejs-webgl2-copperplate-engraving',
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
    renderStyle: Math.round(postMat.uniforms.uStyle.value),
    corkAttached: st.corkAttached,
    calyxPried: st.calyxPried,
    paperMode: 1.0,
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
  requestAnimationFrame(tick);
}
