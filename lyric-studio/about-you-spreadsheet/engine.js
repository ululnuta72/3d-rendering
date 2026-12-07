// ============================================================================
// SPREADSHEET LYRIC STUDIO — 2D canvas engine (dark Excel UI, 1080x1920)
// Same render contract as vscode-lyric-studio's engine.js:
//   createTypographyEngine(canvas) -> { meta, renderAtTime(t), resetState() }
//   renderAtTime(t) is a PURE function of t (deterministic per frame) and
//   returns { finite: true }. The render script drives it via window.__seek.
// V2 (7 Des 2026 — user verdict on v1: "no effects at all"): the camera is
// ALWAYS moving — slow drift + zoom into the active cell on each sung word,
// a quick zoom to the formula bar on each line change — and every beat
// (BPM 96) punches: the active cell pulses, the chart bars SLAM, a row
// sweep crosses the active row. The cursor FLIES (eased glide) between
// cells instead of jumping. Camera = canvas transforms, all eased, all a
// pure function of t (deterministic per frame, seek-safe).
// No WebGL — plain 2D canvas, so per-frame cost is tiny (text + rects).
// ============================================================================

import * as CHOREO from './choreography.js';

const { META, WORDS, FORMULA_SEGMENTS, DIV_ZERO, CHART, LAYOUT } = CHOREO;

const W = 1080;
const H = 1920;

// Colors — dark Excel
const C = {
  gridBg: '#1f1f1f',
  chromeBg: '#2d2d2d',
  formulaBg: '#262626',
  gridline: '#333333',
  headerText: '#c8c8c8',
  rowNum: '#808080',
  text: '#ffffff',
  textDim: '#e8e8e8',
  grey: '#9a9a9a',
  faint: '#666666',
  green: '#217346',
  greenBright: '#33C481',
  greenFill: 'rgba(51,196,129,0.10)',
  barDone: '#217346',
  barNow: '#33C481',
  chartBg: '#242424',
  chartBorder: '#3a3a3a',
  divBg: 'rgba(255,90,90,0.12)',
  divText: '#ff6b6b',
  strGold: '#d7ba7d',
  statusBg: '#217346',
};

const FONT = '"CascadiaCodeLocal", monospace';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smoothstep = (a, b, x) => {
  const u = clamp((x - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
};
const easeOutCubic = (u) => 1 - Math.pow(1 - clamp(u, 0, 1), 3);

// Column x-positions (gutter + widths)
const colX = [LAYOUT.gutterW];
for (const w of LAYOUT.colWidths) colX.push(colX[colX.length - 1] + w);
const rowTop = (i) => LAYOUT.gridTop + i * LAYOUT.rowH; // i = 0-based row index
const cellRect = (row, col) => ({
  x: colX[col],
  y: rowTop(row),
  w: LAYOUT.colWidths[col],
  h: LAYOUT.rowH,
});

// --- V2 camera -------------------------------------------------------------
// Keyframes { t, cx, cy, s, ease } — ease applies to the segment STARTING
// at this keyframe: 'hold' = sit on the shot, rush to the next at the end
// (one shot per sung word); 'smooth' = smoothstep across the whole segment
// (drifts, line-change zooms, outro pull-backs). Cell centers: A2 (135,408),
// B2 (275,408), C2 (410,408), D2 (515,408), E2 (610,408), F2 (780,408),
// H2 #DIV/0! (992,408), A3 (135,504), B3 (275,504); formula bar (540,166);
// chart (540,850). No static hold longer than ~2s; framing changes every
// 2-3s. Scale never drops below 1.0 (never zoom out past the full sheet).
const CAM_KEYS = [
  { t: 0.00, cx: 540, cy: 960, s: 1.00, ease: 'smooth' }, // full sheet
  { t: 0.28, cx: 135, cy: 408, s: 1.30, ease: 'hold' },   // Do
  { t: 0.56, cx: 275, cy: 408, s: 1.30, ease: 'hold' },   // you
  { t: 0.88, cx: 410, cy: 408, s: 1.30, ease: 'hold' },   // think
  { t: 1.50, cx: 515, cy: 408, s: 1.35, ease: 'hold' },   // I
  { t: 2.52, cx: 610, cy: 408, s: 1.30, ease: 'hold' },   // have
  { t: 3.12, cx: 886, cy: 408, s: 1.25, ease: 'smooth' }, // forgotten + #DIV/0!
  { t: 4.00, cx: 780, cy: 408, s: 1.35, ease: 'smooth' }, // settle on F2
  { t: 5.27, cx: 540, cy: 166, s: 1.55, ease: 'smooth' }, // formula bar, line change
  { t: 5.70, cx: 135, cy: 504, s: 1.30, ease: 'hold' },   // About
  { t: 6.40, cx: 275, cy: 504, s: 1.35, ease: 'hold' },   // you?
  { t: 7.26, cx: 540, cy: 850, s: 1.15, ease: 'smooth' }, // pull back to chart
  { t: 9.00, cx: 540, cy: 850, s: 1.10, ease: 'smooth' }, // settle, Saved
  { t: 10.50, cx: 540, cy: 960, s: 1.05, ease: 'smooth' },// final wide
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

// --- V2 beat punch (BPM 96, beat every 0.625s, phase 0.6083) ---------------
const BEAT_INTERVAL = 60 / META.bpm;
function beatPulseAt(t) {
  // 1.0 exactly on the beat, linear decay to 0 over 0.22s. 0 before the
  // first beat of the clip.
  const k = Math.floor((t - META.beatPhase) / BEAT_INTERVAL);
  if (k < 0) return 0;
  return Math.max(0, 1 - (t - (META.beatPhase + k * BEAT_INTERVAL)) / 0.22);
}
function beatSweepAt(t) {
  // 0..1 progress through the current beat interval (row-sweep position).
  const k = Math.floor((t - META.beatPhase) / BEAT_INTERVAL);
  if (k < 0) return 0;
  return clamp((t - (META.beatPhase + k * BEAT_INTERVAL)) / BEAT_INTERVAL, 0, 1);
}

// --- V2 flying cursor ------------------------------------------------------
// Selection rect (TOP-LEFT corner + size) gliding from the previous
// word's cell to the current word's cell over 0.18s after each onset —
// pure function of t. The draw code uses x/y as top-left, so this must
// return top-left, not the cell center.
function selectionRectAt(t) {
  let idx = -1;
  for (let i = 0; i < WORDS.length; i++) {
    if (t >= WORDS[i].t0 && t < WORDS[i].t1) { idx = i; break; }
  }
  if (idx === -1) idx = t < WORDS[0].t0 ? 0 : WORDS.length - 1;
  const w = WORDS[idx];
  const cur = cellRect(w.row, w.col);
  const curC = { x: cur.x, y: cur.y, w: cur.w, h: cur.h };
  if (idx === 0 || t - w.t0 >= 0.18) return curC;
  const prev = WORDS[idx - 1];
  const pr = cellRect(prev.row, prev.col);
  const prevC = { x: pr.x, y: pr.y, w: pr.w, h: pr.h };
  const u = easeOutCubic((t - w.t0) / 0.18);
  return {
    x: prevC.x + (curC.x - prevC.x) * u,
    y: prevC.y + (curC.y - prevC.y) * u,
    w: prevC.w + (curC.w - prevC.w) * u,
    h: curC.h,
  };
}

function activeWordAt(t) {
  for (const w of WORDS) if (t >= w.t0 && t < w.t1) return w;
  return null;
}
function nameBoxAt(t) {
  const w = activeWordAt(t);
  if (w) return w.cell;
  if (t < WORDS[0].t0) return WORDS[0].cell;
  return WORDS[WORDS.length - 1].cell;
}
function formulaLineAt(t) {
  return t >= 5.27 ? 'B' : 'A';
}
function statusAt(t) {
  if (t >= 9.0) return 'Saved \u2713 — About You.xlsx';
  if (t >= DIV_ZERO.t0 && t < 5.27) return "#DIV/0! — can't divide the feeling";
  if (t >= WORDS[0].t0 && t < WORDS[WORDS.length - 1].t1) return 'Enter';
  return 'Ready';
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
  function line(x0, y0, x1, y1, color, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  }

  function drawChrome(t) {
    // Title bar
    rect(0, 0, W, 64, C.green);
    text('About You.xlsx — Excel', 28, 33, `600 30px ${FONT}`, '#ffffff');
    text('—  □  ×', W - 28, 33, `400 28px ${FONT}`, 'rgba(255,255,255,0.85)', 'right');

    // Ribbon
    rect(0, 64, W, 64, C.chromeBg);
    const tabs = ['File', 'Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review'];
    const tabX = [28, 110, 210, 310, 480, 620, 710];
    tabs.forEach((tab, i) => {
      const active = tab === 'Formulas';
      text(tab, tabX[i], 97, `${active ? '700' : '400'} 24px ${FONT}`, active ? '#ffffff' : '#b0b0b0');
      if (active) rect(tabX[i], 122, ctx.measureText(tab).width, 4, C.greenBright);
    });

    // Formula bar
    rect(0, 128, W, 76, C.formulaBg);
    line(0, 128, W, 128, C.gridline);
    line(0, 204, W, 204, C.gridline);
    // Name box
    rect(16, 144, 124, 44, '#1e1e1e');
    ctx.strokeStyle = C.gridline;
    ctx.lineWidth = 1;
    ctx.strokeRect(16.5, 144.5, 124, 44);
    text(nameBoxAt(t), 78, 167, `400 28px ${FONT}`, '#ffffff', 'center');
    text('fx', 164, 167, `italic 400 28px ${FONT}`, C.grey);
    // Formula text (segments of the current line, revealed on sung time)
    const lineId = formulaLineAt(t);
    let fx = 210;
    const segs = FORMULA_SEGMENTS.filter((s) => (s.line || 'A') === lineId && s.t0 <= t);
    const segColor = { fn: C.greenBright, str: C.strGold, plain: C.textDim, punct: C.grey };
    ctx.font = `400 30px ${FONT}`;
    for (const s of segs) {
      ctx.fillStyle = segColor[s.color] || C.textDim;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(s.text, fx, 167);
      fx += ctx.measureText(s.text).width;
    }
    // Blinking caret while the line is being typed
    const lineEnd = lineId === 'A' ? 5.27 : 7.26;
    if (t >= WORDS[0].t0 && t < lineEnd && (t * 2.5) % 1 < 0.6) {
      rect(fx + 3, 150, 3, 34, '#ffffff');
    }
  }

  function drawGrid(t) {
    const active = activeWordAt(t);
    // Column header row
    rect(0, 204, W, 60, C.chromeBg);
    // Corner select-all triangle
    ctx.fillStyle = C.rowNum;
    ctx.beginPath();
    ctx.moveTo(28, 226);
    ctx.lineTo(46, 226);
    ctx.lineTo(37, 243);
    ctx.closePath();
    ctx.fill();
    LAYOUT.colLetters.forEach((letter, i) => {
      const isActiveCol = active && active.col === i;
      if (isActiveCol) rect(colX[i], 204, LAYOUT.colWidths[i], 60, '#3d3d3d');
      text(letter, colX[i] + LAYOUT.colWidths[i] / 2, 235,
        `${isActiveCol ? '700' : '400'} ${i === 6 ? 22 : 26}px ${FONT}`,
        isActiveCol ? '#ffffff' : C.headerText, 'center');
    });
    line(0, 264, W, 264, C.gridline);

    // Row numbers + gridlines
    for (let r = 0; r < LAYOUT.rowCount; r++) {
      const y0 = rowTop(r);
      const isActiveRow = active && active.row === r;
      if (isActiveRow) rect(0, y0, LAYOUT.gutterW, LAYOUT.rowH, '#3d3d3d');
      text(String(r + 1), LAYOUT.gutterW - 12, y0 + LAYOUT.rowH / 2,
        `${isActiveRow ? '700' : '400'} 24px ${FONT}`,
        isActiveRow ? '#ffffff' : C.rowNum, 'right');
      line(LAYOUT.gutterW, y0 + LAYOUT.rowH, W, y0 + LAYOUT.rowH, C.gridline);
    }
    for (let c = 0; c <= LAYOUT.colWidths.length; c++) {
      line(colX[c], 204, colX[c], rowTop(LAYOUT.rowCount), C.gridline);
    }
    line(LAYOUT.gutterW, 204, LAYOUT.gutterW, rowTop(LAYOUT.rowCount), C.gridline);

    // Row 1 label
    text('LYRICS', colX[0] + LAYOUT.cellPadX, rowTop(0) + LAYOUT.rowH / 2,
      `400 24px ${FONT}`, C.rowNum);

    // Row sweep on every beat: a translucent green band glides across the
    // active row, left to right, once per beat interval.
    if (active && t >= META.beatPhase) {
      const sweep = beatSweepAt(t);
      const bandX = LAYOUT.gutterW + sweep * (W - LAYOUT.gutterW);
      ctx.fillStyle = `rgba(51,196,129,${(0.10 * (1 - sweep)).toFixed(3)})`;
      ctx.fillRect(bandX - 60, rowTop(active.row), 120, LAYOUT.rowH);
    }

    // Word cells — the selection border FLIES (glides) between cells; the
    // active word punches on every beat (text scale + border + fill).
    const sel = active ? selectionRectAt(t) : null;
    const pulse = active ? beatPulseAt(t) : 0;
    for (const w of WORDS) {
      if (t < w.t0) continue;
      const r = cellRect(w.row, w.col);
      const isActive = active === w;
      if (isActive && sel) {
        ctx.fillStyle = `rgba(51,196,129,${(0.10 + 0.10 * pulse).toFixed(3)})`;
        ctx.fillRect(sel.x, sel.y, sel.w, sel.h);
        ctx.strokeStyle = C.greenBright;
        ctx.lineWidth = 3 + 3 * pulse;
        ctx.strokeRect(sel.x + 1.5, sel.y + 1.5, sel.w - 3, sel.h - 3);
      }
      // Pop-in on onset (first 0.08s) + beat punch on the active word
      const popAge = t - w.t0;
      const px = popAge < 0.08 ? 1 + 0.10 * (1 - popAge / 0.08) : 1;
      const fs = Math.round(LAYOUT.fontPx * px * (isActive ? 1 + 0.07 * pulse : 1));
      ctx.font = `600 ${fs}px ${FONT}`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(w.word, r.x + LAYOUT.cellPadX, r.y + r.h / 2);
      // Caret after the word while it is sung
      if (isActive && (t * 2.5) % 1 < 0.6) {
        const tw = ctx.measureText(w.word).width;
        rect(r.x + LAYOUT.cellPadX + tw + 5, r.y + r.h / 2 - 20, 3, 40, C.greenBright);
      }
    }

    // The one error joke: H2 = #DIV/0! appears on "forgotten" (t >= 3.12)
    if (t >= DIV_ZERO.t0) {
      const r = cellRect(DIV_ZERO.row, DIV_ZERO.col);
      rect(r.x, r.y, r.w, r.h, C.divBg);
      text(DIV_ZERO.text, r.x + LAYOUT.cellPadX, r.y + r.h / 2,
        `700 ${LAYOUT.fontPx}px ${FONT}`, C.divText);
      // Excel error-indicator triangle (top-right corner of the cell)
      ctx.fillStyle = '#ff4d4d';
      ctx.beginPath();
      ctx.moveTo(r.x + r.w - 2, r.y + 2);
      ctx.lineTo(r.x + r.w - 14, r.y + 2);
      ctx.lineTo(r.x + r.w - 2, r.y + 14);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawChart(t) {
    // Floating Excel chart object over the empty grid
    rect(94, 624, 900, 460, '#1a1a1a'); // fake drop shadow
    rect(90, 620, 900, 460, C.chartBg);
    ctx.strokeStyle = C.chartBorder;
    ctx.lineWidth = 2;
    ctx.strokeRect(91, 621, 900, 460);
    text(CHART.title, 120, 665, `700 28px ${FONT}`, '#ffffff');

    const baseY = 1000;
    const maxH = 300;
    const barW = 64;
    const gap = 44;
    const x0 = 130;
    // faint horizontal gridlines
    for (const frac of [1 / 3, 2 / 3, 1]) {
      line(120, baseY - maxH * frac, 960, baseY - maxH * frac, '#2e2e2e');
    }
    line(120, baseY, 960, baseY, C.chartBorder);
    WORDS.forEach((w, i) => {
      const dur = w.t1 - w.t0;
      const full = (dur / CHART.maxValue) * maxH;
      // SLAM: 70% of the height in the first 0.18s, the rest settles over
      // the word — plus a beat punch on the bar being sung.
      const age = t - w.t0;
      const grow = 0.7 * smoothstep(0, 0.18, age) + 0.3 * easeOutCubic(age / dur);
      const isNow = t >= w.t0 && t < w.t1;
      const h = full * grow * (isNow ? 1 + 0.06 * beatPulseAt(t) : 1);
      const bx = x0 + i * (barW + gap);
      const isDone = t >= w.t1;
      if (h > 0.5) {
        rect(bx, baseY - h, barW, h, isNow ? C.barNow : C.barDone);
      } else {
        ctx.strokeStyle = C.chartBorder;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx + 1, baseY - full + 1, barW - 2, full - 2);
      }
      // value label once the bar is complete
      if (isDone) {
        text(`${dur.toFixed(2)}s`, bx + barW / 2, baseY - full - 14,
          `400 20px ${FONT}`, C.grey, 'center');
      }
      // word label (x-axis)
      text(w.word, bx + barW / 2, 1025, `400 22px ${FONT}`, '#a0a0a0', 'center');
    });
  }

  function drawTabsAndStatus(t) {
    // Sheet tabs
    const tabs = [
      { name: 'Verse', x: 60, w: 150, active: false },
      { name: 'Chorus', x: 210, w: 170, active: true },
      { name: 'Bridge', x: 380, w: 150, active: false },
    ];
    for (const tab of tabs) {
      if (tab.active) {
        rect(tab.x, 1800, tab.w, 64, '#3a3a3a');
        rect(tab.x, 1800, tab.w, 4, C.greenBright);
      }
      text(tab.name, tab.x + tab.w / 2, 1833,
        `${tab.active ? '700' : '400'} 26px ${FONT}`,
        tab.active ? '#ffffff' : '#909090', 'center');
    }
    text('+', 555, 1833, `400 28px ${FONT}`, '#909090', 'center');
    line(0, 1864, W, 1864, C.gridline);
    // Status bar
    rect(0, 1864, W, 56, C.statusBg);
    text(statusAt(t), 28, 1893, `400 24px ${FONT}`, '#ffffff');
    text('100%   About You.xlsx', W - 28, 1893, `400 24px ${FONT}`, '#ffffff', 'right');
  }

  function renderAtTime(rawT) {
    const t = clamp(rawT, 0, META.duration);
    const fadeIn = smoothstep(0, 0.15, t);
    const fadeOut = 1 - smoothstep(10.05, 10.5, t);
    const cam = cameraAt(t);
    ctx.save();
    ctx.globalAlpha = fadeIn * fadeOut;
    ctx.clearRect(0, 0, W, H);
    // Oversized background so zoomed edges never show a gap (max zoom 1.55
    // on the formula bar shows scene y down to -453).
    rect(-400, -700, W + 800, H + 1400, C.gridBg);
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.s, cam.s);
    ctx.translate(-cam.cx, -cam.cy);
    drawChrome(t);
    drawGrid(t);
    drawChart(t);
    drawTabsAndStatus(t);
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
