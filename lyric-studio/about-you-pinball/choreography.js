// ============================================================================
// PINBALL LYRIC STUDIO — "About You" — The 1975 (SAMPLE / DEMO, 10.5s)
// INVENTED FORMAT (user direction 7 Des 2026 07:43: invent, don't hunt
// references): the lyric video IS a vertical pinball machine. Same DNA as
// vscode-lyric-studio and spreadsheet (software UI as music video,
// word-synced kinetic typography, 1080x1920 @120fps), but the table is
// ALIVE — a pinball machine can never be static, the ball never stops.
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
// Visual contract (invented here, no reference used):
//   - Vertical pinball table, 1080x1920: score panel on top (LED score,
//     BALL indicator), playfield with 8 word-bumpers, slingshots, flippers.
//   - Each sung word = the ball HITS that word's bumper exactly on the
//     word onset: bumper flashes, ring expands, word pops onto the bumper
//     cap exactly on t0 (never before — the word must be HEARD and SEEN
//     at the same instant), score jumps +1000.
//   - Ball physics: deterministic keyframed trajectory (pure function of
//     t — seek-safe, no state). Ball bounces on EVERY beat (BPM 96,
//     every 0.625s) and arcs between bumpers like a real ball.
//   - Flippers flip on every word onset; the ball is SAVED by the left
//     flipper at 7.26 and launched back up.
//   - Chorus (line B, 5.27-7.26) = MULTIBALL: 3 balls at once.
//   - TILT on "forgotten" (3.12): red flash, table shake, big TILT banner
//     + "you forgot the lyrics" — the spreadsheet demo's #DIV/0! joke,
//     translated to pinball.
//   - Camera ALWAYS moving (drift + zoom to the active bumper per word,
//     pull wide for multiball, push in for the outro). No static hold
//     >~2s; new framing every 2-3s. Beat punch every 0.625s: bumpers
//     pulse, rails flash, score flickers.
// ============================================================================

export const META = {
  title: 'about-you-pinball',
  artist: 'The 1975',
  author: 'ABOUT YOU',
  brandTab: 'PINBALL',
  fnName: 'pinball',
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 10.5,
  totalFrames: 1260,
  bpm: 96.0,
  beatPhase: 0.6083,
  fileIcon: 'PIN',
  langLabel: 'Pinball',
  accentCol: '#22d3ee',
  seed: 2026,
};

// Verified word timings — verbatim from assets/word_timings.json.
// Each word owns one bumper on the table (bx, by = bumper center, r, color).
export const WORDS = [
  { word: 'Do', t0: 0.28, t1: 0.56, bx: 300, by: 560, r: 78, color: '#22d3ee' },
  { word: 'you', t0: 0.56, t1: 0.88, bx: 540, by: 480, r: 78, color: '#f472b6' },
  { word: 'think', t0: 0.88, t1: 1.50, bx: 780, by: 560, r: 78, color: '#fbbf24' },
  { word: 'I', t0: 1.50, t1: 2.52, bx: 360, by: 830, r: 72, color: '#a78bfa' },
  { word: 'have', t0: 2.52, t1: 3.12, bx: 720, by: 830, r: 72, color: '#34d399' },
  { word: 'forgotten', t0: 3.12, t1: 5.27, bx: 540, by: 1080, r: 112, color: '#ef4444' },
  { word: 'About', t0: 5.27, t1: 6.40, bx: 400, by: 1330, r: 78, color: '#22d3ee' },
  { word: 'you?', t0: 6.40, t1: 7.26, bx: 680, by: 1330, r: 78, color: '#f472b6' },
];

// The TILT joke: fires on "forgotten" (t=3.12) — red flash + shake + banner.
export const TILT = { t0: 3.12, dur: 0.55, text: 'TILT', sub: 'you forgot the lyrics' };

// Multiball window: line B (chorus) — 3 balls, 5.27-7.26.
export const MULTIBALL = { t0: 5.27, t1: 7.26 };

// Ball trajectory keyframes — the ball is AT each word's bumper exactly
// on that word's onset (t0). Intermediate points are beat bounces / wall
// hits so the ball is always moving, never parked. Pure function of t.
export const BALL_KEYS = [
  { t: 0.00, x: 1010, y: 1620 }, // plunger lane, launch
  { t: 0.14, x: 1010, y: 700 },  // shot up the right lane
  { t: 0.28, x: 300, y: 560 },   // HIT Do
  { t: 0.42, x: 430, y: 420 },   // top-wall bounce
  { t: 0.56, x: 540, y: 480 },   // HIT you
  { t: 0.72, x: 660, y: 640 },   // drop
  { t: 0.88, x: 780, y: 560 },   // HIT think
  { t: 1.10, x: 700, y: 720 },   // bounce
  { t: 1.23, x: 620, y: 780 },   // beat bounce
  { t: 1.50, x: 360, y: 830 },   // HIT I
  { t: 1.86, x: 480, y: 980 },   // beat bounce, drop
  { t: 2.20, x: 600, y: 900 },   // arc up
  { t: 2.52, x: 720, y: 830 },   // HIT have
  { t: 2.85, x: 640, y: 950 },   // drop
  { t: 3.12, x: 540, y: 1080 },  // HIT forgotten (BIG bumper) + TILT
  { t: 3.73, x: 430, y: 900 },   // beat bounce, rebound up-left
  { t: 4.36, x: 650, y: 850 },   // beat bounce
  { t: 4.70, x: 540, y: 1000 },  // hover near forgotten
  { t: 4.98, x: 460, y: 1150 },  // beat drift
  { t: 5.27, x: 400, y: 1330 },  // HIT About — MULTIBALL
  { t: 5.61, x: 540, y: 1150 },  // beat bounce, center
  { t: 6.23, x: 560, y: 1450 },  // beat bounce, low
  { t: 6.40, x: 680, y: 1330 },  // HIT you?
  { t: 6.86, x: 500, y: 1500 },  // beat bounce, drop to flippers
  { t: 7.26, x: 300, y: 1670 },  // LEFT FLIPPER SAVE — on the flipper, launched back up
  { t: 7.60, x: 540, y: 1200 },  // up the middle
  { t: 8.00, x: 400, y: 1330 },  // tap About bumper (no word, just bounce)
  { t: 8.11, x: 540, y: 1400 },  // beat bounce
  { t: 8.73, x: 700, y: 1500 },  // beat drift down
  { t: 9.00, x: 540, y: 1600 },  // near flippers
  { t: 9.36, x: 620, y: 1500 },  // beat bounce
  { t: 9.80, x: 540, y: 1550 },  // settle
  { t: 10.50, x: 540, y: 1600 }, // rest above the drain
];

// Playfield layout (1080x1920).
export const LAYOUT = {
  fieldX: 40, fieldY: 300, fieldW: 1000, fieldH: 1420, // playfield rect
  panelY: 40, panelH: 240,                             // score panel
  flipperY: 1640,                                      // flipper pivot line
  flipperLen: 150,
  ballR: 26,
  fontPx: 40, // word on bumper cap
};
