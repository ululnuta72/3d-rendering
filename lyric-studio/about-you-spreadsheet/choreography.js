// ============================================================================
// SPREADSHEET LYRIC STUDIO — "About You" — The 1975 (SAMPLE / DEMO, 10.5s)
// NEW FORMAT (user-approved 7 Des 2026): the lyric video IS a spreadsheet.
// Same DNA as vscode-lyric-studio (software UI as music video, word-synced
// kinetic typography, 1080x1920 @120fps), but the audience is everyone who
// has ever opened a spreadsheet — not just programmers.
//
// Clip: iTunes 30s preview, preview-relative 10.0-20.5s = song 174.0-184.5s
//   Line A: "Do you think I have forgotten"  (LRCLIB 174.28, clip 0.28-5.27)
//   Line B: "About you?"                    (LRCLIB 179.27, clip 5.27-7.26)
// Word timings: VERIFIED assets/word_timings.json (faster-whisper small +
// official-lyrics prompt, anchored to LRCLIB line starts) — copied verbatim
// below AND kept as the file. Never re-transcribe, never reorder.
//   Do 0.28-0.56 | you 0.56-0.88 | think 0.88-1.50 | I 1.50-2.52 |
//   have 2.52-3.12 | forgotten 3.12-5.27 | About 5.27-6.40 | you? 6.40-7.26
//
// Visual contract (approved concept):
//   - Dark Excel UI, Excel green accent #217346 / #33C481, subtle gridlines.
//   - Formula bar shows the current line as a formula, revealed word by word
//     exactly on each sung word: line A =SING("Do you think I have forgotten"),
//     line B =IF(I_miss_you, "About you?", "").
//   - Grid: one word per cell, one line per row (A2:F2 = line A, A3:B3 = line B).
//     Each word appears in its cell EXACTLY on its sung time; the active cell
//     (currently sung word) has the thick green selection border + caret.
//   - Bar chart (floating Excel chart object over the empty grid) — one bar
//     per sung word, height = word duration, growing during [t0, t1].
//   - Sheet tabs bottom: Verse / Chorus (active) / Bridge. Status bar shows
//     Ready / Enter / #DIV/0! / Saved as the clip progresses.
//   - EXACTLY ONE error joke: helper cell H2 shows #DIV/0! (=1/0) appearing
//     on the word "forgotten" — "can't divide the feeling". Everything else
//     stays clean.
//   - V2 (7 Des 2026 — user verdict on v1: "no effects at all"): camera
//     ALWAYS moving (drift + zoom to the active cell per word, zoom to the
//     formula bar on line change), beat punch every 0.625s (BPM 96: active
//     cell pulses, chart bars SLAM, row sweep), cursor FLIES between cells.
//     See engine.js CAM_KEYS / beatPulseAt / selectionRectAt. All word
//     timings, formulas, chart data and the #DIV/0! joke UNCHANGED from v1.
// ============================================================================

export const META = {
  title: 'aboutYou.xlsx',
  artist: 'The 1975',
  author: 'ABOUT YOU',
  brandTab: 'the1975.xlsx',
  fnName: 'aboutYou',
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 10.5,
  totalFrames: 1260,
  bpm: 96.0,
  beatPhase: 0.6083,
  fileIcon: 'XLSX',
  langLabel: 'Spreadsheet',
  accentCol: '#33C481',
  seed: 2026,
};

// Verified word timings — verbatim from assets/word_timings.json.
// cell = spreadsheet cell, row/col = 0-based grid indices (row 2 = line A).
export const WORDS = [
  { word: 'Do', t0: 0.28, t1: 0.56, cell: 'A2', row: 1, col: 0 },
  { word: 'you', t0: 0.56, t1: 0.88, cell: 'B2', row: 1, col: 1 },
  { word: 'think', t0: 0.88, t1: 1.50, cell: 'C2', row: 1, col: 2 },
  { word: 'I', t0: 1.50, t1: 2.52, cell: 'D2', row: 1, col: 3 },
  { word: 'have', t0: 2.52, t1: 3.12, cell: 'E2', row: 1, col: 4 },
  { word: 'forgotten', t0: 3.12, t1: 5.27, cell: 'F2', row: 1, col: 5 },
  { word: 'About', t0: 5.27, t1: 6.40, cell: 'A3', row: 2, col: 0 },
  { word: 'you?', t0: 6.40, t1: 7.26, cell: 'B3', row: 2, col: 1 },
];

// Formula-bar segments: { text, t0, color } — revealed exactly on sung time.
// Line A: =SING("Do you think I have forgotten")   (0.28-5.27)
// Line B: =IF(I_miss_you, "About you?", "")       (5.27-7.26)
export const FORMULA_SEGMENTS = [
  // Line A
  { text: '=SING(', t0: 0.28, color: 'fn' },
  { text: '"', t0: 0.28, color: 'str' },
  { text: 'Do', t0: 0.28, color: 'str' },
  { text: ' you', t0: 0.56, color: 'str' },
  { text: ' think', t0: 0.88, color: 'str' },
  { text: ' I', t0: 1.50, color: 'str' },
  { text: ' have', t0: 2.52, color: 'str' },
  { text: ' forgotten', t0: 3.12, color: 'str' },
  { text: '"', t0: 5.27, color: 'str' },
  { text: ')', t0: 5.27, color: 'fn' },
  // Line B (replaces line A in the bar at 5.27, on the word "About")
  { text: '=IF(', t0: 5.27, color: 'fn', line: 'B' },
  { text: 'I_miss_you', t0: 5.27, color: 'plain', line: 'B' },
  { text: ', ', t0: 5.27, color: 'punct', line: 'B' },
  { text: '"', t0: 5.27, color: 'str', line: 'B' },
  { text: 'About', t0: 5.27, color: 'str', line: 'B' },
  { text: ' you?', t0: 6.40, color: 'str', line: 'B' },
  { text: '"', t0: 7.26, color: 'str', line: 'B' },
  { text: ', ', t0: 7.26, color: 'punct', line: 'B' },
  { text: '""', t0: 7.26, color: 'str', line: 'B' },
  { text: ')', t0: 7.26, color: 'fn', line: 'B' },
];

// The one error joke: helper cell H2, =1/0, appears on "forgotten" (t=3.12).
export const DIV_ZERO = { cell: 'H2', row: 1, col: 7, t0: 3.12, formula: '=1/0', text: '#DIV/0!' };

// Bar chart: one bar per sung word, value = sung duration (seconds).
export const CHART = {
  title: 'Word duration (s) — About You',
  maxValue: 2.15, // "forgotten" is the longest word
};

// Layout (1080x1920). Columns sized to content (Cascadia 36px, mono advance 0.6em).
export const LAYOUT = {
  gutterW: 60,
  colWidths: [150, 130, 140, 70, 120, 220, 15, 175], // A B C D E F G H
  colLetters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
  rowH: 96,
  gridTop: 264, // y of row 1 top (below column header row)
  headerRowH: 60, // column-letter header row (204-264)
  rowCount: 16, // rows 1..16 drawn (rows 4+ are empty grid; grid ends at the sheet tabs)
  fontPx: 36,
  cellPadX: 12,
};
