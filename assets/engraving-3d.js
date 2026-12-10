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
  ['PLATE I · PALM GROVE', 'MIAMI HARVEST · 3D COPPERPLATE'],
  ['PLATE II · 304 STEEL BORE', 'CALYX PRY & CONICAL CORK'],
  ['PLATE III · BALL® GLASS', 'COLD GRAVITY POUR · 36°F'],
  ['PLATE IV · SEALED 36°F', '64 OZ GLASS · READY TO DISPATCH'],
];

const $ = (id) => document.getElementById(id);
const canvas = $('ln-stage-canvas');
const stageEl = $('ln-stage-frame') || canvas?.parentElement;
const plateNumEl = $('ln-plate-num');
const plateCapEl = $('ln-plate-caption');
const fallbackImg = $('ln-stage-fallback');
const polarityBtn = $('plate-polarity-btn');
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
// Camera Choreography Beats (4:5 Portrait Magazine Framing)
// ---------------------------------------------------------------------------
function getCameraBeat(step) {
  const beats = [
    // Plate I: Dramatic wide 3D coastal tableau — arching palms overhead, full studio ensemble cleanly framed below
    {
      pos: new THREE.Vector3(0.004, 0.272, 0.875),
      target: new THREE.Vector3(0.002, 0.122, -0.015),
      fov: 39,
      parX: 0.028,
      parY: 0.015,
    },
    // Plate II: Dramatic macro push-in on hero young coconut + live 304 steel furador bore & calyx pry
    {
      pos: new THREE.Vector3(-0.095, 0.258, 0.455),
      target: new THREE.Vector3(-0.155, 0.106, 0.015),
      fov: 36,
      parX: 0.016,
      parY: 0.010,
    },
    // Plate III: Intimate studio glide framing full tilted pitcher pouring gleaming stream into embossed Ball® jar
    {
      pos: new THREE.Vector3(0.072, 0.256, 0.525),
      target: new THREE.Vector3(0.096, 0.128, 0.006),
      fov: 36,
      parX: 0.018,
      parY: 0.010,
    },
    // Plate IV: Collector's hero still-life — sealed brim-full Ball® jar flanked by pitcher, bored coconut & furador
    {
      pos: new THREE.Vector3(0.002, 0.236, 0.785),
      target: new THREE.Vector3(0.002, 0.094, 0.006),
      fov: 37,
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
  uniform float uPaperMode; // 0.0 = Obsidian Nocturne Plate, 1.0 = Archival Ivory Paper
  uniform float uCamYaw;
  uniform float uCamPitch;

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
    float dist = abs(phase - 0.5) * 2.0; // 0 at line center, 1 at trough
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
    // Flat cumulus base cut
    float baseCut = -0.028 - q.y;
    return max(d, baseCut);
  }

  // Procedural Copperplate Ruled Sky, Sun, Drifting Clouds & Shimmering Biscayne Bay
  float evalBackdropInk(vec2 uv, vec2 px) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    // Subtle sky pan response to 3D camera yaw/pitch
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

      // Broken horizontal shimmer segments
      float segMask = smoothstep(0.22, 0.72, vnoise(vec2(skyUv.x * mix(16.0, 7.0, depthFrac) + uTime * 0.28, floor(waveY) * 1.37)));

      // Sun-glint reflection column directly under the sun (x ~ 0.73)
      float sunX = 0.735;
      float dxSun = abs(skyUv.x - sunX);
      float glintEnv = exp(-(dxSun * dxSun) / (2.0 * pow(mix(0.038, 0.135, depthFrac), 2.0)));
      float glintFlicker = 0.55 + 0.45 * sin(uTime * 2.8 + floor(waveY) * 2.7 + skyUv.x * 38.0);

      // Horizon crisp line
      float hLine = 1.0 - smoothstep(0.0, 1.4 / uResolution.y, abs(skyUv.y - horizon));

      // In ink density (0 = paper/light, 1 = dense ink): ocean has darker waves, bright sun glint
      float oceanInk = waveLine * segMask * mix(0.42, 0.58, depthFrac);
      oceanInk = mix(oceanInk, 0.06, glintEnv * glintFlicker * 0.85);
      return clamp(max(oceanInk, hLine * 0.68), 0.0, 0.85);
    }

    // 2. Upper Sky: Classic copperplate horizontal ruled lines parting cleanly around Sun & Clouds!
    vec2 pAsp = vec2(skyUv.x * aspect, skyUv.y);
    vec2 sunC = vec2(0.735 * aspect, 0.805);
    float dSun = length(pAsp - sunC);
    float sunR = 0.068;
    float haloR = 0.135;

    // Two drifting sculpted cumulus clouds
    float c1x = fract(0.22 + uTime * 0.0045) * 1.35 - 0.18;
    float c2x = fract(0.78 + uTime * 0.0032) * 1.35 - 0.18;
    float dC1 = cloudMask(pAsp, vec2(c1x * aspect, 0.855), 0.82);
    float dC2 = cloudMask(pAsp, vec2(c2x * aspect, 0.675), 0.68);
    float dCloud = min(dC1, dC2);

    // Ruled horizontal burin lines across sky (gentle atmospheric density gradient)
    float skyGrad = smoothstep(horizon, 0.98, skyUv.y);
    float ruleFreq = uResolution.y * 0.145;
    float ruleDuty = mix(0.14, 0.27, skyGrad);
    float skyRules = burinGrating(skyUv.y * ruleFreq, ruleDuty);

    // Part horizontal lines cleanly around sun corona and cloud silhouettes
    float partMask = smoothstep(haloR - 0.008, haloR + 0.008, dSun)
                   * smoothstep(-0.004, 0.006, dCloud);
    float inkVal = skyRules * partMask * mix(0.26, 0.44, skyGrad);

    // Radiant copperplate sun disk + alternating sunbeams
    float ang = atan(pAsp.y - sunC.y, pAsp.x - sunC.x) + uTime * 0.035;
    float rayWave = burinGrating(ang * (28.0 / TAU), 0.18);
    float rayOuter = mix(sunR + 0.026, haloR - 0.008, step(0.5, fract(ang * (14.0 / TAU))));
    float inRays = smoothstep(sunR + 0.008, sunR + 0.014, dSun)
                 * (1.0 - smoothstep(rayOuter - 0.006, rayOuter + 0.006, dSun));
    float sunRim1 = 1.0 - smoothstep(0.0018, 0.0042, abs(dSun - sunR));
    float sunRim2 = 1.0 - smoothstep(0.0012, 0.0032, abs(dSun - (sunR - 0.010)));
    inkVal = max(inkVal, rayWave * inRays * 0.56);
    inkVal = max(inkVal, sunRim1 * 0.82);
    inkVal = max(inkVal, sunRim2 * 0.42);

    // Crisp engraved cloud contour + delicate underside horizontal shadow hatching
    float cloudContour = 1.0 - smoothstep(0.0014, 0.0038, abs(dCloud));
    float cloudUnder = (1.0 - smoothstep(-0.002, 0.002, dCloud))
                     * smoothstep(-0.032, -0.004, dCloud)
                     * burinGrating(skyUv.y * ruleFreq * 1.15, 0.24) * 0.34;
    inkVal = max(inkVal, max(cloudContour * 0.64, cloudUnder));

    // 4 tiny gliding distant gulls across upper sky
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float gx = fract(0.32 + fi * 0.19 + uTime * (0.016 + fi * 0.003)) * 1.16 - 0.08;
      float gy = 0.72 + fi * 0.038 + sin(uTime * 1.2 + fi * 2.1) * 0.012;
      vec2 gp = (pAsp - vec2(gx * aspect, gy)) / (0.019 - fi * 0.002);
      float flap = sin(uTime * 4.5 + fi * 1.9) * 0.35;
      float wing = abs(gp.y - (abs(gp.x) * (0.28 + flap) - gp.x * gp.x * 0.35));
      float bird = (1.0 - smoothstep(0.06, 0.14, wing)) * (1.0 - smoothstep(0.85, 1.05, abs(gp.x)));
      inkVal = max(inkVal, bird * 0.76);
    }

    return clamp(inkVal, 0.0, 0.92);
  }

  void main() {
    vec2 px = vUv * uResolution;
    vec2 texel = 1.0 / uResolution;

    vec4 toneS = texture2D(uToneTex, vUv);
    vec4 ndC = texture2D(uNormalDepthTex, vUv);
    vec3 N = normalize(ndC.rgb * 2.0 - 1.0);
    float depth = ndC.a;

    // ------------------------------------------------------------------
    // 1. Scharr / Sobel 3x3 Silhouette & Sculptural Crease Edge Detection
    // ------------------------------------------------------------------
    vec4 ndTL = texture2D(uNormalDepthTex, vUv + texel * vec2(-1.0,  1.0));
    vec4 ndTC = texture2D(uNormalDepthTex, vUv + texel * vec2( 0.0,  1.0));
    vec4 ndTR = texture2D(uNormalDepthTex, vUv + texel * vec2( 1.0,  1.0));
    vec4 ndML = texture2D(uNormalDepthTex, vUv + texel * vec2(-1.0,  0.0));
    vec4 ndMR = texture2D(uNormalDepthTex, vUv + texel * vec2( 1.0,  0.0));
    vec4 ndBL = texture2D(uNormalDepthTex, vUv + texel * vec2(-1.0, -1.0));
    vec4 ndBC = texture2D(uNormalDepthTex, vUv + texel * vec2( 0.0, -1.0));
    vec4 ndBR = texture2D(uNormalDepthTex, vUv + texel * vec2( 1.0, -1.0));

    // Depth discontinuity -> primary silhouette contour
    float gxD = -ndTL.a - 2.0 * ndML.a - ndBL.a + ndTR.a + 2.0 * ndMR.a + ndBR.a;
    float gyD = -ndTL.a - 2.0 * ndTC.a - ndTR.a + ndBL.a + 2.0 * ndBC.a + ndBR.a;
    float dEdge = length(vec2(gxD, gyD));

    // Normal discontinuity -> internal sculptural creases, Ball® emboss relief, jar threads, flutes!
    vec3 gxN = -ndTL.rgb - 2.0 * ndML.rgb - ndBL.rgb + ndTR.rgb + 2.0 * ndMR.rgb + ndBR.rgb;
    vec3 gyN = -ndTL.rgb - 2.0 * ndTC.rgb - ndTR.rgb + ndBL.rgb + 2.0 * ndBC.rgb + ndBR.rgb;
    float nEdge = length(gxN) + length(gyN);

    // Directional upper-left burin weight modulation (thinner on sunlit rim, fuller on shadow edge)
    vec3 lightDir = normalize(vec3(-0.62, 0.65, 0.44));
    float ndl = dot(N, lightDir);
    float burinWeight = mix(1.22, 0.72, clamp(ndl * 0.5 + 0.5, 0.0, 1.0));

    float silInk = smoothstep(0.018, 0.068, dEdge * burinWeight);
    float creaseInk = smoothstep(0.36, 1.18, nEdge) * 0.86;
    float contourInk = clamp(max(silInk, creaseInk), 0.0, 1.0);

    // ------------------------------------------------------------------
    // 2. Tonal Copperplate Burin Hatching vs Ruled Sky Backdrop
    // ------------------------------------------------------------------
    float inkDensity = 0.0;

    if (depth >= 0.992) {
      // Sky & Biscayne Bay copperplate backdrop
      inkDensity = evalBackdropInk(vUv, px);
      // Allow crisp foreground silhouettes to overlap cleanly
      inkDensity = max(inkDensity, silInk * 0.92);
    } else {
      // Real 3D Lit Luminance from Pass 1 (toneS.r = diffuse+shadow, toneS.g = crisp specular)
      float lum = clamp(toneS.r, 0.0, 1.0);
      float spec = clamp(toneS.g, 0.0, 1.0);
      float isTable = toneS.b; // 1.0 on teak planks for horizontal ruled grain hatching

      // Curvature-warped coordinates so burin lines hug real 3D coconut, jar & steel roundness!
      vec2 warp = N.xy * 18.0;
      float organicWobble = (vnoise(px * 0.025) - 0.5) * 1.4;
      vec2 hp = px + warp + organicWobble;

      // Primary burin angle (horizontal woodgrain along teak planks: PI/2, sculptural 40-deg curves on 3D vessels!)
      float ang1 = mix(0.68, 1.5708, isTable);
      float ang2 = mix(-0.64, 1.18, isTable);
      float ang3 = 0.16;

      float c1 = (hp.x * cos(ang1) + hp.y * sin(ang1)) * mix(0.245, 0.235, isTable);
      float c2 = (hp.x * cos(ang2) + hp.y * sin(ang2)) * 0.235;
      float c3 = (hp.x * cos(ang3) + hp.y * sin(ang3)) * 0.305;

      // Progressive copperplate tonal value stack with luminous sunlit negative space
      float dark = pow(clamp(1.0 - lum, 0.0, 1.0), 1.22);

      // Layer 1: Fine sunlit mid-tone parallel engraving lines
      float duty1 = smoothstep(0.18, 0.76, dark) * 0.50;
      float h1 = burinGrating(c1, duty1) * smoothstep(0.14, 0.28, dark);

      // Layer 2: Sculpted crosshatching emerging smoothly in shadow hemisphere
      float duty2 = smoothstep(0.46, 0.90, dark) * 0.46;
      float h2 = burinGrating(c2, duty2) * smoothstep(0.42, 0.56, dark);

      // Layer 3: Deep velvet core-shadow third-angle etching
      float duty3 = smoothstep(0.72, 0.96, dark) * 0.44;
      float h3 = burinGrating(c3, duty3) * smoothstep(0.68, 0.80, dark);

      // Subtle micro-stipple transition right along the terminator edge
      float stippleGrid = burinGrating(hp.x * 0.34, 0.26) * burinGrating(hp.y * 0.34, 0.26);
      float stippleBand = smoothstep(0.08, 0.20, dark) * (1.0 - smoothstep(0.26, 0.44, dark));

      float hatch = max(max(h1 * 0.80, h2 * 0.86), h3 * 0.92);
      hatch = max(hatch, stippleGrid * stippleBand * 0.36);

      // Deepest core ambient occlusion fill so shadows have velvety copperplate richness
      float deepCore = smoothstep(0.86, 0.99, dark) * 0.72;
      inkDensity = max(hatch, deepCore);

      // Keep teak table subtly airy on Ivory Paper so hero vessels pop with museum contrast
      inkDensity *= mix(1.0, 0.68, isTable * (1.0 - contourInk * 0.6));

      // Crisp luminous specular highlights carve clean negative space (gleaming Ball® glass & 304 steel!)
      inkDensity *= (1.0 - smoothstep(0.32, 0.78, spec) * 0.90);

      // Combine with razor-sharp depth + normal contours
      inkDensity = clamp(max(inkDensity, contourInk * 0.96), 0.0, 1.0);
    }

    // ------------------------------------------------------------------
    // 3. Printmaker Proof-Pull Intro Sweep (2.1s smooth etching reveal on load)
    // ------------------------------------------------------------------
    float introNoise = vnoise(px * 0.018) * 0.14;
    float introFront = uIntro * 1.28 - (vUv.x * 0.45 + (1.0 - vUv.y) * 0.35 + introNoise);
    float introMask = smoothstep(-0.08, 0.16, introFront);
    inkDensity *= mix(1.0, introMask, step(uIntro, 0.999));

    // Subtle etching plate frame border + fine paper/metal tooth grain
    float tooth = (vnoise(px * 0.65) - 0.5) * 0.025;
    float edgeM = min(min(px.x, uResolution.x - px.x), min(px.y, uResolution.y - px.y));
    float frameRule = (1.0 - smoothstep(0.0, 1.1, abs(edgeM - 10.0))) * 0.28;
    inkDensity = clamp(max(inkDensity, frameRule), 0.0, 1.0);

    // ------------------------------------------------------------------
    // 4. Dual Polarity: Nocturne Obsidian Plate (Dark Mode) vs Archival Ivory Paper
    // ------------------------------------------------------------------
    vec3 ivoryPaper = vec3(0.969, 0.961, 0.941) + tooth;
    vec3 jetInk     = vec3(0.043, 0.043, 0.041);
    vec3 paperCol   = mix(ivoryPaper, jetInk, inkDensity);

    float darkPlateLum = 0.0;
    if (depth >= 0.992) {
      darkPlateLum = clamp(inkDensity * 0.78 + silInk * 0.92, 0.0, 1.0);
    } else {
      float lum = clamp(toneS.r, 0.0, 1.0);
      float spec = clamp(toneS.g, 0.0, 1.0);
      float isTable = toneS.b;

      vec2 warp = N.xy * 18.0;
      float wobble = (vnoise(px * 0.025) - 0.5) * 1.3;
      vec2 hp = px + warp + wobble;

      float ang1 = mix(0.68, 1.5708, isTable);
      float ang2 = mix(-0.64, 1.18, isTable);
      float c1 = (hp.x * cos(ang1) + hp.y * sin(ang1)) * mix(0.245, 0.235, isTable);
      float c2 = (hp.x * cos(ang2) + hp.y * sin(ang2)) * 0.235;

      float lightDuty1 = smoothstep(0.14, 0.88, lum) * 0.60;
      float lh1 = burinGrating(c1, lightDuty1) * smoothstep(0.12, 0.26, lum);
      float lightDuty2 = smoothstep(0.56, 0.96, lum) * 0.44;
      float lh2 = burinGrating(c2, lightDuty2) * smoothstep(0.52, 0.68, lum);

      float carved = max(lh1 * 0.84, lh2 * 0.70);
      carved = max(carved, smoothstep(0.36, 0.78, spec) * 0.94);
      float rim = pow(1.0 - abs(N.z), 3.0) * 0.42;
      carved = max(carved, rim);

      darkPlateLum = clamp(max(carved, contourInk * 0.95), 0.0, 1.0);
      darkPlateLum *= mix(1.0, 0.52, isTable * (1.0 - contourInk * 0.72));
    }

    darkPlateLum *= mix(1.0, introMask, step(uIntro, 0.999));
    darkPlateLum = clamp(max(darkPlateLum, frameRule), 0.0, 1.0);

    vec3 obsidianBg = vec3(0.031, 0.031, 0.031) + tooth * 0.4;
    vec3 ivoryInk   = vec3(0.957, 0.945, 0.918);
    vec3 darkCol    = mix(obsidianBg, ivoryInk, darkPlateLum);

    vec3 finalCol = mix(darkCol, paperCol, uPaperMode);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

// ---------------------------------------------------------------------------
// Engraving-Optimized 3D Lighting Material Factory (Pass 1)
// Outputs R = lit luminance (with shadows), G = crisp specular highlight, B = isTable flag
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
  });

  const isTable = opts.isTable ? 1.0 : 0.0;
  const specBoost = opts.specBoost ?? 1.0;
  const fresnelBoost = opts.fresnelBoost ?? 0.0;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uIsTable = { value: isTable };
    shader.uniforms.uSpecBoost = { value: specBoost };
    shader.uniforms.uFresnelBoost = { value: fresnelBoost };
    shader.fragmentShader =
      `uniform float uIsTable;\nuniform float uSpecBoost;\nuniform float uFresnelBoost;\n` +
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
        gl_FragColor = vec4(clamp(litLum, 0.0, 1.0), specEst, uIsTable, gl_FragColor.a);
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

    // Arched central rachis rib
    const rachisPts = [];
    for (let i = 0; i <= 10; i++) {
      const s = i / 10;
      rachisPts.push(new THREE.Vector3(0, Math.sin(s * Math.PI * 0.72) * len * 0.18 - s * s * droop, s * len));
    }
    const rachisCurve = new THREE.CatmullRomCurve3(rachisPts);
    const rachisGeo = new THREE.TubeGeometry(rachisCurve, 12, 0.0042, 5, false);
    frondGroup.add(registerMesh(new THREE.Mesh(rachisGeo, toneMatMid), toneMatMid));

    // Merged tapered 3D botanical pinnae (leaflets) along both sides of the rachis!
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

        // 5-vertex folded V-leaflet blade catching authentic 3D light!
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

  // --- 1. Sweeping Left Coastal Coconut Palm rising behind the left edge of the teak table ---
  const trunkPts = [
    new THREE.Vector3(-0.43, -0.06, -0.44),
    new THREE.Vector3(-0.37,  0.14, -0.42),
    new THREE.Vector3(-0.29,  0.31, -0.39),
    new THREE.Vector3(-0.18,  0.43, -0.35),
  ];
  const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
  const trunkGeo = new THREE.TubeGeometry(trunkCurve, 22, 0.025, 10, false);
  // Gently taper trunk radius + add organic annular bark ring ridges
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

  // Palm Crown Pivot at top of trunk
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

  // Hanging cluster of 5 young 3D coconuts nestled under the palm crown!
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

  // --- 2. Right Framing Overhead Canopy Fronds (casting subtle living shadows onto the Ball® jar!) ---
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
  };
  camera.position.copy(camCur.pos);
  camera.lookAt(camCur.target);

  // --- Studio Lighting Optimized for Dramatic Copperplate Tonal Chiaroscuro ---
  scene.add(new THREE.HemisphereLight(0xf6f4ee, 0x262420, 0.62));

  // Upper-left sculpted directional key sun (matches engraved light direction!)
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.75);
  keyLight.position.set(-0.95, 1.35, 0.88);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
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

  // Back-right rim kicker (carves crisp silver highlights on Ball® glass & brushed steel)
  const rimLight = new THREE.DirectionalLight(0xf5f5f5, 1.45);
  rimLight.position.set(0.85, 0.72, -1.05);
  scene.add(rimLight);

  // Subtle front-right bounce so dark shadow hemispheres retain legible crosshatch detail
  const fillLight = new THREE.DirectionalLight(0xeaeaea, 0.42);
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
  let toneRT = new THREE.WebGLRenderTarget(512, 640, rtOpts);
  let ndRT = new THREE.WebGLRenderTarget(512, 640, rtOpts);

  // Post-processing composite quad
  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMat = new THREE.ShaderMaterial({
    uniforms: {
      uToneTex: { value: toneRT.texture },
      uNormalDepthTex: { value: ndRT.texture },
      uResolution: { value: new THREE.Vector2(512, 640) },
      uTime: { value: 0 },
      uIntro: { value: reducedMotion ? 1.0 : 0.0 },
      uPaperMode: { value: 0.0 }, // 0 = Obsidian Nocturne Plate, 1 = Archival Ivory Paper
      uCamYaw: { value: 0.0 },
      uCamPitch: { value: 0.0 },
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
  const ballNDMat = createNormalDepthMaterial(ballEmbossNor, 2.35);

  // --- Sculpted Multi-Plank Teak Studio Plinth ---
  const teakMat = makeToneMaterial({ albedo: 0x9b9b9b, roughness: 0.78, isTable: true, specBoost: 0.25 });
  const plankGeo = new THREE.BoxGeometry(1.75, 0.042, 0.116);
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
  const streamMat = makeToneMaterial({ albedo: 0xf8f8f8, roughness: 0.10, specBoost: 1.75, fresnelBoost: 0.65 });
  const streamMesh = new THREE.Mesh(new THREE.BufferGeometry(), streamMat);
  streamMesh.visible = false;
  streamMesh.frustumCulled = false;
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
      lerp(startW.x, endW.x, 0.62),
      startW.y + 0.003,
      lerp(startW.z, endW.z, 0.62)
    );
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      const mu = 1 - u;
      const x = mu * mu * startW.x + 2 * mu * u * ctrl.x + u * u * endW.x + Math.sin(u * 14 - t * 14) * 0.0014 * u;
      const y = mu * mu * startW.y + 2 * mu * u * ctrl.y + u * u * endW.y;
      const z = mu * mu * startW.z + 2 * mu * u * ctrl.z + u * u * endW.z + Math.cos(u * 12 - t * 12) * 0.0011 * u;
      pts.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const radius = 0.0056 * clamp(intensity, 0.25, 1.15);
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
    boreRim: null,
    boreCavity: null,
    calyx: null,
    cork: null,
    furador: null,
    furadorRestPos: new THREE.Vector3(),
    furadorRestQuat: new THREE.Quaternion(),
    pitcher: null,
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
  const trackedMeshes = [];

  function registerLoadedMesh(obj, toneMat, ndMat = defaultNDMat) {
    obj.castShadow = true;
    obj.receiveShadow = true;
    obj.userData.toneMat = toneMat;
    obj.userData.ndMat = ndMat;
    obj.material = toneMat;
    trackedMeshes.push(obj);
  }

  const cocoMat = makeToneMaterial({ albedo: 0xcacaca, roughness: 0.62, specBoost: 0.72 });
  const coirMat = makeToneMaterial({ albedo: 0x8e8e8e, roughness: 0.88, specBoost: 0.25 });
  const cavityMat = makeToneMaterial({ albedo: 0x181818, roughness: 0.96, specBoost: 0.05 });
  const inoxMat = makeToneMaterial({ albedo: 0xe6e6e6, roughness: 0.20, metalness: 0.25, specBoost: 1.55, fresnelBoost: 0.35 });
  const pitcherMat = makeToneMaterial({ albedo: 0xd4d4d4, roughness: 0.28, metalness: 0.22, specBoost: 1.35, fresnelBoost: 0.28 });
  const tinplateMat = makeToneMaterial({ albedo: 0xd8d8d8, roughness: 0.26, metalness: 0.20, specBoost: 1.32 });
  const ballGlassMat = makeToneMaterial({
    albedo: 0xe8e8e8,
    roughness: 0.14,
    normalMap: ballEmbossNor,
    normalScale: 2.1,
    bumpMap: ballEmbossBump,
    bumpScale: 0.0025,
    specBoost: 1.65,
    fresnelBoost: 0.92,
    transparent: true,
    opacity: 0.88,
  });
  const glassTrimMat = makeToneMaterial({
    albedo: 0xf0f0f0,
    roughness: 0.12,
    specBoost: 1.5,
    fresnelBoost: 0.85,
  });
  const liquidMat = makeToneMaterial({
    albedo: 0xe2e2e2,
    roughness: 0.24,
    specBoost: 1.15,
    fresnelBoost: 0.30,
  });
  const dewMat = makeToneMaterial({ albedo: 0xffffff, roughness: 0.08, specBoost: 1.8 });

  Promise.all([
    loader.loadAsync(HERO_GLB),
    loader.loadAsync(CALYX_GLB).catch(() => null),
    loader.loadAsync(CORK_GLB).catch(() => null),
  ]).then(([heroGltf, calyxGltf, corkGltf]) => {
    const root = heroGltf.scene;
    scene.add(root);

    root.traverse((obj) => {
      if (obj.name === 'Hero_Coconut_Rig') rigs.coco = obj;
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
        registerLoadedMesh(obj, coirMat);
      } else if (n.includes('Bore_BoreCavity')) {
        registerLoadedMesh(obj, cavityMat);
      } else if (n.includes('BallJar_jar_glass')) {
        registerLoadedMesh(obj, ballGlassMat, ballNDMat);
        obj.castShadow = false;
      } else if (n.includes('BallJar_neck_thread') || n.includes('BallJar_flank_ticks')) {
        registerLoadedMesh(obj, glassTrimMat);
        obj.castShadow = false;
      } else if (n.includes('Ball_Jar_Liquid') || n.includes('Pitcher_Liquid')) {
        registerLoadedMesh(obj, liquidMat);
        obj.castShadow = false;
      } else if (n.includes('Condensation_Dew')) {
        // Keep engraved brushed steel & embossed Ball® glass razor-clean without speckled white noise dots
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

    // Attach sculpted 3D botanical calyx crown
    if (calyxGltf) {
      rigs.calyx = calyxGltf.scene;
      rigs.calyx.traverse((o) => {
        if (o.isMesh) registerLoadedMesh(o, coirMat);
      });
      scene.add(rigs.calyx);
    }

    // Attach sculpted 3D conical coconut cork plug
    if (corkGltf) {
      rigs.cork = corkGltf.scene;
      rigs.cork.traverse((o) => {
        if (o.isMesh) registerLoadedMesh(o, coirMat);
      });
      scene.add(rigs.cork);
    }

    rigs.loaded = true;
    if (fallbackImg) fallbackImg.classList.remove('visible');
    window.__lnStageReady = true;
  }).catch((err) => {
    console.error('[SourceCoco 3D Engraving] Asset load error:', err);
  });

  // ---------------------------------------------------------------------------
  // Live 60fps 3D Ritual Kinematics (Plates I, II, III, IV)
  // ---------------------------------------------------------------------------
  const st = {
    step: 0,
    stepTime: 0,
    totalTime: 0,
    intro: reducedMotion ? 1.0 : 0.0,
    paperMode: 0.0,
    paperTarget: 0.0,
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

  const tmpQuatA = new THREE.Quaternion();
  const tmpQuatB = new THREE.Quaternion();
  const tmpEuler = new THREE.Euler();
  const tmpVec = new THREE.Vector3();

  function updateChoreography(step, stepT, totalT) {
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

    if (!rigs.loaded) return;

    // Default clean studio rest positions
    const cocoPos = rigs.coco ? rigs.coco.position : new THREE.Vector3(-0.155, 0, 0.015);
    const crownWorldY = 0.135;

    // Default resting lid neatly beside the jar (flipped open on teak table) for Plates I–III
    const lidOpenPos = new THREE.Vector3(0.242, 0.016, -0.042);
    const lidOpenQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0.25, 0));

    // Reset defaults
    if (rigs.furador) {
      rigs.furador.position.copy(rigs.furadorRestPos);
      rigs.furador.quaternion.copy(rigs.furadorRestQuat);
    }
    if (rigs.pitcher) {
      rigs.pitcher.position.copy(rigs.pitcherRestPos);
      rigs.pitcher.quaternion.copy(rigs.pitcherRestQuat);
    }
    if (rigs.lid) {
      rigs.lid.position.copy(lidOpenPos);
      rigs.lid.quaternion.copy(lidOpenQuat);
    }
    if (rigs.jarLiquid) {
      rigs.jarLiquid.visible = true;
      rigs.jarLiquid.scale.set(1, 0.32, 1);
    }
    if (rigs.boreRim) rigs.boreRim.visible = false;
    if (rigs.boreCavity) rigs.boreCavity.visible = false;
    if (rigs.cork) rigs.cork.visible = false;
    if (rigs.calyx) {
      rigs.calyx.visible = true;
      rigs.calyx.position.set(cocoPos.x, crownWorldY, cocoPos.z);
      rigs.calyx.rotation.set(0, 0.25, 0);
    }
    streamMesh.visible = false;

    // --- PLATE I (Step 0): Living Coastal Harvest Tableau ---
    if (step === 0) {
      if (rigs.jarLiquid) {
        rigs.jarLiquid.scale.set(1, 0.34 + 0.025 * Math.sin(totalT * 0.9), 1);
      }
      return;
    }

    // --- PLATE II (Step 1): Live 60fps 304 INOX Calyx Pry -> Bore Twist -> Conical Cork Lift ---
    if (step === 1) {
      const cycle = reducedMotion ? 0.80 : (stepT % 7.4) / 7.4;
      const uprightQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.2, 0));
      const pryStartQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.15, 0.2, -0.52));
      const pryEndQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.08, 0.2, 0.24));

      if (cycle < 0.16) {
        // Furador lifts smoothly off teak table to calyx crown edge
        const u = easeInOutCubic(cycle / 0.16);
        rigs.furador.position.lerpVectors(rigs.furadorRestPos, new THREE.Vector3(cocoPos.x - 0.018, crownWorldY + 0.010, cocoPos.z + 0.008), u);
        rigs.furador.quaternion.slerpQuaternions(rigs.furadorRestQuat, pryStartQuat, u);
      } else if (cycle < 0.30) {
        // Crisp sideways pry pops botanical calyx cleanly off onto teak!
        const u = easeInOutCubic((cycle - 0.16) / 0.14);
        rigs.furador.position.lerpVectors(
          new THREE.Vector3(cocoPos.x - 0.018, crownWorldY + 0.010, cocoPos.z + 0.008),
          new THREE.Vector3(cocoPos.x + 0.016, crownWorldY + 0.022, cocoPos.z + 0.004),
          u
        );
        rigs.furador.quaternion.slerpQuaternions(pryStartQuat, pryEndQuat, u);
        if (rigs.calyx) {
          rigs.calyx.position.set(
            lerp(cocoPos.x, cocoPos.x - 0.095, u),
            lerp(crownWorldY, 0.012, u * u) + Math.sin(u * Math.PI) * 0.048,
            lerp(cocoPos.z, cocoPos.z + 0.045, u)
          );
          rigs.calyx.rotation.set(u * 2.6, 0.25 + u * 1.4, u * 2.9);
        }
      } else if (cycle < 0.56) {
        // Center vertically over bare crown & twist smoothly downward boring in!
        const u = (cycle - 0.30) / 0.26;
        const align = smoothstep(0.0, 0.28, u);
        const press = easeInOutCubic(clamp((u - 0.22) / 0.78, 0, 1));
        if (rigs.calyx) {
          rigs.calyx.position.set(cocoPos.x - 0.095, 0.012, cocoPos.z + 0.045);
          rigs.calyx.rotation.set(2.6, 1.65, 2.9);
        }
        rigs.furador.position.set(
          lerp(cocoPos.x + 0.016, cocoPos.x, align),
          lerp(crownWorldY + 0.022, crownWorldY - 0.042, press),
          lerp(cocoPos.z + 0.004, cocoPos.z, align)
        );
        tmpQuatA.slerpQuaternions(pryEndQuat, uprightQuat, align);
        tmpQuatB.setFromEuler(tmpEuler.set(0, press * Math.PI * 2.5, 0));
        rigs.furador.quaternion.copy(tmpQuatA).multiply(tmpQuatB);
        if (press > 0.25) {
          if (rigs.boreRim) rigs.boreRim.visible = true;
          if (rigs.boreCavity) rigs.boreCavity.visible = true;
        }
      } else if (cycle < 0.78) {
        // Withdraw smoothly upward carrying the conical coconut cork plug!
        const u = easeInOutCubic((cycle - 0.56) / 0.22);
        if (rigs.calyx) {
          rigs.calyx.position.set(cocoPos.x - 0.095, 0.012, cocoPos.z + 0.045);
          rigs.calyx.rotation.set(2.6, 1.65, 2.9);
        }
        if (rigs.boreRim) rigs.boreRim.visible = true;
        if (rigs.boreCavity) rigs.boreCavity.visible = true;
        const tipY = lerp(crownWorldY - 0.042, crownWorldY + 0.068, u);
        rigs.furador.position.set(cocoPos.x + u * 0.025, tipY, cocoPos.z);
        rigs.furador.quaternion.setFromEuler(tmpEuler.set(0, 0.2 + (1 - u) * 0.8, -u * 0.18));
        if (rigs.cork) {
          rigs.cork.visible = true;
          rigs.cork.position.set(rigs.furador.position.x, tipY - 0.004, cocoPos.z);
          rigs.cork.quaternion.copy(rigs.furador.quaternion);
        }
      } else {
        // Hold crisp showcase on freshly bored coconut + resting furador & conical cork
        const u = easeInOutCubic(clamp((cycle - 0.78) / 0.14, 0, 1));
        if (rigs.calyx) {
          rigs.calyx.position.set(cocoPos.x - 0.095, 0.012, cocoPos.z + 0.045);
          rigs.calyx.rotation.set(2.6, 1.65, 2.9);
        }
        if (rigs.boreRim) rigs.boreRim.visible = true;
        if (rigs.boreCavity) rigs.boreCavity.visible = true;
        rigs.furador.position.lerpVectors(new THREE.Vector3(cocoPos.x + 0.025, crownWorldY + 0.068, cocoPos.z), rigs.furadorRestPos, u);
        rigs.furador.quaternion.slerpQuaternions(
          new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.2, -0.18)),
          rigs.furadorRestQuat,
          u
        );
        if (rigs.cork) {
          rigs.cork.visible = true;
          rigs.cork.position.set(
            lerp(cocoPos.x + 0.025, cocoPos.x + 0.078, u),
            lerp(crownWorldY + 0.064, 0.010, u),
            lerp(cocoPos.z, cocoPos.z + 0.042, u)
          );
          rigs.cork.rotation.set(u * 1.48, 0.4, u * 0.35);
        }
      }
      return;
    }

    // --- PLATE III (Step 2): Live 60fps Cold Gravity Pour into Embossed Ball® Glass Jar ---
    if (step === 2) {
      if (rigs.calyx) {
        rigs.calyx.position.set(cocoPos.x - 0.095, 0.012, cocoPos.z + 0.045);
        rigs.calyx.rotation.set(2.6, 1.65, 2.9);
      }
      if (rigs.boreRim) rigs.boreRim.visible = true;
      if (rigs.boreCavity) rigs.boreCavity.visible = true;
      if (rigs.cork) {
        rigs.cork.visible = true;
        rigs.cork.position.set(cocoPos.x + 0.078, 0.010, cocoPos.z + 0.042);
        rigs.cork.rotation.set(1.48, 0.4, 0.35);
      }

      const cycle = reducedMotion ? 0.52 : (stepT % 6.6) / 6.6;
      const lift = smoothstep(0.0, 0.14, cycle) * (1 - smoothstep(0.86, 0.98, cycle));
      const pouring = smoothstep(0.10, 0.18, cycle) * (1 - smoothstep(0.82, 0.89, cycle));
      const fillRamp = smoothstep(0.12, 0.84, cycle);
      const resetDip = smoothstep(0.92, 1.0, cycle);
      const fillLevel = lerp(0.18, 0.96, fillRamp) * (1 - resetDip * 0.80) + 0.18 * resetDip;

      if (rigs.pitcher) {
        const pourPos = new THREE.Vector3(0.036, 0.194, 0.010);
        rigs.pitcher.position.lerpVectors(rigs.pitcherRestPos, pourPos, lift);
        const tiltQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.0, -0.74));
        rigs.pitcher.quaternion.slerpQuaternions(rigs.pitcherRestQuat, tiltQuat, lift);
        rigs.pitcher.updateMatrixWorld(true);

        // Compute exact world spout tip -> center of Ball® jar rising liquid meniscus!
        const spoutWorld = tmpVec.set(0.058, 0.144, 0).applyMatrix4(rigs.pitcher.matrixWorld);
        const meniscusY = lerp(0.025, 0.116, fillLevel);
        const jarCenter = new THREE.Vector3(0.155, meniscusY, 0.010);
        updatePourStream(spoutWorld, jarCenter, totalT, pouring * 1.35);
      }

      if (rigs.jarLiquid) {
        rigs.jarLiquid.scale.set(1, fillLevel, 1);
      }
      return;
    }

    // --- PLATE IV (Step 3): Sealed 36°F Ball® Glass Hero — Lid Threads & Locks Flush! ---
    if (rigs.calyx) {
      rigs.calyx.position.set(cocoPos.x - 0.095, 0.012, cocoPos.z + 0.045);
      rigs.calyx.rotation.set(2.6, 1.65, 2.9);
    }
    if (rigs.boreRim) rigs.boreRim.visible = true;
    if (rigs.boreCavity) rigs.boreCavity.visible = true;
    if (rigs.cork) {
      rigs.cork.visible = true;
      rigs.cork.position.set(cocoPos.x + 0.078, 0.010, cocoPos.z + 0.042);
      rigs.cork.rotation.set(1.48, 0.4, 0.35);
    }
    if (rigs.jarLiquid) {
      rigs.jarLiquid.scale.set(1, 0.96, 1);
    }
    if (rigs.lid) {
      const p = reducedMotion ? 1.0 : easeOutCubic(clamp(stepT / 1.05, 0, 1));
      const hoverPos = new THREE.Vector3(rigs.lidRestPos.x, rigs.lidRestPos.y + 0.048, rigs.lidRestPos.z);
      if (p < 0.40) {
        const u = easeInOutCubic(p / 0.40);
        rigs.lid.position.lerpVectors(lidOpenPos, hoverPos, u);
        rigs.lid.quaternion.slerpQuaternions(lidOpenQuat, rigs.lidRestQuat, u);
      } else {
        const u = easeInOutCubic((p - 0.40) / 0.60);
        rigs.lid.position.lerpVectors(hoverPos, rigs.lidRestPos, u);
        tmpQuatA.setFromEuler(tmpEuler.set(0, (1 - u) * Math.PI * 1.4, 0));
        rigs.lid.quaternion.copy(rigs.lidRestQuat).multiply(tmpQuatA);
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
    renderer.setRenderTarget(toneRT);
    renderer.clear();
    renderer.render(scene, camera);

    // Pass 2: View-Space Normal + Linear Depth -> ndRT (sky cleared to alpha = 1.0)
    setPassMaterials(true);
    renderer.setClearColor(0x8080ff, 1.0);
    renderer.setRenderTarget(ndRT);
    renderer.clear();
    renderer.render(scene, camera);

    // Pass 3: Museum Copperplate Intaglio Engraving Composite -> Screen
    renderer.setRenderTarget(null);
    postMat.uniforms.uToneTex.value = toneRT.texture;
    postMat.uniforms.uNormalDepthTex.value = ndRT.texture;
    postMat.uniforms.uTime.value = st.totalTime;
    postMat.uniforms.uIntro.value = st.intro;
    postMat.uniforms.uPaperMode.value = st.paperMode;
    postMat.uniforms.uCamYaw.value = Math.atan2(camera.position.x - camCur.target.x, camera.position.z - camCur.target.z);
    postMat.uniforms.uCamPitch.value = camera.position.y - camCur.target.y;
    renderer.render(postScene, postCam);

    st.framesRendered++;
  }

  function tick(now) {
    if (!st.ts) st.ts = now;
    const rawDt = Math.max(0, now - st.ts);
    const dt = Math.min(0.05, rawDt * 0.001);
    st.ts = now;

    if (rawDt > 0 && rawDt < 140) {
      st.fpsEst = lerp(st.fpsEst, 1000 / rawDt, 0.08);
    }

    if (!document.hidden && st.visible) {
      if (!reducedMotion) {
        st.totalTime += dt;
        st.stepTime += dt;
        if (rigs.loaded && st.intro < 1.0) {
          st.intro = Math.min(1.0, st.intro + dt / 2.15);
        }
      } else if (rigs.loaded) {
        st.intro = 1.0;
      }

      // Smooth plate polarity transition (Obsidian <-> Archival Ivory Paper)
      const polDamp = 1 - Math.exp(-8.5 * dt);
      st.paperMode += (st.paperTarget - st.paperMode) * polDamp;

      // Critically damped pointer parallax
      const pDamp = 1 - Math.exp(-6.2 * dt);
      st.px += (st.tx - st.px) * pDamp;
      st.py += (st.ty - st.py) * pDamp;

      // Silky critically damped 3D camera glide between checkout plates
      const beat = getCameraBeat(st.step);
      const cDamp = 1 - Math.exp(-3.4 * dt);
      camCur.pos.lerp(beat.pos, cDamp);
      camCur.target.lerp(beat.target, cDamp);
      camCur.fov = lerp(camCur.fov, beat.fov, cDamp);

      const breathX = reducedMotion ? 0 : Math.sin(st.totalTime * 0.45) * 0.007;
      const breathY = reducedMotion ? 0 : Math.cos(st.totalTime * 0.32) * 0.004;
      const orbitDrift = (!reducedMotion && st.step === 3) ? Math.sin(st.totalTime * 0.35) * 0.032 : 0;

      camera.position.set(
        camCur.pos.x + st.px * beat.parX + breathX + orbitDrift,
        camCur.pos.y - st.py * beat.parY + breathY,
        camCur.pos.z
      );
      if (Math.abs(camera.fov - camCur.fov) > 0.01) {
        camera.fov = camCur.fov;
        camera.updateProjectionMatrix();
      }
      camera.lookAt(camCur.target);

      updateChoreography(st.step, st.stepTime, st.totalTime);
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
      const b = getCameraBeat(s);
      camCur.pos.copy(b.pos);
      camCur.target.copy(b.target);
      camCur.fov = b.fov;
      camera.position.copy(b.pos);
      camera.fov = b.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(b.target);
      updateChoreography(s, 0, st.totalTime);
      renderFrame();
    }
  }

  function setPaperMode(isPaper) {
    st.paperTarget = isPaper ? 1.0 : 0.0;
    if (polarityBtn) {
      polarityBtn.setAttribute('aria-pressed', String(Boolean(isPaper)));
      polarityBtn.textContent = isPaper ? 'OBSIDIAN' : 'IVORY PLATE';
    }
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

  if (polarityBtn) {
    polarityBtn.addEventListener('click', () => setPaperMode(st.paperTarget < 0.5));
  }

  const getState = () => ({
    engine: 'threejs-webgl2-copperplate-engraving',
    ready: rigs.loaded,
    frame0Loaded: rigs.loaded,
    sequenceLoaded: rigs.loaded,
    currentStep: st.step,
    introProgress: +st.intro.toFixed(3),
    paperMode: +(st.paperMode).toFixed(2),
    fps: Math.round(st.fpsEst),
    framesRendered: st.framesRendered,
    plate: st.plate,
    caption: st.caption,
    canvasWidth: canvas.width,
    canvasHeight: canvas.height,
    fallbackUsed: false,
  });

  window.SourceCocoStage = { goToStep, setPaperMode, getState };
  window.__lnStageReady = false;
  window.__lnStageState = getState;

  resize();
  syncPips(0);
  syncCaption(0);
  if (typeof window.__sourceCocoStep === 'number') goToStep(window.__sourceCocoStep);
  requestAnimationFrame(tick);
}
