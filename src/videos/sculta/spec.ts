// spec.ts — sample spec for Studio. At render time the workflow
// replaces this file with sculta-assets/spec-timed.ts (real script +
// measured VO timing from tools/build_dynamic_assets.py).
import type { TimedScultaSpec } from "./types";

export const SPEC: TimedScultaSpec = {
  title: "Why Perfect Cranes Don't Work",
  niche: "WHAT IF",
  language: "en",
  voice: "avocado_v2:MAI_03",
  target_duration_seconds: 63,
  character: "Adi",
  lines: [{ text: "Adi hangs fifteen tons of concrete behind his crane." }],
  shots: [
    {
      line: 0,
      set: "set-crane-hero",
      camera: {
        from: [-38, 34, 52],
        to: [-26, 30, 40],
        lookFrom: [-9, 38, 0],
        lookTo: [-10, 37, 0],
      },
      char: "char-adi-point",
      charPos: "BL",
      anim: null,
      startFrame: 0,
      endFrame: 89,
    },
  ],
  totalFrames: 90,
};
