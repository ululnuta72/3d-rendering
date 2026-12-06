// ============================================================================
// VS CODE LYRIC STUDIO — "About You" — The 1975 (SAMPLE / SHAKEDOWN, 10.5s)
// Clip: iTunes 30s preview, preview-relative 10.0-20.5s = song 174.0-184.5s
//   Line A: "Do you think I have forgotten"  (LRCLIB 174.28, clip 0.28-5.27)
//   Line B: "About you?"                    (LRCLIB 179.27, clip 5.27-7.26)
// Word timings: faster-whisper small + official-lyrics prompt, anchored to
// LRCLIB line starts (0.28 / 5.27) — see assets/word_timings.json.
// The small model merged "forgotten"+"About" into one blob (3.12-6.40); split
// at the LRCLIB line-B anchor 5.27 (vocal onset cluster 5.33-5.67 confirms).
// "I" is held ~1.02s (1.50-2.52) — the one allowed stretched short token.
// Terminal Dive: 8.00-9.20 (after last word ends 7.26), wide outro to 10.5s.
// ============================================================================

export const META = {
  title: 'aboutYou.ts',
  artist: 'The 1975',
  author: 'ABOUT YOU',
  brandTab: 'the1975.ts',
  fnName: 'aboutYou',
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 10.5,
  totalFrames: 1260,
  bpm: 96.0,
  beatPhase: 0.6083,
  gitBumpAt: 4.00,            // liveReplace commits: 'remembered' -> 'forgotten'
  errorTimes: [3.20],
  clearErrorAt: 8.65,         // clears errors when terminal finishes `bun run`
  // ── IDE identity ──
  fileIcon: 'TS',
  langLabel: 'TypeScript',
  tabIconCol: '#fbbf24',
  tab2IconCol: '#fb7185',
  accentCol: '#fbbf24',
  // ── TikTok-Pro Signature UI ──
  caretFlare: true,
  termTabs: ['PROBLEMS', 'OUTPUT', 'TERMINAL', 'DEBUG CONSOLE'],
  statusBarBg: '#d4a017',
  statusBranchBg: 'rgba(0,0,0,0.18)',
  statusBarDarkText: true,
  statusBranch: '⎇ main*',
  // ── Mood & highlight ──
  moodShift: [8.0, 9.2],
  flareWindow: [0.28, 4.0, 5.27, 8.0],
  highlightWord: 'forgotten',
  highlightAt: 4.0,
  // ── Look knobs ──
  blurAmount: 1.45,
  monitorFx: 1.0,
  darkFx: 0.35,
  darkDesat: 0.0,
  camBold: 1.65,
  // ── Editor scroll ──
  scrollKeepRow: 5,
  seed: 2026,
};

// Warm Cinema High-Contrast Syntax Palette (Orange / Gold / Coral / Electric Teal)
export const PALETTE = {
  kw: '#ff6b35',
  fn: '#fbbf24',
  obj: '#f8fafc',
  strGold: '#fb7185',
  strGreen: '#34d399',
  teal: '#2dd4bf',
  orange: '#fb923c',
  danger: '#ff4d6d',
  white: '#f1f5f9',
  punct: '#94a3b8',
  brGold: '#fbbf24',
  brViolet: '#f472b6',
  brCyan: '#2dd4bf',
  comment: '#64748b',
  backing: '#fb7185',
  gutter: '#334155',
  gutterAct: '#94a3b8',
};

export const EXPLORER_FILES = [
  { indent: 1, icon: '▾', iconCol: '#fbbf24', name: 'src', col: '#e2e8f0' },
  { indent: 2, icon: 'TS', iconCol: '#fbbf24', name: META.title, col: '#ffffff', active: true, git: 'M' },
  { indent: 2, icon: 'TS', iconCol: '#fb7185', name: META.brandTab, col: '#94a3b8' },
  { indent: 2, icon: 'TS', iconCol: '#2dd4bf', name: 'memories.d.ts', col: '#64748b' },
  { indent: 1, icon: '{}', iconCol: '#fb923c', name: 'package.json', col: '#64748b' },
  { indent: 1, icon: 'M↓', iconCol: '#61afef', name: 'README.md', col: '#64748b' },
];

export const TERMINAL_LOGS = [
  { t0: 3.30, t1: 3.75, prefix: 'error ', pCol: '#ff4d6d', text: 'ln 3: forgotten is undefined', col: '#fca5a5' },
  { t0: 8.05, t1: 8.45, prefix: '~/about-you → ', pCol: '#2dd4bf', text: 'bun run aboutYou.ts', col: '#ffffff' },
  { t0: 8.65, t1: 9.05, prefix: '✓ ', pCol: '#34d399', text: 'done — 0 errors', col: '#34d399' },
];

export const IMPACT_TIMES = [
  { t: 0.28, s: 1.00 },
  { t: 0.88, s: 1.25 },
  { t: 4.00, s: 1.38 },
  { t: 5.27, s: 1.45 },
];

export const ERROR_GLITCH_WINDOWS = [
  { t0: 3.96, t1: 4.16, strength: 0.85 },  // liveReplace commits 'forgotten'
  { t0: 8.55, t1: 8.75, strength: 0.90 },  // terminal execution glitch
];

export const RACK_FOCUS_WINDOWS = [
  { t0: 0.00, t1: 0.55, shift: 58.0, mode: 'intro' },
  { t0: 5.27, t1: 6.00, shift: 62.0 },
  { t0: 9.20, t1: 10.50, shift: 60.0, mode: 'outro' },
];

const tok = (text, color, t0, t1, opts = {}) => ({ text, color, t0, t1, ...opts });

// Hand-authored lines, verbatim left-to-right to Whisper word timestamps.
// Line A "Do you think I have forgotten" (0.28-5.27) / Line B "About you?" (5.27-7.26)
export const LINES = [
  {
    num: '01', indent: 0, cursorColor: '#ff6b35',
    tokens: [
      tok('async ', 'kw', 0.02, 0.08),
      tok('function ', 'kw', 0.08, 0.14),
      tok(META.fnName, 'fn', 0.14, 0.22, { hero: 1.25 }),
      tok('() ', 'brGold', 0.22, 0.24),
      tok('{', 'brViolet', 0.24, 0.27),
    ],
  },
  {
    num: '02', indent: 2, cursorColor: '#fbbf24',
    ghostText: { colStart: 6, text: 'think(', tGhostStart: 0.50, tAccept: 0.88 },
    tokens: [
      tok('doYou', 'fn', 0.28, 0.86, { hero: 1.30, snapIn: true }),
      tok('.', 'punct', 0.86, 0.88),
      tok('think', 'fn', 0.88, 1.50, { hero: 1.35, snapIn: true, selectAt: 0.92, selectUntil: 1.50, selectCol: '#2dd4bf' }),
      tok('(', 'brGold', 1.46, 1.50),
    ],
  },
  {
    num: '03', indent: 4, cursorColor: '#fb7185',
    autocomplete: {
      anchorChar: 7,
      tOpen: 2.70,
      tSelect: 2.95,
      tAccept: 4.00,
      items: [
        { kind: 'ƒ', color: '#fbbf24', label: 'forgotten', sig: 'Memory' },
        { kind: '□', color: '#2dd4bf', label: 'have', sig: 'boolean' },
        { kind: '◇', color: '#fb7185', label: 'think', sig: 'void' },
      ],
    },
    liveReplace: {
      colStart: 7,
      oldText: 'remembered',
      oldColor: 'orange',
      tOldStart: 3.12,
      tOldEnd: 4.00,
      tSelectStart: 3.70,
      tReplaceAt: 4.00,
    },
    squiggle: { startChar: 7, endChar: 17, tStart: 3.20, color: '#ff4d6d' },
    badge: { text: '⊗ error: never forgotten', tStart: 5.40, color: '#ff4d6d' },
    tooltip: { colStart: 7, text: 'forgotten: ', typeText: 'never forget', t0: 4.10, t1: 5.30, borderCol: '#2dd4bf', typeCol: '#fb7185' },
    tokens: [
      tok('i', 'obj', 1.50, 2.52),
      tok('.', 'punct', 2.52, 2.54),
      tok('have', 'orange', 2.54, 3.12, { selectAt: 2.56, selectUntil: 3.12, selectCol: '#2dd4bf' }),
      tok('(', 'brGold', 3.12, 3.14),
      tok('forgotten', 'danger', 4.00, 5.27, { hero: 1.50, snapIn: true, selectAt: 4.10, selectUntil: 5.20, selectCol: '#2dd4bf' }),
      tok('(', 'brGold', 5.24, 5.27),
    ],
  },
  {
    num: '04', indent: 6, cursorColor: '#2dd4bf',
    ghostText: { colStart: 0, text: '"about you?"));', tGhostStart: 4.90, tAccept: 5.27 },
    tooltip: { colStart: 0, text: 'about you: ', typeText: 'Matty Healy — The 1975', t0: 5.60, t1: 6.85, borderCol: '#fbbf24', typeCol: '#fbbf24' },
    tokens: [
      tok('"about you?"', 'strGold', 5.27, 7.26, { hero: 1.45, snapIn: true, selectAt: 5.50, selectUntil: 7.00, selectCol: '#2dd4bf' }),
      tok(')', 'brGold', 7.26, 7.28),
      tok(')', 'brGold', 7.28, 7.30),
      tok(')', 'brGold', 7.30, 7.32),
      tok(';', 'brGold', 7.32, 7.34),
    ],
  },
  {
    num: '05', indent: 2, cursorColor: '#34d399',
    tokens: [
      tok('// about you', 'comment', 7.40, 7.60, { italic: true }),
    ],
  },
  {
    num: '06', indent: 0, cursorColor: '#ff6b35',
    tokens: [
      tok('}', 'brViolet', 7.62, 7.68),
    ],
  },
];

// Song-Synced Graph-Editor 3D Camera Choreography (macro 212-265 + IntelliSense pullback + Terminal Dive!)
export const CAMERA_SHOTS = [
  // Act I: Dramatic wide intro -> snapOut macro dive on "Do"
  { t: 0.00, dist: 760, yaw: -0.34, pitch: 0.18, roll: -0.06, fov: 44, trackX: 0.28, panBiasX: 18, panBiasY: -40, curve: 'snapOut' },
  { t: 0.30, dist: 245, yaw: -0.38, pitch: -0.04, roll: -0.09, fov: 40, trackX: 0.94, panBiasX: 16, panBiasY: 4, curve: 'float' },
  { t: 0.88, dist: 218, yaw: 0.24, pitch: -0.06, roll: 0.07, fov: 45, trackX: 0.96, panBiasX: 12, panBiasY: 2, curve: 'zolly' },
  { t: 1.50, dist: 260, yaw: -0.44, pitch: 0.04, roll: -0.10, fov: 39, trackX: 0.92, panBiasX: 18, panBiasY: 0, curve: 'whip' },
  // IntelliSense pullback (dist 365, panBiasY -34) while autocomplete is open
  { t: 2.70, dist: 365, yaw: -0.22, pitch: 0.04, roll: -0.04, fov: 42, trackX: 0.78, panBiasX: 26, panBiasY: -34, curve: 'float' },
  // Live Replace commit + 'forgotten' hero bloom
  { t: 4.00, dist: 260, yaw: 0.36, pitch: -0.08, roll: 0.09, fov: 46, trackX: 0.94, panBiasX: 24, panBiasY: 4, curve: 'snapOut' },
  // "About you?" hero string
  { t: 5.27, dist: 270, yaw: -0.36, pitch: 0.04, roll: -0.08, fov: 40, trackX: 0.92, panBiasX: 12, panBiasY: 4, curve: 'whip' },
  { t: 6.40, dist: 222, yaw: 0.32, pitch: -0.05, roll: 0.08, fov: 44, trackX: 0.94, panBiasX: 16, panBiasY: 6, curve: 'zolly' },
  // Hold on the closing code (comment + brace) before the dive
  { t: 7.60, dist: 235, yaw: -0.30, pitch: -0.03, roll: -0.07, fov: 43, trackX: 0.93, panBiasX: 14, panBiasY: 2, curve: 'float' },
  // TERMINAL DIVE (last ~2.5s): whip into terminal, hold, wide pull-out
  // NOTE: panBiasY -390 (not the template's -215): this file has only 6 lines,
  // so the dive's active line (L06, worldY -125) sits 175 units above the
  // template's 13-line active line — the dive must reach worldY ≈ -515
  // (terminal panel centre) => -515 - (-125) = -390.
  { t: 8.00, dist: 260, yaw: -0.28, pitch: -0.10, roll: -0.06, fov: 40, trackX: 0.20, panBiasX: -48, panBiasY: -390, curve: 'whip' },
  { t: 8.60, dist: 248, yaw: 0.14, pitch: -0.02, roll: 0.03, fov: 42, trackX: 0.15, panBiasX: -28, panBiasY: -395, curve: 'float' },
  { t: 9.20, dist: 690, yaw: -0.14, pitch: 0.12, roll: -0.02, fov: 43, trackX: 0.25, panBiasX: 10, panBiasY: -160, curve: 'snapOut' },
  { t: 10.00, dist: 790, yaw: -0.22, pitch: 0.16, roll: -0.03, fov: 44, trackX: 0.25, panBiasX: 10, panBiasY: -150, curve: 'float' },
];
