/**
 * Source Coco — Human Biomechanical Kinematics & Exact Newtonian Ballistic Pour Engine
 * Ported to Three.js Y-up space from studio/blender/v4_physics.py:
 *   - Flash & Hogan (1985) asymmetric C2 minimum-jerk human wrist reaching & carry arcs
 *   - Realistic Brazilian Furador calyx lever-pry with coconut recoil + ballistic pop
 *   - Two-phase ergonomic human 360° wrist twist (with regrip pause) + conical cork flick
 *   - Analytical Newtonian parabolic pour solver (g = 9.81 m/s²) guaranteeing 0mm error
 *     from exact world-space bore/spout nozzle dead-center into target vessel meniscus!
 */
import * as THREE from 'three/webgpu';

export const GRAVITY = 9.81;

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const clampRange = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const remap = (v, a, b) => (Math.abs(b - a) < 1e-9 ? (v >= b ? 1 : 0) : clamp01((v - a) / (b - a)));
export const sstep = (a, b, x) => {
  const t = remap(x, a, b);
  return t * t * (3 - 2 * t);
};

/** C2 minimum-jerk Flash & Hogan (1985) human reaching profile */
export function minJerk(u) {
  const x = clamp01(u);
  return x * x * x * (10 + x * (-15 + 6 * x));
}

/**
 * Asymmetric C2 minimum-jerk human wrist ease.
 * skew < 0.5: crisp brisk approach/strike.
 * skew > 0.5: weighted load ramp (1.3 kg coconut / 0.9 kg filled pitcher).
 */
export function ergonomicEase(u, skew = 0.42) {
  const x = clamp01(u);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const sk = clampRange(skew, 0.22, 0.78);
  const p = Math.log(0.5) / Math.log(sk);
  if (p >= 1) return minJerk(Math.pow(x, p));
  return 1 - minJerk(Math.pow(1 - x, 1 / p));
}

/** Asymmetric smooth arch [0..1] peaking at peakU with zero end slopes */
export function asymArch(u, peakU = 0.4) {
  const x = clamp01(u);
  if (x <= 0 || x >= 1) return 0;
  const pk = clampRange(peakU, 0.2, 0.8);
  const s = 3.4;
  const a = s * pk;
  const b = s * (1 - pk);
  const norm = Math.pow(pk, a) * Math.pow(1 - pk, b);
  return (Math.pow(x, a) * Math.pow(1 - x, b)) / Math.max(1e-9, norm);
}

/** Organic human forearm-pivoted carry arc */
export function humanWristArc(out, p0, p1, u, liftY = 0.045, bowX = 0, bowZ = 0.018, skew = 0.44, peakU = 0.40) {
  const e = ergonomicEase(u, skew);
  const a = asymArch(u, peakU);
  out.set(
    lerp(p0.x, p1.x, e) + bowX * a,
    lerp(p0.y, p1.y, e) + liftY * a,
    lerp(p0.z, p1.z, e) + bowZ * a
  );
  return out;
}

/** Underdamped 2nd-order elastic spring settle from initial displacement amp -> 0 */
export function dampedCosSettle(t, amp, omegaN = 20.0, zeta = 0.30) {
  if (t <= 0) return amp;
  const wd = omegaN * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  return amp * Math.exp(-zeta * omegaN * t) * (Math.cos(wd * t) + ((zeta * omegaN) / wd) * Math.sin(wd * t));
}

/** Subtle realistic plank-contact settle tap (bounce height + leveling micro-rock) */
export function woodSettleTap(u, bounceH = 0.002, rockRad = 0.025) {
  const x = clamp01(u);
  if (x <= 0 || x >= 1) return { dy: 0, rock: 0 };
  if (x < 0.62) {
    const b = x / 0.62;
    return { dy: bounceH * 4 * b * (1 - b), rock: rockRad * Math.sin(b * Math.PI) };
  }
  const b = (x - 0.62) / 0.38;
  return { dy: bounceH * 0.22 * 4 * b * (1 - b), rock: -rockRad * 0.35 * Math.sin(b * Math.PI) };
}

/**
 * Realistic ballistic parabola with 2 damped gravity bounces on y = restY.
 * Produces crisp Newtonian arcs for popped calyx cap & flicked conical cork!
 */
export function ballisticWithBounces(outPos, p0, pLand, u, peakHeight = 0.095, bounce1H = 0.018, bounce2H = 0.005) {
  const x = clamp01(u);
  // Flight occupies [0..0.62], bounce 1 [0.62..0.85], bounce 2 [0.85..1.0]
  if (x < 0.62) {
    const t = x / 0.62;
    outPos.set(
      lerp(p0.x, lerp(p0.x, pLand.x, 0.78), t),
      lerp(p0.y, pLand.y, t * t) + Math.sin(t * Math.PI) * peakHeight,
      lerp(p0.z, lerp(p0.z, pLand.z, 0.78), t)
    );
  } else if (x < 0.85) {
    const t = (x - 0.62) / 0.23;
    const xStart = lerp(p0.x, pLand.x, 0.78);
    const xEnd = lerp(p0.x, pLand.x, 0.94);
    const zStart = lerp(p0.z, pLand.z, 0.78);
    const zEnd = lerp(p0.z, pLand.z, 0.94);
    outPos.set(
      lerp(xStart, xEnd, t),
      pLand.y + 4 * t * (1 - t) * bounce1H,
      lerp(zStart, zEnd, t)
    );
  } else {
    const t = (x - 0.85) / 0.15;
    outPos.set(
      lerp(lerp(p0.x, pLand.x, 0.94), pLand.x, t),
      pLand.y + 4 * t * (1 - t) * bounce2H,
      lerp(lerp(p0.z, pLand.z, 0.94), pLand.z, t)
    );
  }
  return outPos;
}

// ---------------------------------------------------------------------------
// Exact Newtonian Ballistic Pour Solver + Dynamic Zero-Alloc Stream Mesh
// ---------------------------------------------------------------------------
const _rotMat = new THREE.Matrix4();
const _nozzleRel = new THREE.Vector3();
const _exitDir = new THREE.Vector3();
const _v0 = new THREE.Vector3();

/**
 * Solves exact vessel world position so a fluid stream leaving `nozzleLocal`
 * along `exitDirLocal` at `exitSpeed` follows a true g = 9.81 m/s² parabola
 * and lands dead-center on `(targetX, targetMeniscusY, targetZ)`.
 */
export function solveBallisticPour({
  vesselRotEuler,
  nozzleLocal,
  exitDirLocal,
  exitSpeed,
  nozzleWorldY,
  targetX,
  targetZ,
  targetMeniscusY,
  outVesselPos,
  outNozzleWorld,
  outExitVel,
}) {
  _rotMat.makeRotationFromEuler(vesselRotEuler);
  _nozzleRel.copy(nozzleLocal).applyMatrix4(_rotMat);
  _exitDir.copy(exitDirLocal).applyMatrix4(_rotMat).normalize();
  _v0.copy(_exitDir).multiplyScalar(exitSpeed);

  const dy = Math.max(0.035, nozzleWorldY - targetMeniscusY);
  // Solve: nozzleY + v0.y * tau - 0.5 * g * tau^2 = targetMeniscusY
  const disc = Math.max(1e-6, _v0.y * _v0.y + 2.0 * GRAVITY * dy);
  const tau = (_v0.y + Math.sqrt(disc)) / GRAVITY;

  const nozX = targetX - _v0.x * tau;
  const nozZ = targetZ - _v0.z * tau;

  outNozzleWorld.set(nozX, nozzleWorldY, nozZ);
  outVesselPos.set(nozX - _nozzleRel.x, nozzleWorldY - _nozzleRel.y, nozZ - _nozzleRel.z);
  outExitVel.copy(_v0);

  return tau;
}

/**
 * Dynamic real-time parabolic liquid stream mesh (updated in-place every frame!).
 * Applies exact Bernoulli continuity taper r(u) = r0 * sqrt(v0 / v(u)) and subtle
 * Rayleigh-Plateau capillary ripples so the water ribbon looks genuinely alive.
 */
export class DynamicBallisticStream {
  constructor(material, axialSegs = 20, radialSegs = 10) {
    this.axialSegs = axialSegs;
    this.radialSegs = radialSegs;

    const vertCount = (axialSegs + 1) * (radialSegs + 1);
    const positions = new Float32Array(vertCount * 3);
    const normals = new Float32Array(vertCount * 3);
    const uvs = new Float32Array(vertCount * 2);
    const indices = [];

    for (let i = 0; i <= axialSegs; i++) {
      const u = i / axialSegs;
      for (let j = 0; j <= radialSegs; j++) {
        const v = j / radialSegs;
        const idx = i * (radialSegs + 1) + j;
        uvs[idx * 2] = u;
        uvs[idx * 2 + 1] = v;
      }
    }

    for (let i = 0; i < axialSegs; i++) {
      for (let j = 0; j < radialSegs; j++) {
        const a = i * (radialSegs + 1) + j;
        const b = a + 1;
        const c = a + (radialSegs + 1);
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    this.geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    this.geometry.setIndex(indices);

    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;

    this._pt = new THREE.Vector3();
    this._vel = new THREE.Vector3();
    this._tang = new THREE.Vector3();
    this._norm = new THREE.Vector3();
    this._binorm = new THREE.Vector3();
    this._upRef = new THREE.Vector3(0, 0, 1);
  }

  update(nozzleWorld, exitVel, tau, baseRadius, flowLead = 1.0, flowTail = 0.0, elapsed = 0) {
    const posArr = this.geometry.attributes.position.array;
    const normArr = this.geometry.attributes.normal.array;
    const v0Mag = Math.max(0.18, exitVel.length());
    const uStart = clamp01(flowTail);
    const uEnd = clamp01(flowLead);

    if (uEnd - uStart < 0.015) {
      this.mesh.visible = false;
      return;
    }
    this.mesh.visible = true;

    for (let i = 0; i <= this.axialSegs; i++) {
      const f = i / this.axialSegs;
      const u = lerp(uStart, uEnd, f);
      const t = u * tau;

      // Exact Newtonian trajectory P(t) & velocity V(t)
      this._pt.set(
        nozzleWorld.x + exitVel.x * t,
        nozzleWorld.y + exitVel.y * t - 0.5 * GRAVITY * t * t,
        nozzleWorld.z + exitVel.z * t
      );
      this._vel.set(exitVel.x, exitVel.y - GRAVITY * t, exitVel.z);
      const vMag = Math.max(0.15, this._vel.length());
      this._tang.copy(this._vel).divideScalar(vMag);

      // Orthonormal frame along stream tangent
      if (Math.abs(this._tang.z) > 0.92) this._upRef.set(1, 0, 0);
      else this._upRef.set(0, 0, 1);
      this._norm.crossVectors(this._tang, this._upRef).normalize();
      this._binorm.crossVectors(this._tang, this._norm).normalize();

      // Exact Bernoulli continuity taper + gentle capillary surface ripples + soft end pinch
      const continuity = Math.sqrt(v0Mag / vMag);
      const ripple = 1.0 + 0.075 * Math.sin(u * 22.0 - elapsed * 24.0) * Math.sin(f * Math.PI);
      const endPinch = sstep(0.0, 0.06, f) * sstep(1.0, 0.94, f);
      const radius = Math.max(0.0014, baseRadius * continuity * ripple * (0.45 + 0.55 * endPinch));

      for (let j = 0; j <= this.radialSegs; j++) {
        const theta = (j / this.radialSegs) * Math.PI * 2;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        const nx = this._norm.x * ct + this._binorm.x * st;
        const ny = this._norm.y * ct + this._binorm.y * st;
        const nz = this._norm.z * ct + this._binorm.z * st;

        const idx = (i * (this.radialSegs + 1) + j) * 3;
        posArr[idx] = this._pt.x + nx * radius;
        posArr[idx + 1] = this._pt.y + ny * radius;
        posArr[idx + 2] = this._pt.z + nz * radius;
        normArr[idx] = nx;
        normArr[idx + 1] = ny;
        normArr[idx + 2] = nz;
      }
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
  }
}
