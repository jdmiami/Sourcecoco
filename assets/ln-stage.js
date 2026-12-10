/**
 * Source Coco — fogleman/ln 3D Line-Art Vector Stage Engine (< 10 KB ES module)
 */
const FRAME0_URL = './assets/ln_hero_frame0.json';
const SEQ_URL = './assets/ln_sequence.json';
const SVG_URL = './assets/ln_hero_still.svg';
const PLAY_FPS = 5.0;
const REWIND_FPS = 9.0;
const PARALLAX = [0.35, 1.0, 1.85];
const LAYER_ALPHA = [0.84, 1.0, 1.0];
const WEIGHTS = [[0.55, 0.38], [0.95, 0.78], [1.45, 0.98]];
const DEF_PLATES = [
  ['PLATE I', 'PALM GROVE · MIAMI HARVEST'],
  ['PLATE II', '304 STEEL BORE · CALYX RELEASE'],
  ['PLATE III', 'BALL® GLASS · COLD POUR'],
  ['PLATE IV', 'SEALED 36°F · READY FOR DISPATCH'],
];

const $ = (id) => document.getElementById(id);
const canvas = $('ln-stage-canvas');
const stageEl = $('ln-stage-frame') || canvas?.parentElement;
const plateNumEl = $('ln-plate-num');
const plateCapEl = $('ln-plate-caption');
const fallbackImg = $('ln-stage-fallback');
const stepPips = document.querySelectorAll('[data-plate-step]');
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

const st = {
  w: 900, h: 1125, fps: PLAY_FPS, beats: [0, 15, 27, 35],
  frames: [], cache: new WeakMap(),
  f0: false, seq: false, fb: false,
  step: 0, cur: 0, tgt: 0, prev: -1, blend: 1, acc: 0, ts: 0,
  cw: 0, ch: 0, dpr: 1,
  tx: 0, ty: 0, px: 0, py: 0,
  plate: DEF_PLATES[0][0], caption: DEF_PLATES[0][1],
  polys: 0,
  ctx: canvas ? canvas.getContext('2d', { alpha: false }) : null,
};

function parseFrame(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const f = raw.frame && typeof raw.frame === 'object' ? raw.frame : raw;
  const L = Array.isArray(f.layers) ? f.layers : [[], [], []];
  return {
    plate: typeof f.plate === 'string' ? f.plate.trim() : '',
    caption: typeof f.caption === 'string' ? f.caption.trim() : '',
    layers: [L[0] || [], L[1] || [], L[2] || []],
  };
}

function getBuckets(frame) {
  let b = st.cache.get(frame);
  if (b) return b;
  const layers = [[[], [], []], [[], [], []], [[], [], []]];
  let count = 0;
  for (let l = 0; l < 3; l++) {
    const arr = frame.layers[l];
    if (!Array.isArray(arr)) continue;
    for (let i = 0; i < arr.length; i++) {
      const p = arr[i];
      if (!p || p.length < 5) continue;
      layers[l][p[0] === 2 ? 2 : p[0] === 1 ? 1 : 0].push(p);
      count++;
    }
  }
  b = { layers, count };
  st.cache.set(frame, b);
  return b;
}

function syncCaption(frame, stepIdx) {
  const def = DEF_PLATES[stepIdx] || DEF_PLATES[0];
  let plate = frame?.plate || def[0];
  let cap = frame?.caption || def[1];
  if (plate && !frame?.caption && plate.includes('—')) {
    const parts = plate.split('—');
    plate = parts[0].trim();
    cap = parts.slice(1).join('—').trim() || def[1];
  }
  if (plate !== st.plate) { st.plate = plate; if (plateNumEl) plateNumEl.textContent = plate; }
  if (cap !== st.caption) { st.caption = cap; if (plateCapEl) plateCapEl.textContent = cap; }
}

function syncPips(s) {
  stepPips.forEach((el) => {
    const i = parseInt(el.dataset.plateStep || '0', 10);
    el.classList.toggle('active', i === s);
    el.classList.toggle('done', i < s);
  });
}

function drawCompiled(ctx, compiled, alphaScale, ox, oy, scale, ws, bx, by) {
  for (let l = 0; l < 3; l++) {
    const lx = ox + bx * PARALLAX[l];
    const ly = oy + by * PARALLAX[l];
    const am = LAYER_ALPHA[l] * alphaScale;
    for (let wc = 0; wc < 3; wc++) {
      const list = compiled.layers[l][wc];
      if (!list.length) continue;
      ctx.lineWidth = +(WEIGHTS[wc][0] * ws).toFixed(3);
      ctx.strokeStyle = `rgba(244,241,234,${+(WEIGHTS[wc][1] * am).toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        ctx.moveTo(lx + p[1] * scale, ly + p[2] * scale);
        for (let k = 3; k < p.length - 1; k += 2) ctx.lineTo(lx + p[k] * scale, ly + p[k + 1] * scale);
      }
      ctx.stroke();
    }
  }
}

function drawFrame(now) {
  const ctx = st.ctx;
  if (!ctx || st.cw < 2 || st.ch < 2) return;
  const { cw: w, ch: h } = st;
  ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
  ctx.fillStyle = '#080808';
  ctx.fillRect(0, 0, w, h);

  const frame = st.frames[st.cur] || st.frames[0];
  if (!frame) {
    ctx.strokeStyle = 'rgba(244,241,234,0.14)';
    ctx.lineWidth = 0.75;
    const r = Math.min(w, h) * 0.07;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - r, h * 0.5); ctx.lineTo(w * 0.5 + r, h * 0.5);
    ctx.moveTo(w * 0.5, h * 0.5 - r); ctx.lineTo(w * 0.5, h * 0.5 + r);
    ctx.stroke();
    return;
  }

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.46, 0, w * 0.5, h * 0.48, Math.max(w, h) * 0.68);
  grad.addColorStop(0, 'rgba(244,241,234,0.026)');
  grad.addColorStop(1, 'rgba(8,8,8,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const scale = Math.min(w / st.w, h / st.h);
  const ox = (w - st.w * scale) * 0.5;
  const oy = (h - st.h * scale) * 0.5;
  const ws = Math.max(0.8, Math.min(1.0, scale / 0.5));
  const t = now * 0.001;
  const bx = st.px * Math.min(11, w * 0.022) + (reducedMotion ? 0 : Math.sin(t * 0.52) * 2.0);
  const by = st.py * Math.min(7.5, h * 0.014) + (reducedMotion ? 0 : Math.cos(t * 0.37) * 1.3);

  const compiled = getBuckets(frame);
  st.polys = compiled.count;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (st.blend < 1 && st.prev >= 0 && st.frames[st.prev]) {
    const ease = st.blend * st.blend * (3 - 2 * st.blend);
    drawCompiled(ctx, getBuckets(st.frames[st.prev]), (1 - ease) * 0.55, ox, oy, scale, ws, bx, by);
    drawCompiled(ctx, compiled, 0.45 + 0.55 * ease, ox, oy, scale, ws, bx, by);
  } else {
    drawCompiled(ctx, compiled, 1.0, ox, oy, scale, ws, bx, by);
  }
}

function resize() {
  if (!canvas || !st.ctx) return;
  const r = canvas.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pw = Math.round(r.width * dpr);
  const ph = Math.round(r.height * dpr);
  st.cw = r.width; st.ch = r.height; st.dpr = dpr;
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  drawFrame(performance.now());
}

function tick(now) {
  if (!st.ts) st.ts = now;
  const dt = Math.min(64, Math.max(0, now - st.ts));
  st.ts = now;

  const damp = 1 - Math.exp(-6.8 * dt * 0.001);
  st.px += (st.tx - st.px) * damp;
  st.py += (st.ty - st.py) * damp;

  if (st.seq && st.frames.length > 1 && st.cur !== st.tgt) {
    const activeFps = st.cur < st.tgt ? PLAY_FPS : REWIND_FPS;
    const stepMs = 1000 / Math.max(1, activeFps);
    st.acc += dt;
    while (st.acc >= stepMs && st.cur !== st.tgt) {
      st.acc -= stepMs;
      const oldCur = st.cur;
      st.cur += st.cur < st.tgt ? 1 : -1;
      st.prev = oldCur;
      st.blend = reducedMotion ? 1 : 0;
      if (st.frames[st.cur]) syncCaption(st.frames[st.cur], st.step);
    }
    if (st.cur === st.tgt) st.acc = 0;
  } else {
    st.acc = 0;
  }

  if (st.blend < 1) {
    const fadeDur = (1000 / (st.cur <= st.prev ? REWIND_FPS : PLAY_FPS)) * 0.55;
    st.blend = reducedMotion ? 1 : Math.min(1, st.blend + dt / fadeDur);
  }

  if (!document.hidden) drawFrame(now);
  requestAnimationFrame(tick);
}

function goToStep(stepIdx) {
  const s = Math.max(0, Math.min(3, Number(stepIdx) || 0));
  st.step = s;
  syncPips(s);
  st.tgt = st.seq ? Math.min(st.beats[s] ?? 0, Math.max(0, st.frames.length - 1)) : 0;
  if (!st.seq) syncCaption(null, s);
  else if (st.cur === st.tgt) syncCaption(st.frames[st.cur], s);
}

function bindParallax() {
  if (reducedMotion || !stageEl) return;
  const setPtr = (cx, cy) => {
    const r = stageEl.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    st.tx = Math.max(-1, Math.min(1, ((cx - r.left) / r.width) * 2 - 1));
    st.ty = Math.max(-1, Math.min(1, ((cy - r.top) / r.height) * 2 - 1));
  };
  const rst = () => { st.tx = 0; st.ty = 0; };
  window.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') setPtr(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('pointerleave', rst, { passive: true });
  stageEl.addEventListener('touchmove', (e) => { if (e.touches?.[0]) setPtr(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  stageEl.addEventListener('touchend', rst, { passive: true });
}

function showFallbackSvg() {
  if (!fallbackImg || st.f0) return;
  fallbackImg.src = SVG_URL;
  fallbackImg.addEventListener('load', () => {
    if (!st.f0) { st.fb = true; fallbackImg.classList.add('visible'); }
  }, { once: true });
}

async function hydrate() {
  try {
    const r = await fetch(FRAME0_URL);
    if (!r.ok) throw 0;
    const d = await r.json();
    if (d.w) st.w = d.w;
    if (d.h) st.h = d.h;
    const f0 = parseFrame(d);
    if (f0) {
      st.frames = [f0]; st.cur = 0; st.f0 = true; st.fb = false;
      fallbackImg?.classList.remove('visible');
      syncCaption(f0, st.step);
      drawFrame(performance.now());
    }
  } catch { showFallbackSvg(); }

  try {
    const r = await fetch(SEQ_URL);
    if (!r.ok) return;
    const seq = await r.json();
    if (seq.w) st.w = seq.w;
    if (seq.h) st.h = seq.h;
    st.fps = PLAY_FPS;
    if (Array.isArray(seq.beats) && seq.beats.length >= 4) {
      st.beats = seq.beats.slice(0, 4).map((b) => Math.max(0, parseInt(b, 10) || 0));
    }
    if (Array.isArray(seq.frames) && seq.frames.length) {
      st.frames = seq.frames.map(parseFrame).filter(Boolean);
      st.seq = st.frames.length > 0;
      if (!st.f0 && st.seq) { st.f0 = true; st.fb = false; fallbackImg?.classList.remove('visible'); }
      const mx = Math.max(0, st.frames.length - 1);
      st.cur = Math.min(st.cur, mx);
      st.prev = -1;
      st.blend = 1;
      st.tgt = Math.min(st.beats[st.step] ?? 0, mx);
      if (st.cur === st.tgt) syncCaption(st.frames[st.cur], st.step);
      drawFrame(performance.now());
    }
  } catch {}
}

const getState = () => ({
  ready: st.f0, frame0Loaded: st.f0, sequenceLoaded: st.seq,
  frameCount: st.frames.length, currentStep: st.step,
  currentFrame: st.cur, targetFrame: st.tgt,
  beats: st.beats.slice(), fps: st.fps,
  plate: st.plate, caption: st.caption,
  isAnimating: st.seq && st.cur !== st.tgt,
  canvasWidth: canvas ? canvas.width : 0, canvasHeight: canvas ? canvas.height : 0,
  polylineCount: st.polys, fallbackUsed: st.fb,
});

window.SourceCocoStage = { goToStep, getState, isReady: () => st.f0 };
window.__lnStageReady = () => st.f0;
window.__lnStageState = getState;

if (canvas && st.ctx) {
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
  bindParallax();
  resize();
  if (typeof window.__sourceCocoStep === 'number' && window.__sourceCocoStep !== 0) goToStep(window.__sourceCocoStep);
  else syncPips(0);
  requestAnimationFrame(tick);
  hydrate();
}
