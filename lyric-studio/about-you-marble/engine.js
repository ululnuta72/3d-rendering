// ============================================================================
// MARBLE LYRIC STUDIO — 2D canvas engine (tall tiled wall, 1080x1920 frame,
// 1080x4800 world — the camera descends the wall following the marble).
// Same render contract as vscode/spreadsheet/pinball engines:
//   createTypographyEngine(canvas) -> { meta, renderAtTime(t), resetState() }
//   renderAtTime(t) is a PURE function of t (deterministic per frame) and
//   returns { finite: true }. The render script drives it via window.__seek.
// The marble trajectory is KEYFRAMED (BALL_KEYS) — no simulated state — so
// every frame is seek-safe. Camera, beat punch, wrong-way wobble and the
// tube flashes are all pure functions of t. No WebGL — plain 2D canvas.
// ============================================================================

import * as CHOREO from './choreography.js';

const { META, WORDS, WRONG_WAY, BALL_KEYS, PEGS, RAILS, STICKER, LAYOUT } = CHOREO;

const W = 1080;
const H = 1920;
const WALL_H = LAYOUT.wallH;

// Colors — warm grey tiled wall + glowing tubes (reference palette)
const C = {
  tileBase: '#8d8b86',
  grout: '#6e6c67',
  wallEdge: '#7a7873',
  text: '#ffffff',
  textDim: '#d8d8d8',
  grey: '#9a9a9a',
  faint: '#6a6a6a',
  peg: '#1c1c20',
  pegRim: '#3d3d44',
  rail: '#c8ccd4',
  railDark: '#8a8f9a',
  headerBg: 'rgba(0,0,0,0.45)',
  outroBg: 'rgba(5,5,12,0.93)',
  noteChalk: '#f2f2ea',
};

const FONT = '"CascadiaCodeLocal", monospace';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => {
  const u = clamp((x - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
};
const easeOutCubic = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
const TAU = Math.PI * 2;
const D2R = Math.PI / 180;

function hexRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function shade(hex, f) {
  const [r, g, b] = hexRgb(hex);
  return `rgb(${Math.round(r * f)},${Math.round(g * f)},${Math.round(b * f)})`;
}
function rgba(hex, a) {
  const [r, g, b] = hexRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

// --- Camera: continuous descent down the wall ------------------------------
// One shot per sung word (zoom to the active tube), easing 'smooth'
// everywhere so the pan never stops — framing changes every 2-3s. Scale
// never below 1.0. cy tracks the marble's descent from 960 to 3650.
const CAM_KEYS = [
  { t: 0.00, cx: 540, cy: 960, s: 1.00, ease: 'smooth' },  // top of wall
  { t: 0.28, cx: 300, cy: 620, s: 1.30, ease: 'smooth' },  // Do
  { t: 0.56, cx: 780, cy: 900, s: 1.30, ease: 'smooth' },  // you
  { t: 0.88, cx: 300, cy: 1180, s: 1.30, ease: 'smooth' }, // think
  { t: 1.50, cx: 780, cy: 1520, s: 1.30, ease: 'smooth' }, // I
  { t: 2.52, cx: 300, cy: 1860, s: 1.30, ease: 'smooth' }, // have
  { t: 3.12, cx: 540, cy: 2280, s: 1.32, ease: 'smooth' }, // forgotten
  { t: 4.00, cx: 540, cy: 2280, s: 1.22, ease: 'smooth' }, // settle
  { t: 5.27, cx: 320, cy: 2680, s: 1.30, ease: 'smooth' }, // About
  { t: 6.40, cx: 760, cy: 3020, s: 1.30, ease: 'smooth' }, // you?
  { t: 7.26, cx: 540, cy: 3300, s: 1.18, ease: 'smooth' }, // rail 2
  { t: 8.00, cx: 540, cy: 3500, s: 1.10, ease: 'smooth' }, // drift down
  { t: 9.00, cx: 540, cy: 3600, s: 1.05, ease: 'smooth' }, // outro
  { t: 10.50, cx: 540, cy: 3650, s: 1.05, ease: 'smooth' },
];

function cameraAt(t) {
  if (t <= CAM_KEYS[0].t) return CAM_KEYS[0];
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (t >= a.t && t <= b.t) {
      const u = (t - a.t) / (b.t - a.t);
      const e = smoothstep(0, 1, u);
      return {
        cx: a.cx + (b.cx - a.cx) * e,
        cy: a.cy + (b.cy - a.cy) * e,
        s: a.s + (b.s - a.s) * e,
      };
    }
  }
  return CAM_KEYS[CAM_KEYS.length - 1];
}

// --- Beat punch (BPM 96, beat every 0.625s, phase 0.6083) -------------------
const BEAT_INTERVAL = 60 / META.bpm;
function beatPulseAt(t) {
  const k = Math.floor((t - META.beatPhase) / BEAT_INTERVAL);
  if (k < 0) return 0;
  return Math.max(0, 1 - (t - (META.beatPhase + k * BEAT_INTERVAL)) / 0.22);
}
function beatIndexAt(t) {
  return Math.floor((t - META.beatPhase) / BEAT_INTERVAL);
}

// --- Marble trajectory: piecewise lerp + DOWNWARD gravity sag -------------
// The sag bows the path downward between keys (the marble falls, it does
// not float). Endpoints are exact (sin 0 = sin PI = 0) so the marble is AT
// each tube mouth exactly on the word onset.
function ballAt(rawT, timeOffset = 0, xOffset = 0) {
  const t = clamp(rawT + timeOffset, 0, META.duration);
  let i = 0;
  while (i < BALL_KEYS.length - 2 && t > BALL_KEYS[i + 1].t) i++;
  const a = BALL_KEYS[i];
  const b = BALL_KEYS[i + 1];
  const u = clamp((t - a.t) / (b.t - a.t), 0, 1);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy);
  const sag = clamp(dist * 0.16, 18, 60);
  let x = a.x + dx * u + xOffset;
  let y = a.y + dy * u + Math.sin(u * Math.PI) * sag;
  // Wrong-way wobble: perpendicular oscillation decaying over the window.
  const wAge = t - WRONG_WAY.t0;
  if (wAge >= 0 && wAge < WRONG_WAY.dur) {
    const decay = 1 - wAge / WRONG_WAY.dur;
    const wob = Math.sin(wAge * Math.PI * 2 * 2.2) * 15 * decay;
    x += wob;
    y += Math.cos(wAge * Math.PI * 2 * 2.2) * 8 * decay;
  }
  return { x, y };
}

function activeWordAt(t) {
  for (const w of WORDS) if (t >= w.t0 && t < w.t1) return w;
  return null;
}
function lastHitColor(t) {
  let c = '#fbbf24';
  for (const w of WORDS) if (t >= w.t0) c = w.color;
  return c;
}

// Tube geometry: mouth at (mx, my); the body extends up from the mouth
// along the facing direction. d = unit vector the mouth faces (down).
function tubeGeom(w) {
  const rad = w.ang * D2R;
  const d = { x: Math.sin(rad), y: Math.cos(rad) };
  const back = { x: w.mx - d.x * w.len, y: w.my - d.y * w.len };
  const mid = { x: w.mx - d.x * w.len * 0.5, y: w.my - d.y * w.len * 0.5 };
  return { d, back, mid };
}

// Deterministic per-tile shade jitter (hash of row/col).
function tileShade(row, col) {
  const h = (row * 7 + col * 13) % 5; // 0..4
  return 0.94 + h * 0.03; // 0.94 .. 1.06
}

export async function createTypographyEngine(canvas) {
  const ctx = canvas.getContext('2d');

  const fontFace = new FontFace('CascadiaCodeLocal', 'url(./assets/CascadiaCode.ttf)', {
    weight: '400',
    style: 'normal',
  });
  document.fonts.add(fontFace);
  await document.fonts.ready;

  function text(str, x, y, font, color, align = 'left', baseline = 'middle') {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.fillText(str, x, y);
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function circle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  function ring(x, y, r, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.stroke();
  }
  function line(x0, y0, x1, y1, color, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }

  function drawWall() {
    const tile = LAYOUT.tile;
    // Oversized background so zoomed edges never show a gap.
    rect(-400, -900, W + 800, WALL_H + 1800, C.tileBase);
    // Tiles with deterministic shade jitter.
    for (let row = -3; row * tile < WALL_H + 900; row++) {
      for (let col = -2; col * tile < W + 400; col++) {
        const f = tileShade(row + 3, col + 2);
        ctx.fillStyle = shade(C.tileBase, f);
        ctx.fillRect(col * tile, row * tile, tile - 3, tile - 3);
      }
    }
    // Grout lines.
    ctx.strokeStyle = C.grout;
    ctx.lineWidth = 3;
    for (let x = -270; x <= W + 270; x += tile) {
      line(x, -900, x, WALL_H + 900, C.grout, 3);
    }
    for (let y = -810; y <= WALL_H + 900; y += tile) {
      line(-400, y, W + 400, y, C.grout, 3);
    }
  }

  function drawStar(x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    // Soft drop shadow.
    ctx.save();
    ctx.translate(6, 9);
    ctx.fillStyle = 'rgba(0,0,0,0.30)';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? r : r * 0.45;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // White outline (sticker border), then yellow fill.
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 === 0 ? r : r * 0.45;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 12;
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Smiling face.
    ctx.fillStyle = '#3a2a00';
    ctx.beginPath();
    ctx.arc(-r * 0.28, -r * 0.12, r * 0.07, 0, TAU);
    ctx.arc(r * 0.28, -r * 0.12, r * 0.07, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#3a2a00';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, r * 0.08, r * 0.34, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    ctx.restore();
  }

  function drawSticker() {
    drawStar(STICKER.x, STICKER.y, STICKER.r, -0.08);
  }

  function drawPegs() {
    for (const p of PEGS) {
      // Soft shadow.
      ctx.fillStyle = 'rgba(0,0,0,0.30)';
      ctx.beginPath();
      ctx.ellipse(p.x + 5, p.y + 7, p.r, p.r * 0.85, 0, 0, TAU);
      ctx.fill();
      // Body: dark cylinder cap.
      const g = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.35, p.r * 0.1, p.x, p.y, p.r);
      g.addColorStop(0, '#3d3d44');
      g.addColorStop(1, C.peg);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, TAU);
      ctx.fill();
      ring(p.x, p.y, p.r - 1, C.pegRim, 3);
      // Tiny highlight.
      circle(p.x - p.r * 0.35, p.y - p.r * 0.4, 4, 'rgba(255,255,255,0.25)');
    }
  }

  function drawRails(t) {
    const pulse = beatPulseAt(t);
    for (const rail of RAILS) {
      ctx.save();
      ctx.translate(rail.cx, rail.cy);
      ctx.rotate(rail.ang * D2R);
      // Arc line (sags down in the middle).
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const u = i / 24;
        const px = -rail.w / 2 + rail.w * u;
        const py = rail.sag * (1 - Math.pow((px / (rail.w / 2)), 2));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = C.rail;
      ctx.globalAlpha = 0.75 + 0.25 * pulse;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
      // Pegs: short vertical ticks along the arc.
      for (let i = 0; i < rail.n; i++) {
        const u = i / (rail.n - 1);
        const px = -rail.w / 2 + rail.w * u;
        const py = rail.sag * (1 - Math.pow((px / (rail.w / 2)), 2));
        line(px, py - 12, px, py + 2, C.railDark, 4);
        circle(px, py - 13, 3, C.rail);
      }
      ctx.restore();
    }
  }

  function drawTubes(t) {
    const pulse = beatPulseAt(t);
    const active = activeWordAt(t);
    for (const w of WORDS) {
      const { d, back, mid } = tubeGeom(w);
      const isActive = active === w;
      const hitAge = t - w.t0;
      const flashed = hitAge >= 0 && hitAge < 0.35;
      const flash = flashed ? 1 - hitAge / 0.35 : 0;
      const lit = t >= w.t0;
      const dim = lit ? 1 : 0.72;

      ctx.save();
      // Soft shadow under the tube.
      ctx.shadowColor = 'rgba(0,0,0,0.35)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetX = 8;
      ctx.shadowOffsetY = 12;
      // Body: thick line, gradient dark (back) -> bright (mouth).
      const g = ctx.createLinearGradient(back.x, back.y, w.mx, w.my);
      g.addColorStop(0, shade(w.color, 0.45 * dim));
      g.addColorStop(0.7, shade(w.color, 0.85 * dim));
      g.addColorStop(1, shade(w.color, 1.15 * dim));
      ctx.strokeStyle = g;
      ctx.lineWidth = w.r * 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(back.x, back.y);
      ctx.lineTo(w.mx, w.my);
      ctx.stroke();
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      // Mouth: bright glowing ellipse + dark rim.
      ctx.save();
      ctx.translate(w.mx, w.my);
      ctx.rotate(w.ang * D2R);
      if (lit || flashed) {
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 26 + 30 * flash + 14 * pulse;
      }
      const mg = ctx.createRadialGradient(0, 0, 2, 0, 0, w.r);
      mg.addColorStop(0, '#ffffff');
      mg.addColorStop(0.55, shade(w.color, 1.1 * dim));
      mg.addColorStop(1, shade(w.color, 0.7 * dim));
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.ellipse(0, 0, w.r, w.r * 0.82, 0, 0, TAU);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#1e1e22';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
      // Expanding ring + note ripple on hit.
      if (flashed) {
        ctx.globalAlpha = (1 - hitAge / 0.35) * 0.9;
        ring(w.mx, w.my, w.r + 44 * (hitAge / 0.35), w.color, 5);
        ctx.globalAlpha = (1 - hitAge / 0.35) * 0.55;
        ring(w.mx, w.my, w.r + 80 * (hitAge / 0.35), '#ffffff', 3);
        ctx.globalAlpha = 1;
      }
      // Beat glow ring on every lit tube.
      if (lit && pulse > 0) {
        ctx.globalAlpha = 0.22 * pulse;
        ring(w.mx, w.my, w.r + 6, w.color, 3);
        ctx.globalAlpha = 1;
      }
      // Active tube: strong glow.
      if (isActive) {
        ctx.save();
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 30 + 30 * pulse;
        ring(w.mx, w.my, w.r + 2, w.color, 4);
        ctx.restore();
      }
      // The word: pops onto the tube exactly on t0, stays lit while sung,
      // then dims to a persistent label. Before t0: a standby dot.
      if (t >= w.t0) {
        const popAge = t - w.t0;
        const scale = popAge < 0.08 ? 1 + 0.30 * (1 - popAge / 0.08) : 1;
        const fs = Math.round(LAYOUT.fontPx * scale * (isActive ? 1 + 0.07 * pulse : 1));
        const alpha = isActive || t < w.t1 ? 1 : 0.55;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(mid.x, mid.y);
        if (isActive) {
          ctx.shadowColor = w.color;
          ctx.shadowBlur = 18 + 14 * pulse;
        }
        text(w.word, 0, 2, `700 ${fs}px ${FONT}`, '#ffffff', 'center');
        ctx.restore();
      } else {
        circle(w.mx, w.my, 6, `rgba(255,255,255,${(0.25 + 0.15 * pulse).toFixed(3)})`);
      }
      ctx.restore();
    }
  }

  function drawWrongWay(t) {
    const age = t - WRONG_WAY.t0;
    if (age < 0.25 || age > WRONG_WAY.dur + 0.5) return;
    const a = smoothstep(0.25, 0.55, age) * (1 - smoothstep(WRONG_WAY.dur + 0.1, WRONG_WAY.dur + 0.5, age));
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a * 0.9;
    ctx.translate(WRONG_WAY.tx, WRONG_WAY.ty);
    ctx.rotate(-0.07);
    text(WRONG_WAY.lines[0], 0, -20, `400 32px ${FONT}`, C.noteChalk, 'center');
    text(WRONG_WAY.lines[1], 0, 20, `400 32px ${FONT}`, C.noteChalk, 'center');
    ctx.restore();
  }

  function drawMarbleAt(pos, alpha, scale) {
    const r = LAYOUT.ballR * scale;
    ctx.save();
    ctx.globalAlpha = alpha;
    // Shadow on the wall.
    ctx.fillStyle = 'rgba(0,0,0,0.30)';
    ctx.beginPath();
    ctx.ellipse(pos.x + 5, pos.y + 13, r * 0.9, r * 0.45, 0, 0, TAU);
    ctx.fill();
    // Glass body.
    const g = ctx.createRadialGradient(
      pos.x - r * 0.35, pos.y - r * 0.4, r * 0.05,
      pos.x, pos.y, r
    );
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.45, 'rgba(215,228,238,0.85)');
    g.addColorStop(0.8, 'rgba(140,158,175,0.70)');
    g.addColorStop(1, 'rgba(80,96,112,0.85)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // drawMarbleFull is a single pass to keep the swirl INSIDE the glass:
  // body -> swirl -> highlight. The trail uses drawMarbleAt only.
  function drawMarbleFull(t) {
    const pos = ballAt(t);
    for (let k = 7; k >= 1; k--) {
      const p = ballAt(t - 0.016 * k);
      drawMarbleAt(p, 0.22 * (1 - k / 8), 1 - 0.45 * (k / 7));
    }
    const r = LAYOUT.ballR;
    ctx.save();
    // Shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.30)';
    ctx.beginPath();
    ctx.ellipse(pos.x + 5, pos.y + 13, r * 0.9, r * 0.45, 0, 0, TAU);
    ctx.fill();
    // Glass body.
    const g = ctx.createRadialGradient(
      pos.x - r * 0.35, pos.y - r * 0.4, r * 0.05,
      pos.x, pos.y, r
    );
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.45, 'rgba(215,228,238,0.85)');
    g.addColorStop(0.8, 'rgba(140,158,175,0.70)');
    g.addColorStop(1, 'rgba(80,96,112,0.85)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, r, 0, TAU);
    ctx.fill();
    // Colored swirl inside.
    const swirl = lastHitColor(t);
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(t * 1.5);
    ctx.strokeStyle = swirl;
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.55, 0.3, 0.3 + Math.PI * 1.15);
    ctx.stroke();
    ctx.restore();
    // Highlights.
    circle(pos.x - 9, pos.y - 11, 5, 'rgba(255,255,255,0.95)');
    circle(pos.x + 8, pos.y + 9, 2.5, 'rgba(255,255,255,0.6)');
    ctx.restore();
  }

  function drawHeader(t) {
    const grad = ctx.createLinearGradient(0, 0, 0, 120);
    grad.addColorStop(0, 'rgba(0,0,0,0.50)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, 120);
    // Marble dot + title.
    const pulse = beatPulseAt(t);
    circle(44, 44, 11, '#fbbf24');
    circle(40, 40, 4, 'rgba(255,255,255,0.9)');
    text('ABOUT YOU — THE 1975', 66, 46, `700 26px ${FONT}`, C.text);
    const sung = WORDS.filter((w) => t >= w.t0).length;
    text(`WORDS ${sung}/8`, W - 44, 46, `400 26px ${FONT}`, pulse > 0.4 ? '#ffffff' : C.textDim, 'right');
  }

  function drawOutro(t) {
    if (t < 9.0) return;
    const a = smoothstep(9.0, 9.4, t);
    ctx.save();
    ctx.globalAlpha = a * 0.93;
    rect(90, 700, 900, 420, C.outroBg);
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.strokeRect(91, 701, 900, 420);
    ctx.save();
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = 26;
    text('ABOUT YOU?', 540, 800, `700 88px ${FONT}`, '#ffffff', 'center');
    ctx.restore();
    text('the marble sang it', 540, 900, `400 34px ${FONT}`, C.textDim, 'center');
    const blink = (t * 2) % 1 < 0.6;
    if (blink) text('PLAY IT AGAIN?', 540, 990, `400 28px ${FONT}`, C.textDim, 'center');
    ctx.restore();
  }

  function renderAtTime(rawT) {
    const t = clamp(rawT, 0, META.duration);
    const fadeIn = smoothstep(0, 0.15, t);
    const fadeOut = 1 - smoothstep(10.05, 10.5, t);
    const cam = cameraAt(t);
    // Gentle shake during the wrong-way wobble (much softer than pinball).
    const wAge = t - WRONG_WAY.t0;
    const shakeAmp = wAge >= 0 && wAge < 0.58 ? 5 * (1 - wAge / 0.58) : 0;
    const shX = shakeAmp * Math.sin(t * 90);
    const shY = shakeAmp * 0.8 * Math.sin(t * 77);
    ctx.save();
    ctx.globalAlpha = fadeIn * fadeOut;
    ctx.clearRect(0, 0, W, H);
    ctx.translate(W / 2 + shX, H / 2 + shY);
    ctx.scale(cam.s, cam.s);
    ctx.translate(-cam.cx, -cam.cy);
    drawWall();
    drawSticker();
    drawPegs();
    drawRails(t);
    drawTubes(t);
    drawWrongWay(t);
    drawMarbleFull(t);
    ctx.restore();
    // Header + outro in screen space (always full-frame).
    ctx.save();
    ctx.globalAlpha = fadeIn * fadeOut;
    drawHeader(t);
    drawOutro(t);
    ctx.restore();
    return { finite: true };
  }

  function resetState() {
    // Pure function of t — no state to reset.
  }

  return {
    meta: META,
    renderAtTime,
    resetState,
  };
}
