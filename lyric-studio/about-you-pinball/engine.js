// ============================================================================
// PINBALL LYRIC STUDIO — 2D canvas engine (vertical pinball table, 1080x1920)
// Same render contract as vscode/spreadsheet engines:
//   createTypographyEngine(canvas) -> { meta, renderAtTime(t), resetState() }
//   renderAtTime(t) is a PURE function of t (deterministic per frame) and
//   returns { finite: true }. The render script drives it via window.__seek.
// The ball trajectory is KEYFRAMED (BALL_KEYS) — no simulated state — so
// every frame is seek-safe. Camera, beat punch, TILT shake, multiball and
// flipper flips are all pure functions of t. No WebGL — plain 2D canvas.
// ============================================================================

import * as CHOREO from './choreography.js';

const { META, WORDS, TILT, MULTIBALL, BALL_KEYS, LAYOUT } = CHOREO;

const W = 1080;
const H = 1920;

// Colors — neon arcade cabinet on deep purple felt
const C = {
  cabinet: '#0a0a14',
  cabinetEdge: '#23233a',
  felt: '#171736',
  feltCenter: '#22224e',
  rail: '#22d3ee',
  railPink: '#f472b6',
  panelBg: '#101018',
  panelBorder: '#2a2a44',
  led: '#fbbf24',
  ledDim: '#8a6d1f',
  text: '#ffffff',
  textDim: '#b8b8d0',
  grey: '#8a8aa8',
  faint: '#55556e',
  ballHi: '#ffffff',
  ballMid: '#c8c8d8',
  ballLo: '#55556e',
  flipper: '#f472b6',
  flipperEdge: '#be185d',
  sling: '#22d3ee',
  tiltRed: '#ef4444',
  gold: '#fbbf24',
};

const FONT = '"CascadiaCodeLocal", monospace';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => {
  const u = clamp((x - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
};
const easeOutCubic = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);
const TAU = Math.PI * 2;

// --- Camera (same keyframe system as the spreadsheet v2 engine) -------------
// One shot per sung word (zoom to the active bumper), pull WIDE for
// multiball so all 3 balls read, push in for the outro. No static hold
// longer than ~2s; framing changes every 2-3s. Scale never below 1.0.
const CAM_KEYS = [
  { t: 0.00, cx: 540, cy: 960, s: 1.00, ease: 'smooth' }, // full table
  { t: 0.28, cx: 300, cy: 560, s: 1.32, ease: 'hold' },   // Do
  { t: 0.56, cx: 540, cy: 480, s: 1.32, ease: 'hold' },   // you
  { t: 0.88, cx: 780, cy: 560, s: 1.32, ease: 'hold' },   // think
  { t: 1.50, cx: 360, cy: 830, s: 1.35, ease: 'hold' },   // I
  { t: 2.52, cx: 720, cy: 830, s: 1.30, ease: 'hold' },   // have
  { t: 3.12, cx: 540, cy: 1080, s: 1.30, ease: 'smooth' },// forgotten + TILT
  { t: 4.00, cx: 540, cy: 1080, s: 1.25, ease: 'smooth' },// settle on it
  { t: 5.27, cx: 540, cy: 960, s: 1.00, ease: 'smooth' }, // MULTIBALL wide
  { t: 6.40, cx: 680, cy: 1330, s: 1.25, ease: 'hold' },  // you?
  { t: 7.26, cx: 540, cy: 1550, s: 1.30, ease: 'smooth' },// flipper save
  { t: 8.00, cx: 540, cy: 1300, s: 1.15, ease: 'smooth' },// drift up
  { t: 9.00, cx: 540, cy: 960, s: 1.05, ease: 'smooth' }, // outro wide
  { t: 10.50, cx: 540, cy: 960, s: 1.05, ease: 'smooth' },
];

function cameraAt(t) {
  if (t <= CAM_KEYS[0].t) return CAM_KEYS[0];
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    const a = CAM_KEYS[i];
    const b = CAM_KEYS[i + 1];
    if (t >= a.t && t <= b.t) {
      const u = (t - a.t) / (b.t - a.t);
      const e = a.ease === 'hold' ? smoothstep(0.7, 1.0, u) : smoothstep(0, 1, u);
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

// --- Ball trajectory: piecewise lerp + gravity arc, pure function of t -----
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
  const arcH = clamp(dist * 0.18, 24, 70);
  return {
    x: a.x + dx * u + xOffset,
    y: a.y + dy * u - Math.sin(u * Math.PI) * arcH,
  };
}

// --- Score: +1000 per sung word, +100 per beat ------------------------------
function scoreAt(t) {
  const words = WORDS.filter((w) => t >= w.t0).length;
  const beats = Math.max(0, beatIndexAt(t) + 1);
  return words * 1000 + beats * 100;
}
function activeWordAt(t) {
  for (const w of WORDS) if (t >= w.t0 && t < w.t1) return w;
  return null;
}

// --- Flippers: snap up for 0.15s on every word onset + the 7.26 save -------
const FLIP_TIMES = [...WORDS.map((w) => w.t0), 7.26];
function flipPulseAt(t) {
  let p = 0;
  for (const ft of FLIP_TIMES) {
    const age = t - ft;
    if (age >= 0 && age < 0.15) p = Math.max(p, 1 - age / 0.15);
  }
  return p;
}

// --- TILT: 0..1 decaying over TILT.dur after TILT.t0 ------------------------
function tiltAt(t) {
  const age = t - TILT.t0;
  if (age < 0 || age > TILT.dur) return 0;
  return 1 - age / TILT.dur;
}

// --- Deterministic playfield light dots (twinkle, pure function of t) ------
const DOTS = [];
for (let i = 0; i < 42; i++) {
  DOTS.push({
    x: 70 + ((i * 137.5) % 940),
    y: 330 + ((i * 251.3) % 1360),
    r: 2 + (i % 3),
    ph: i * 1.7,
    sp: 1.5 + (i % 4) * 0.6,
  });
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

  function drawCabinet(t) {
    // Outer cabinet + felt
    rect(0, 0, W, H, C.cabinet);
    const g = ctx.createRadialGradient(540, 1000, 100, 540, 1000, 1100);
    g.addColorStop(0, C.feltCenter);
    g.addColorStop(1, C.felt);
    ctx.fillStyle = g;
    ctx.fillRect(LAYOUT.fieldX, LAYOUT.fieldY, LAYOUT.fieldW, LAYOUT.fieldH);
    // Playfield border — neon rails, flashing on the beat
    const pulse = beatPulseAt(t);
    ctx.strokeStyle = C.rail;
    ctx.globalAlpha = 0.55 + 0.45 * pulse;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(LAYOUT.fieldX, LAYOUT.fieldY, LAYOUT.fieldW, LAYOUT.fieldH, 60);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = C.railPink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(LAYOUT.fieldX + 12, LAYOUT.fieldY + 12, LAYOUT.fieldW - 24, LAYOUT.fieldH - 24, 50);
    ctx.stroke();
    // Plunger lane (right edge)
    line(986, LAYOUT.fieldY + 40, 986, LAYOUT.fieldY + LAYOUT.fieldH - 60, '#3a3a5e', 3);
    // Twinkling light dots on the felt
    for (const d of DOTS) {
      const a = 0.10 + 0.18 * (0.5 + 0.5 * Math.sin(t * d.sp + d.ph));
      ctx.fillStyle = `rgba(140,220,255,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, TAU);
      ctx.fill();
    }
  }

  function drawPanel(t) {
    const y = LAYOUT.panelY;
    rect(24, y, W - 48, LAYOUT.panelH, C.panelBg);
    ctx.strokeStyle = C.panelBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(25, y + 1, W - 50, LAYOUT.panelH - 2);
    // Title
    text('ABOUT YOU — THE 1975', 540, y + 42, `700 30px ${FONT}`, C.textDim, 'center');
    // Score (LED amber, flickers on the beat)
    const pulse = beatPulseAt(t);
    const score = scoreAt(t);
    const scoreStr = String(score).padStart(6, '0');
    ctx.save();
    ctx.shadowColor = C.led;
    ctx.shadowBlur = 18 + 22 * pulse;
    text(scoreStr, 540, y + 130, `700 76px ${FONT}`, C.led, 'center');
    ctx.restore();
    text('SCORE', 70, y + 130, `700 26px ${FONT}`, C.ledDim);
    // Ball indicator
    const multiball = t >= MULTIBALL.t0 && t < MULTIBALL.t1;
    const ballLabel = multiball ? 'BALLS ×3' : 'BALL 1';
    text(ballLabel, W - 70, y + 130, `700 26px ${FONT}`, multiball ? C.railPink : C.textDim, 'right');
    // Bottom strip: hi-score + word count
    const sung = WORDS.filter((w) => t >= w.t0).length;
    text(`HI-SCORE 012000`, 70, y + 205, `400 24px ${FONT}`, C.grey);
    text(`WORDS ${sung}/8`, W - 70, y + 205, `400 24px ${FONT}`, C.grey, 'right');
  }

  function drawBumpers(t) {
    const pulse = beatPulseAt(t);
    const active = activeWordAt(t);
    for (const w of WORDS) {
      const isActive = active === w;
      const hitAge = t - w.t0;
      const flashed = hitAge >= 0 && hitAge < 0.35;
      const flash = flashed ? 1 - hitAge / 0.35 : 0;
      // Expanding ring on hit
      if (flashed) {
        ctx.globalAlpha = (1 - hitAge / 0.35) * 0.9;
        ring(w.bx, w.by, w.r + 34 * (hitAge / 0.35), w.color, 5);
        ctx.globalAlpha = 1;
      }
      // Bumper body: metallic ring + colored cap
      ring(w.bx, w.by, w.r, '#9a9ab8', 8);
      const cap = ctx.createRadialGradient(w.bx - w.r * 0.3, w.by - w.r * 0.35, w.r * 0.1, w.bx, w.by, w.r);
      const isForgotten = w.word === 'forgotten';
      const tiltFlash = isForgotten && t >= TILT.t0 && t < TILT.t0 + 0.55 && Math.floor(t * 20) % 2 === 0;
      cap.addColorStop(0, tiltFlash ? '#ffffff' : w.color);
      cap.addColorStop(1, '#1a1a2e');
      ctx.fillStyle = cap;
      ctx.beginPath();
      ctx.arc(w.bx, w.by, w.r - 6, 0, TAU);
      ctx.fill();
      // Beat glow ring on every bumper
      if (pulse > 0) {
        ctx.globalAlpha = 0.25 * pulse;
        ring(w.bx, w.by, w.r - 2, w.color, 3);
        ctx.globalAlpha = 1;
      }
      // Active bumper: strong glow
      if (isActive) {
        ctx.save();
        ctx.shadowColor = w.color;
        ctx.shadowBlur = 30 + 30 * pulse;
        ring(w.bx, w.by, w.r - 4, w.color, 4);
        ctx.restore();
      }
      // The word: appears EXACTLY on t0 (never before), pops in, stays lit
      if (t >= w.t0) {
        const popAge = t - w.t0;
        const scale = popAge < 0.08 ? 1 + 0.30 * (1 - popAge / 0.08) : 1;
        const fs = Math.round(LAYOUT.fontPx * scale * (isActive ? 1 + 0.08 * pulse : 1));
        ctx.save();
        ctx.translate(w.bx, w.by);
        if (isActive) {
          ctx.shadowColor = '#ffffff';
          ctx.shadowBlur = 16 + 14 * pulse;
        }
        text(w.word, 0, 2, `700 ${fs}px ${FONT}`, '#ffffff', 'center');
        ctx.restore();
      } else {
        // Before onset: just a small standby light dot
        circle(w.bx, w.by, 7, `rgba(255,255,255,${(0.25 + 0.15 * pulse).toFixed(3)})`);
      }
    }
  }

  function drawSlingshots(t) {
    const pulse = beatPulseAt(t);
    const drawSling = (x, flip) => {
      ctx.save();
      ctx.translate(x, 1520);
      ctx.scale(flip ? -1 : 1, 1);
      ctx.beginPath();
      ctx.moveTo(0, -70);
      ctx.lineTo(110, 60);
      ctx.lineTo(-30, 60);
      ctx.closePath();
      ctx.fillStyle = '#1c1c34';
      ctx.fill();
      ctx.strokeStyle = C.sling;
      ctx.globalAlpha = 0.6 + 0.4 * pulse;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();
    };
    drawSling(180, false);
    drawSling(900, true);
  }

  function drawFlippers(t) {
    const flip = flipPulseAt(t);
    const drawFlipper = (px, py, restDeg, flippedDeg) => {
      const deg = restDeg + (flippedDeg - restDeg) * flip;
      const rad = (deg * Math.PI) / 180;
      const tx = px + Math.cos(rad) * LAYOUT.flipperLen;
      const ty = py + Math.sin(rad) * LAYOUT.flipperLen;
      ctx.strokeStyle = C.flipperEdge;
      ctx.lineWidth = 30;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.strokeStyle = C.flipper;
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      circle(px, py, 14, '#2a2a44');
    };
    // Left: rest 155° (tip down-left), flipped 205° (tip up-left)
    drawFlipper(380, LAYOUT.flipperY, 155, 205);
    // Right: rest 25° (tip down-right), flipped -25° (tip up-right)
    drawFlipper(700, LAYOUT.flipperY, 25, -25);
    // Drain pit between the flippers
    ctx.fillStyle = '#05050c';
    ctx.beginPath();
    ctx.ellipse(540, 1700, 130, 26, 0, 0, TAU);
    ctx.fill();
    text('DRAIN', 540, 1700, `400 18px ${FONT}`, '#3a3a55', 'center');
  }

  function drawBallAt(pos, alpha, scale) {
    ctx.save();
    ctx.globalAlpha = alpha;
    // Shadow on the felt
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(pos.x + 4, pos.y + 12, LAYOUT.ballR * 0.9 * scale, LAYOUT.ballR * 0.45 * scale, 0, 0, TAU);
    ctx.fill();
    const g = ctx.createRadialGradient(
      pos.x - 8 * scale, pos.y - 10 * scale, 2,
      pos.x, pos.y, LAYOUT.ballR * scale
    );
    g.addColorStop(0, C.ballHi);
    g.addColorStop(0.55, C.ballMid);
    g.addColorStop(1, C.ballLo);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, LAYOUT.ballR * scale, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawBalls(t) {
    // Motion trail (main ball, last 7 positions)
    for (let k = 7; k >= 1; k--) {
      const p = ballAt(t - 0.016 * k);
      drawBallAt(p, 0.26 * (1 - k / 8), 1 - 0.45 * (k / 7));
    }
    // Multiball extra balls (chorus window only, fade in/out)
    const mb = t >= MULTIBALL.t0 && t < MULTIBALL.t1;
    const mbFadeOut = t >= MULTIBALL.t1 ? Math.max(0, 1 - (t - MULTIBALL.t1) / 0.34) : 1;
    if (mb || (t >= MULTIBALL.t1 && mbFadeOut > 0)) {
      const fadeIn = mb ? smoothstep(MULTIBALL.t0, MULTIBALL.t0 + 0.18, t) : 1;
      const a = fadeIn * mbFadeOut;
      if (a > 0.01) {
        drawBallAt(ballAt(t + 0.18, 0, 55), a * 0.95, 0.92);
        drawBallAt(ballAt(t - 0.18, 0, -55), a * 0.95, 0.92);
      }
    }
    // Main ball
    drawBallAt(ballAt(t), 1, 1);
  }

  function drawOutro(t) {
    if (t < 9.0) return;
    const a = smoothstep(9.0, 9.4, t);
    ctx.save();
    ctx.globalAlpha = a * 0.90;
    rect(60, 660, 960, 480, '#05050c');
    ctx.globalAlpha = a;
    ctx.strokeStyle = C.rail;
    ctx.lineWidth = 3;
    ctx.strokeRect(61, 661, 960, 480);
    ctx.save();
    ctx.shadowColor = C.rail;
    ctx.shadowBlur = 26;
    text('ABOUT YOU?', 540, 800, `700 96px ${FONT}`, '#ffffff', 'center');
    ctx.restore();
    text(`FINAL SCORE ${String(scoreAt(t)).padStart(6, '0')}`, 540, 920, `700 44px ${FONT}`, C.led, 'center');
    const blink = (t * 2) % 1 < 0.6;
    if (blink) text('INSERT COIN — PLAY AGAIN?', 540, 1020, `400 30px ${FONT}`, C.textDim, 'center');
    ctx.restore();
  }

  function drawTiltBanner(t) {
    const tilt = tiltAt(t);
    if (tilt <= 0 && t >= TILT.t0 + TILT.dur) return;
    if (t < TILT.t0) return;
    // Red flash overlay (screen space, after camera restore — drawn by caller)
    const flash = tilt;
    ctx.save();
    ctx.globalAlpha = flash * 0.28;
    rect(0, 0, W, H, C.tiltRed);
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.shadowColor = C.tiltRed;
    ctx.shadowBlur = 40;
    text(TILT.text, 540, 760, `700 150px ${FONT}`, '#ffffff', 'center');
    ctx.restore();
    text(TILT.sub, 540, 880, `400 40px ${FONT}`, '#ffd7d7', 'center');
    ctx.restore();
  }

  function renderAtTime(rawT) {
    const t = clamp(rawT, 0, META.duration);
    const fadeIn = smoothstep(0, 0.15, t);
    const fadeOut = 1 - smoothstep(10.05, 10.5, t);
    const cam = cameraAt(t);
    // TILT shake: deterministic jitter decaying over the TILT window
    const tilt = tiltAt(t);
    const shX = tilt * 14 * Math.sin(t * 90);
    const shY = tilt * 10 * Math.sin(t * 77);
    ctx.save();
    ctx.globalAlpha = fadeIn * fadeOut;
    ctx.clearRect(0, 0, W, H);
    // Oversized background so zoomed edges never show a gap
    rect(-400, -700, W + 800, H + 1400, C.cabinet);
    ctx.translate(W / 2 + shX, H / 2 + shY);
    ctx.scale(cam.s, cam.s);
    ctx.translate(-cam.cx, -cam.cy);
    drawCabinet(t);
    drawPanel(t);
    drawBumpers(t);
    drawSlingshots(t);
    drawFlippers(t);
    drawBalls(t);
    drawOutro(t);
    ctx.restore();
    // TILT banner + flash in screen space (always full-frame)
    ctx.save();
    ctx.globalAlpha = fadeIn * fadeOut;
    drawTiltBanner(t);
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
