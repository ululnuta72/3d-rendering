// ─────────────────────────────────────────────────────────────────────────────
// VS Code Lyric Studio — choreography: "About You" — The 1975
// FULL CHORUS (42.0s). Clip = song-time 184.0–226.0s (bridge → final hook).
// 8 lyric lines (L1–L8), 54 words, anchored to LRCLIB (ground truth).
// Audio: full song from YouTube (tGv7CUutzqU), verified by transcription.
// Words = LRCLIB exactly; no translation / paraphrase / reorder.
// L9 ("About you", src 224.21s) is EXCLUDED — it starts during the outro
// and is masked by the 2s fade-out (audio silent by 39.8s).
// Backing vocals "(so don't let go)" / "(Don't let go)" are NOT separate
// sung-word tokens in Whisper — they are not represented as code words.
// ─────────────────────────────────────────────────────────────────────────────
// Structure (14 lines — 12–16 ideal, so the Terminal Dive geometry is the
// template's: last line index 13 → worldY −325 → panBiasY −190):
//   01 header  02 L1a  03 L1b  04 L2a  05 L2b  06 L3a  07 L3b  08 blank
//   09 L4  10 L5  11 L6  12 L7  13 L8  14 close
// Beats: the code is a function that checks whether it has forgotten her —
//   L1 "can't remember" (liveReplace: cantForget → cantRemember, with the
//   error squiggle + badge), L2 "heart surrender", L3 "miss you on a train
//   / in the morning", L4 "never know what to think about", L5 "think
//   about you", L6 "if (about) return you" (the answer), L7 "do you think
//   I have forgotten" (autocomplete completes "forgotten"), L8 "about
//   you?" (the question asked one last time, then the terminal runs it).
// ─────────────────────────────────────────────────────────────────────────────

export const META = {
  title: 'aboutYou.ts',
  artist: 'The 1975',
  author: 'ABOUT YOU',
  brandTab: 'the1975.ts',
  fnName: 'aboutYou',
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 42.0,
  totalFrames: 5040,
  bpm: 96.0,
  beatPhase: 0.6083,
  gitBumpAt: 5.12,
  errorTimes: [4.70],
  clearErrorAt: 38.90,
  fileIcon: 'TS',
  langLabel: 'TypeScript',
  tabIconCol: '#fbbf24',
  tab2IconCol: '#fb7185',
  accentCol: '#fbbf24',
  caretFlare: true,
  termTabs: ['Terminal', 'Problems', 'Output'],
  statusBarBg: '#d4a017',
  statusBranchBg: 'rgba(0,0,0,0.18)',
  statusBarDarkText: true,
  statusBranch: '⎇ main*',
  moodShift: [38.2, 39.8],
  flareWindow: [0.48, 5.12, 30.20, 38.2],
  highlightWord: 'forgotten',
  highlightAt: 34.02,
  blurAmount: 1.45,
  monitorFx: 1.0,
  darkFx: 0.35,
  darkDesat: 0.0,
  camBold: 1.65,
  scrollKeepRow: 14,
};

export const PALETTE = {
  kw: '#7dcfff',
  fn: '#fbbf24',
  obj: '#fb7185',
  strGold: '#fde68a',
  strGreen: '#7fe8a8',
  teal: '#2dd4bf',
  orange: '#fb923c',
  danger: '#ff4d6d',
  white: '#e6edf3',
  punct: '#8b949e',
  brGold: '#ffd166',
  brViolet: '#c4b5fd',
  brCyan: '#67e8f9',
  comment: '#6a737d',
  backing: '#8b949e',
  gutter: '#484f58',
  gutterAct: '#ffd166',
};

export const EXPLORER_FILES = [
  { name: 'src', type: 'folder', indent: 0 },
  { name: 'aboutYou.ts', type: 'file', indent: 1, active: true },
  { name: 'the1975.ts', type: 'file', indent: 1 },
  { name: 'memories.d.ts', type: 'file', indent: 1 },
  { name: 'package.json', type: 'file', indent: 0 },
  { name: 'README.md', type: 'file', indent: 0 },
];

// Token helper: tok(text, color, t0, t1, opts)
// selectAt/selectUntil are optional; hero = hero scale (1.15–1.55);
// snapIn = true marks a token whose appearance snaps in on a micro-UI accept.
function tok(text, color, t0, t1, opts = {}) {
  const t = { text, color, t0, t1 };
  if (opts.hero != null) t.hero = opts.hero;
  if (opts.snapIn) t.snapIn = true;
  if (opts.selectAt != null) t.selectAt = opts.selectAt;
  if (opts.selectUntil != null) t.selectUntil = opts.selectUntil;
  if (opts.selectCol != null) t.selectCol = opts.selectCol;
  return t;
}

export const LINES = [
  // ── 01 · header ──────────────────────────────────────────────────────────
  {
    num: '01', indent: 0, cursorColor: '#ff6b35',
    tokens: [
      tok('async ', 'kw', 0.02, 0.08),
      tok('function ', 'kw', 0.08, 0.14),
      tok('aboutYou', 'fn', 0.14, 0.22, { hero: 1.25 }),
      tok('() ', 'brGold', 0.22, 0.24),
      tok('{', 'brViolet', 0.24, 0.27),
    ],
  },
  // ── 02 · L1a "There was something" (clip 0.48–2.04) ─────────────────────
  {
    num: '02', indent: 2, cursorColor: '#fbbf24',
    ghostText: { colStart: 6, text: 'wasSomething(', tGhostStart: 0.55, tAccept: 0.90 },
    tokens: [
      tok('there', 'obj', 0.48, 0.88),
      tok('.', 'punct', 0.88, 0.90),
      tok('wasSomething', 'fn', 0.90, 2.04, { hero: 1.30, snapIn: true }),
      tok('(', 'brGold', 2.04, 2.06),
    ],
  },
  // ── 03 · L1b "'bout you that now I can't remember" (clip 2.04–5.60) ─────
  // liveReplace: the code first writes "cantForget", then corrects itself
  // to "cantRemember" exactly when "remember" is sung (5.12).
  {
    num: '03', indent: 2, cursorColor: '#fb7185',
    liveReplace: { colStart: 24, oldText: 'cantForget', oldColor: 'orange', tOldStart: 4.62, tOldEnd: 5.12, tSelectStart: 4.90, tReplaceAt: 5.12 },
    squiggle: { startChar: 24, endChar: 36, tStart: 4.62, color: '#ff4d6d' },
    badge: { text: '⊗ error: cannot forget', tStart: 5.60, color: '#ff4d6d' },
    tooltip: { colStart: 24, text: 'cantRemember: ', typeText: 'never forget', t0: 4.40, t1: 5.60, borderCol: '#2dd4bf', typeCol: '#fb7185' },
    tokens: [
      tok(`"'bout you"`, 'strGold', 2.04, 3.18, { hero: 1.35, snapIn: true, selectAt: 2.10, selectUntil: 3.10, selectCol: '#2dd4bf' }),
      tok(', ', 'punct', 3.18, 3.20),
      tok('that', 'obj', 3.18, 3.72),
      tok('.', 'punct', 3.72, 3.74),
      tok('now', 'fn', 3.72, 4.12),
      tok('(', 'brGold', 4.12, 4.14),
      tok('i', 'obj', 4.12, 4.62),
      tok('.', 'punct', 4.62, 4.64),
      tok('cantRemember', 'danger', 5.12, 5.56, { hero: 1.40, snapIn: true }),
      tok(')', 'brGold', 5.56, 5.58),
      tok(')', 'brGold', 5.58, 5.60),
    ],
  },
  // ── 04 · L2a "It's the same damn thing" (clip 5.67–8.19) ─────────────────
  {
    num: '04', indent: 2, cursorColor: '#2dd4bf',
    tokens: [
      tok(`it's`, 'obj', 5.67, 6.31),
      tok('.', 'punct', 6.31, 6.33),
      tok('the', 'obj', 6.31, 6.61),
      tok('.', 'punct', 6.61, 6.63),
      tok('sameDamnThing', 'fn', 6.63, 8.19, { hero: 1.25 }),
      tok('(', 'brGold', 8.19, 8.21),
    ],
  },
  // ── 05 · L2b "that made my heart surrender" (clip 8.19–10.44) ────────────
  {
    num: '05', indent: 4, cursorColor: '#34d399',
    tokens: [
      tok('that', 'obj', 8.19, 8.73),
      tok('.', 'punct', 8.73, 8.75),
      tok('made', 'fn', 8.73, 9.07),
      tok('(', 'brGold', 9.07, 9.09),
      tok('my', 'obj', 9.07, 9.65),
      tok('.', 'punct', 9.65, 9.67),
      tok('heart', 'obj', 9.65, 9.87),
      tok('.', 'punct', 9.87, 9.89),
      tok('surrender', 'orange', 9.87, 10.44, { hero: 1.30, snapIn: true, selectAt: 9.87, selectUntil: 10.44, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 10.44, 10.46),
      tok(')', 'brGold', 10.46, 10.48),
      tok(';', 'brGold', 10.48, 10.50),
    ],
  },
  // ── 06 · L3a "And I miss you on a train" (clip 10.44–12.58) ──────────────
  {
    num: '06', indent: 2, cursorColor: '#fbbf24',
    tokens: [
      tok('and', 'kw', 10.44, 10.74),
      tok('.', 'punct', 10.74, 10.76),
      tok('i', 'obj', 10.74, 10.98),
      tok('.', 'punct', 10.98, 11.00),
      tok('missYou', 'fn', 11.00, 11.66, { hero: 1.25 }),
      tok('(', 'brGold', 11.66, 11.68),
      tok('on', 'teal', 11.66, 12.02),
      tok(', ', 'punct', 12.02, 12.04),
      tok('"a train"', 'strGold', 12.04, 12.58),
      tok(')', 'brGold', 12.58, 12.60),
    ],
  },
  // ── 07 · L3b "I miss you in the morning" (clip 12.92–15.14) ──────────────
  {
    num: '07', indent: 2, cursorColor: '#ff4d6d',
    tokens: [
      tok('i', 'obj', 12.92, 13.14),
      tok('.', 'punct', 13.14, 13.16),
      tok('missYou', 'fn', 13.16, 14.16),
      tok('(', 'brGold', 14.16, 14.18),
      tok('in', 'teal', 14.16, 14.40),
      tok(', ', 'punct', 14.40, 14.42),
      tok('"the morning"', 'strGreen', 14.42, 15.14, { hero: 1.30, snapIn: true, selectAt: 14.50, selectUntil: 15.10, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 15.14, 15.16),
      tok(';', 'brGold', 15.16, 15.18),
    ],
  },
  // ── 08 · blank stanza divider ─────────────────────────────────────────────
  { num: '08', blank: true, indent: 0, tokens: [] },
  // ── 09 · L4 "I never know what to think about" (clip 15.56–19.04) ───────
  {
    num: '09', indent: 2, cursorColor: '#2dd4bf',
    ghostText: { colStart: 16, text: '.to.thinkAbout);', tGhostStart: 17.59, tAccept: 17.94 },
    tokens: [
      tok('i', 'obj', 15.56, 15.86),
      tok('.', 'punct', 15.86, 15.88),
      tok('neverKnow', 'fn', 15.88, 17.66, { hero: 1.35 }),
      tok('(', 'brGold', 17.66, 17.68),
      tok('what', 'orange', 17.66, 17.94),
      tok('.', 'punct', 17.94, 17.96),
      tok('to', 'obj', 17.94, 18.16),
      tok('.', 'punct', 18.16, 18.18),
      tok('thinkAbout', 'fn', 18.18, 19.04),
      tok(')', 'brGold', 19.04, 19.06),
      tok(';', 'brGold', 19.06, 19.08),
    ],
  },
  // ── 10 · L5 "I think about you" (clip 19.55–22.32) ────────────────────────
  {
    num: '10', indent: 2, cursorColor: '#fbbf24',
    tooltip: { colStart: 13, text: 'you: ', typeText: 'the one I miss', t0: 21.00, t1: 22.20, borderCol: '#fbbf24', typeCol: '#fbbf24' },
    tokens: [
      tok('i', 'obj', 19.55, 19.90),
      tok('.', 'punct', 19.90, 19.92),
      tok('thinkAbout', 'fn', 19.92, 20.94),
      tok('(', 'brGold', 20.94, 20.96),
      tok('you', 'obj', 20.94, 22.32),
      tok(')', 'brGold', 22.32, 22.34),
      tok(';', 'brGold', 22.34, 22.36),
    ],
  },
  // ── 11 · L6 "About you" (clip 25.14–28.20) — the answer ──────────────────
  {
    num: '11', indent: 2, cursorColor: '#34d399',
    tokens: [
      tok('if ', 'kw', 25.14, 25.20),
      tok('(', 'brGold', 25.20, 25.22),
      tok('about', 'obj', 25.22, 26.54, { hero: 1.35 }),
      tok(')', 'brGold', 26.54, 26.56),
      tok('return ', 'kw', 26.56, 26.60),
      tok('"you"', 'strGold', 26.60, 28.20, { hero: 1.45, snapIn: true }),
      tok(';', 'brGold', 28.20, 28.22),
    ],
  },
  // ── 12 · L7 "Do you think I have forgotten" (clip 30.20–34.78) — hook ───
  // Autocomplete completes "forgotten" exactly on the word (34.04).
  // NOTE: the "I" token (32.78–33.52, 0.74s) is the ONE allowed stretched
  // 1-char token (same pattern as the test's "I", 1.02s).
  {
    num: '12', indent: 2, cursorColor: '#fb7185',
    autocomplete: {
      anchorChar: 18, tOpen: 33.60, tSelect: 33.82, tAccept: 34.04,
      items: [
        { kind: 'ƒ', color: '#fbbf24', label: 'forgotten', sig: 'Memory' },
        { kind: '□', color: '#2dd4bf', label: 'forget', sig: 'verb' },
        { kind: '◇', color: '#fb7185', label: 'remember', sig: 'Memory' },
      ],
    },
    tooltip: { colStart: 20, text: 'forgotten: ', typeText: 'never forget', t0: 34.10, t1: 35.30, borderCol: '#2dd4bf', typeCol: '#fb7185' },
    tokens: [
      tok('doYou', 'fn', 30.20, 31.84, { hero: 1.30, snapIn: true }),
      tok('.', 'punct', 31.84, 31.86),
      tok('think', 'fn', 31.84, 32.78, { hero: 1.35 }),
      tok('(', 'brGold', 32.78, 32.80),
      tok('i', 'obj', 32.78, 33.52),
      tok('.', 'punct', 33.52, 33.54),
      tok('have', 'orange', 33.52, 34.02),
      tok('(', 'brGold', 34.02, 34.04),
      tok('"forgotten"', 'danger', 34.04, 34.78, { hero: 1.50, snapIn: true, selectAt: 34.10, selectUntil: 34.70, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 34.78, 34.80),
      tok(')', 'brGold', 34.80, 34.82),
      tok(';', 'brGold', 34.82, 34.84),
    ],
  },
  // ── 13 · L8 "About you?" (clip 35.16–37.58) — the question, last line ────
  {
    num: '13', indent: 2, cursorColor: '#2dd4bf',
    tokens: [
      tok('await ', 'kw', 35.16, 35.30),
      tok('ask', 'fn', 35.30, 35.40),
      tok('(', 'brGold', 35.40, 35.42),
      tok('"about you?"', 'strGold', 35.42, 37.58, { hero: 1.45, snapIn: true, selectAt: 35.50, selectUntil: 37.00, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 37.58, 37.60),
      tok(';', 'brGold', 37.60, 37.62),
    ],
  },
  // ── 14 · close ────────────────────────────────────────────────────────────
  {
    num: '14', indent: 0, cursorColor: '#ff6b35',
    tokens: [
      tok('}', 'brViolet', 37.70, 37.76),
    ],
  },
];

// Camera: 24 shots, gaps 0.48–2.64s (max 3.0s, min 0.28s).
// Macro shots (dist 218–260, panBiasY 0–6) sit on every line start; two
// wide flyovers (dist 545–560) cover the long L4→L5 and L5→L6 gaps; the
// autocomplete pullback (dist 365, panBiasY −34 at 33.60) sits inside the
// AC window [32.80, 34.39]; Terminal Dive at 38.20/38.80 (panBiasY
// −190/−195 = terminal centre −515 minus last-line worldY −325).
export const CAMERA_SHOTS = [
  { t: 0.00, dist: 760, yaw: -0.34, pitch: 0.18, roll: -0.06, fov: 44, trackX: 0.28, panBiasX: 18, panBiasY: -40, curve: 'snapOut' },
  { t: 0.48, dist: 245, yaw: -0.38, pitch: -0.04, roll: -0.09, fov: 40, trackX: 0.94, panBiasX: 16, panBiasY: 4, curve: 'float' },
  { t: 2.04, dist: 218, yaw: 0.24, pitch: -0.06, roll: 0.07, fov: 45, trackX: 0.96, panBiasX: 12, panBiasY: 2, curve: 'zolly' },
  { t: 4.62, dist: 260, yaw: -0.44, pitch: 0.04, roll: -0.10, fov: 39, trackX: 0.92, panBiasX: 18, panBiasY: 0, curve: 'whip' },
  { t: 5.67, dist: 235, yaw: 0.30, pitch: -0.05, roll: 0.06, fov: 42, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'float' },
  { t: 8.19, dist: 250, yaw: -0.28, pitch: 0.02, roll: -0.08, fov: 41, trackX: 0.95, panBiasX: 20, panBiasY: 5, curve: 'snapOut' },
  { t: 10.44, dist: 228, yaw: 0.36, pitch: -0.07, roll: 0.09, fov: 44, trackX: 0.94, panBiasX: 10, panBiasY: 2, curve: 'zolly' },
  { t: 12.92, dist: 255, yaw: -0.40, pitch: 0.03, roll: -0.07, fov: 40, trackX: 0.92, panBiasX: 22, panBiasY: 6, curve: 'whip' },
  { t: 15.56, dist: 240, yaw: 0.28, pitch: -0.04, roll: 0.05, fov: 43, trackX: 0.96, panBiasX: 16, panBiasY: 1, curve: 'float' },
  { t: 17.50, dist: 560, yaw: -0.18, pitch: 0.10, roll: -0.03, fov: 44, trackX: 0.50, panBiasX: 8, panBiasY: -20, curve: 'float' },
  { t: 19.55, dist: 232, yaw: -0.32, pitch: -0.06, roll: -0.08, fov: 42, trackX: 0.94, panBiasX: 18, panBiasY: 4, curve: 'snapOut' },
  { t: 21.00, dist: 248, yaw: 0.34, pitch: -0.03, roll: 0.06, fov: 41, trackX: 0.93, panBiasX: 14, panBiasY: 3, curve: 'zolly' },
  { t: 22.80, dist: 545, yaw: 0.20, pitch: 0.08, roll: 0.04, fov: 45, trackX: 0.45, panBiasX: 12, panBiasY: -24, curve: 'float' },
  { t: 25.14, dist: 238, yaw: -0.36, pitch: -0.05, roll: -0.09, fov: 40, trackX: 0.95, panBiasX: 16, panBiasY: 2, curve: 'whip' },
  { t: 27.60, dist: 252, yaw: 0.30, pitch: 0.04, roll: 0.07, fov: 43, trackX: 0.92, panBiasX: 20, panBiasY: 5, curve: 'float' },
  { t: 30.20, dist: 242, yaw: -0.30, pitch: -0.08, roll: -0.10, fov: 46, trackX: 0.94, panBiasX: 12, panBiasY: 4, curve: 'snapOut' },
  { t: 32.00, dist: 230, yaw: 0.38, pitch: -0.02, roll: 0.08, fov: 44, trackX: 0.95, panBiasX: 15, panBiasY: 3, curve: 'zolly' },
  { t: 33.60, dist: 365, yaw: -0.22, pitch: 0.04, roll: -0.04, fov: 42, trackX: 0.78, panBiasX: 26, panBiasY: -34, curve: 'float' },
  { t: 35.16, dist: 260, yaw: -0.36, pitch: 0.04, roll: -0.08, fov: 40, trackX: 0.92, panBiasX: 12, panBiasY: 4, curve: 'whip' },
  { t: 37.70, dist: 235, yaw: -0.30, pitch: -0.03, roll: -0.07, fov: 43, trackX: 0.93, panBiasX: 14, panBiasY: 2, curve: 'float' },
  { t: 38.20, dist: 260, yaw: -0.28, pitch: -0.10, roll: -0.06, fov: 40, trackX: 0.20, panBiasX: -48, panBiasY: -190, curve: 'whip' },
  { t: 38.80, dist: 248, yaw: 0.14, pitch: -0.02, roll: 0.03, fov: 42, trackX: 0.15, panBiasX: -28, panBiasY: -195, curve: 'float' },
  { t: 39.80, dist: 690, yaw: -0.14, pitch: 0.12, roll: -0.02, fov: 43, trackX: 0.25, panBiasX: 10, panBiasY: -160, curve: 'snapOut' },
  { t: 41.00, dist: 790, yaw: -0.22, pitch: 0.16, roll: -0.03, fov: 44, trackX: 0.25, panBiasX: 10, panBiasY: -150, curve: 'float' },
];

// Impacts: one per line start / hero word / terminal event, scale rising
// 1.00 → 1.55 (verse → climax), "forgotten" (34.02) the biggest.
export const IMPACT_TIMES = [
  { t: 0.48, s: 1.00 },
  { t: 2.04, s: 1.15 },
  { t: 4.62, s: 1.25 },
  { t: 5.67, s: 1.20 },
  { t: 8.19, s: 1.25 },
  { t: 10.44, s: 1.30 },
  { t: 12.92, s: 1.20 },
  { t: 15.56, s: 1.35 },
  { t: 19.55, s: 1.40 },
  { t: 25.14, s: 1.45 },
  { t: 30.20, s: 1.50 },
  { t: 34.02, s: 1.55 },
  { t: 35.16, s: 1.45 },
  { t: 38.20, s: 1.30 },
];

export const TERMINAL_LOGS = [
  { t0: 4.70, t1: 5.10, prefix: 'error ', pCol: '#ff4d6d', text: 'ln 3: cantForget is not defined', col: '#fca5a5' },
  { t0: 38.30, t1: 38.70, prefix: '~/about-you → ', pCol: '#2dd4bf', text: 'bun run aboutYou.ts', col: '#ffffff' },
  { t0: 38.90, t1: 39.30, prefix: '✓ ', pCol: '#34d399', text: 'done — 0 errors', col: '#34d399' },
];

export const ERROR_GLITCH_WINDOWS = [
  { t0: 5.12, t1: 5.32, strength: 0.85 },
  { t0: 38.85, t1: 39.05, strength: 0.90 },
];

export const RACK_FOCUS_WINDOWS = [
  { t0: 0.00, t1: 0.55, shift: 58.0, mode: 'intro' },
  { t0: 30.20, t1: 30.90, shift: 62.0 },
  { t0: 39.80, t1: 42.00, shift: 60.0, mode: 'outro' },
];
