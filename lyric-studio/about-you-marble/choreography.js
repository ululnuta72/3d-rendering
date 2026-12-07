// ============================================================================
// MARBLE LYRIC STUDIO — "About You" — The 1975 (SAMPLE / DEMO, 10.5s)
// Styled after the @Marbleblend3d "Marble Music Compilation" reference the
// user sent (YouTube PEJa0CxzNdY, 3:03): a glass marble rolls down a tall
// grey tiled wall, hitting glowing colored tubes (= notes). Here each tube
// IS one sung word — the marble "sings" the song by hitting the words.
// Same DNA as vscode/spreadsheet/pinball (software UI as music video,
// word-synced kinetic typography, 1080x1920 @120fps, 2D canvas), but the
// stage is a WALL the camera descends: framing changes continuously, it
// can never sit static — the exact fix for the spreadsheet failure.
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
// Visual contract:
//   - Tall grey tiled wall (1080 x 4800 world), camera PANS DOWN following
//     the marble continuously — zoom to the active tube per word, never a
//     static hold >~2s. The wall is taller than the frame; the descent IS
//     the video.
//   - Each word owns one glowing tube in a distinct color (reference
//     palette: cyan/pink/amber/violet/green/red). The marble hits that
//     word's tube mouth EXACTLY on the word onset: tube flashes, an
//     expanding ring + note ripple fires, the word pops onto the tube
//     exactly on t0 (never before) and stays lit while sung.
//   - Marble: glass ball (radial gradient + highlight + colored swirl +
//     motion trail). Path is KEYFRAMED (pure function of t — seek-safe,
//     no state), with gravity sag between keys: it falls, bounces off
//     pegs, rolls across the xylophone rails.
//   - Black peg deflectors + 2 metal xylophone rails (curved rows of
//     small pegs, like the reference) justify the zigzag path.
//   - One drawn sticker: a smiling yellow star (original, no copyrighted
//     characters — the reference uses Barbie/Harry Potter stickers; we do
//     not copy those).
//   - "forgotten" moment (3.12): the marble wobbles — it takes a wrong
//     turn up-left and back (detour keys + a decaying sine wobble), and a
//     chalk note "oops — wrong way!" appears on the wall. Light, playful.
//   - Distinguish from pinball: NO score counter, NO flippers, NO TILT —
//     the marble descends continuously; wall + tubes + camera descent
//     are the identity. Header is minimal: title + WORDS n/8.
//   - Outro (9.0+): "ABOUT YOU?" + "the marble sang it" + blinking
//     "♪ PLAY IT AGAIN?" in screen space.
// ============================================================================

export const META = {
  title: 'about-you-marble',
  artist: 'The 1975',
  author: 'ABOUT YOU',
  brandTab: 'MARBLE',
  fnName: 'marble',
  width: 1080,
  height: 1920,
  fps: 120,
  duration: 10.5,
  totalFrames: 1260,
  bpm: 96.0,
  beatPhase: 0.6083,
  fileIcon: 'MAR',
  langLabel: 'Marble',
  accentCol: '#fbbf24',
  seed: 2026,
};

// Verified word timings — verbatim from assets/word_timings.json.
// Each word owns one tube: (mx, my) = tube MOUTH center = where the marble
// hits exactly on t0. ang = mouth facing direction in degrees from straight
// down (-28 = down-left, +28 = down-right, 0 = straight down). len = tube
// length, r = tube radius, color = glow color.
export const WORDS = [
  { word: 'Do', t0: 0.28, t1: 0.56, mx: 300, my: 620, ang: -28, len: 170, r: 36, color: '#22d3ee' },
  { word: 'you', t0: 0.56, t1: 0.88, mx: 780, my: 900, ang: 28, len: 170, r: 36, color: '#f472b6' },
  { word: 'think', t0: 0.88, t1: 1.50, mx: 300, my: 1180, ang: -28, len: 170, r: 36, color: '#fbbf24' },
  { word: 'I', t0: 1.50, t1: 2.52, mx: 780, my: 1520, ang: 28, len: 170, r: 36, color: '#a78bfa' },
  { word: 'have', t0: 2.52, t1: 3.12, mx: 300, my: 1860, ang: -28, len: 170, r: 36, color: '#34d399' },
  { word: 'forgotten', t0: 3.12, t1: 5.27, mx: 540, my: 2280, ang: 0, len: 230, r: 48, color: '#ef4444' },
  { word: 'About', t0: 5.27, t1: 6.40, mx: 320, my: 2680, ang: -28, len: 170, r: 36, color: '#22d3ee' },
  { word: 'you?', t0: 6.40, t1: 7.26, mx: 760, my: 3020, ang: 28, len: 170, r: 36, color: '#f472b6' },
];

// The "forgotten" wrong-way moment: wobble window + chalk note on the wall
// (two short lines so it fits inside the zoomed frame at all times).
export const WRONG_WAY = { t0: 3.12, dur: 1.30, lines: ['oops!', 'wrong way!'], tx: 700, ty: 2610 };

// Marble trajectory keyframes — the marble is AT each word's tube mouth
// exactly on that word's onset (t0). Intermediate points are beat bounces,
// peg deflections and rail crossings so the marble is always moving and
// always falling. Pure function of t.
export const BALL_KEYS = [
  { t: 0.00, x: 540, y: 240 },  // drop in from the top of the wall
  { t: 0.14, x: 420, y: 420 },  // falling
  { t: 0.28, x: 300, y: 620 },  // HIT Do
  { t: 0.42, x: 480, y: 520 },  // rebound off the tube, up-right
  { t: 0.56, x: 780, y: 900 },  // HIT you
  { t: 0.72, x: 600, y: 1050 }, // falling
  { t: 0.88, x: 300, y: 1180 }, // HIT think
  { t: 1.10, x: 450, y: 1300 }, // bounce
  { t: 1.23, x: 580, y: 1380 }, // beat bounce
  { t: 1.50, x: 780, y: 1520 }, // HIT I
  { t: 1.86, x: 620, y: 1650 }, // drop
  { t: 2.20, x: 450, y: 1720 }, // arc
  { t: 2.52, x: 300, y: 1860 }, // HIT have
  { t: 2.85, x: 420, y: 2050 }, // drop toward rail 1
  { t: 3.00, x: 480, y: 2120 }, // roll across xylophone rail 1
  { t: 3.12, x: 540, y: 2280 }, // HIT forgotten (BIG red tube)
  { t: 3.45, x: 430, y: 2150 }, // WRONG WAY — wobble up-left
  { t: 3.73, x: 650, y: 2200 }, // wobble right
  { t: 4.00, x: 540, y: 2320 }, // settle back near forgotten
  { t: 4.36, x: 480, y: 2450 }, // drift down
  { t: 4.70, x: 600, y: 2500 }, // beat drift
  { t: 4.98, x: 420, y: 2580 }, // drift
  { t: 5.27, x: 320, y: 2680 }, // HIT About
  { t: 5.61, x: 500, y: 2800 }, // bounce
  { t: 6.23, x: 620, y: 2900 }, // drift
  { t: 6.40, x: 760, y: 3020 }, // HIT you?
  { t: 6.86, x: 600, y: 3200 }, // drop toward rail 2
  { t: 7.26, x: 450, y: 3300 }, // roll across xylophone rail 2
  { t: 7.60, x: 540, y: 3450 }, // continue down
  { t: 8.00, x: 400, y: 3550 }, // beat bounce
  { t: 8.73, x: 600, y: 3650 }, // drift
  { t: 9.00, x: 540, y: 3750 }, // outro zone
  { t: 9.36, x: 480, y: 3800 }, // beat drift
  { t: 9.80, x: 540, y: 3850 }, // settle
  { t: 10.50, x: 540, y: 3900 },// rest at the bottom of the wall
];

// Black peg deflectors (x, y, radius) — justify the zigzag bounces.
export const PEGS = [
  { x: 200, y: 1050, r: 22 },
  { x: 880, y: 1350, r: 22 },
  { x: 200, y: 1700, r: 22 },
  { x: 880, y: 2100, r: 22 },
  { x: 200, y: 2500, r: 22 },
  { x: 880, y: 2900, r: 22 },
  { x: 200, y: 3200, r: 22 },
];

// Xylophone rails: a gentle arc with small metal pegs, like the reference.
// (cx, cy) = arc center, w = arc width, sag = arc depth, n = peg count,
// ang = overall tilt in degrees.
export const RAILS = [
  { cx: 480, cy: 2120, w: 240, sag: 34, n: 9, ang: -8 },
  { cx: 450, cy: 3300, w: 240, sag: 34, n: 9, ang: 6 },
];

// The one sticker: a smiling yellow star (original drawing, no IP).
export const STICKER = { x: 830, y: 420, r: 78 };

// Wall + layout (1080x1920 frame, 1080x4800 world).
export const LAYOUT = {
  wallW: 1080,
  wallH: 4800,
  tile: 270,
  ballR: 26,
  fontPx: 46, // word on tube
};
