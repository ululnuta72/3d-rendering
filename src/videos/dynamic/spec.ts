// spec.ts — Sample SPEC for the DynamicVideo composition.
// The types live in ./types.ts (single source of truth). The plan job
// overwrites this file with the generated spec-timed.ts, which embeds
// the same types inline, so the generated file stands on its own.
//
// NOTE: the sample's images are loaded with
// staticFile("dynamic/shot-00.jpg") etc. Those files do not exist
// locally — the render job copies the plan artifact's images into
// public/dynamic/ — so in Remotion Studio the sample shows a
// placeholder where the image would be. That is expected.

import type { TimedDynamicSpec } from "./types";

// Contoh kecil (~15 detik, 3 adegan) supaya komposisi bisa dibuka dan
// di-render di Remotion Studio tanpa menjalankan pipeline.
export const SPEC: TimedDynamicSpec = {
  title: "Penumpang Terakhir (contoh dinamis)",
  niche: "DYNAMIC",
  language: "id",
  voice: "id-ID-ArdiNeural",
  target_duration_seconds: 15,
  character:
    "A young Indonesian ojek driver in his late 20s, short black hair, green jacket with a small logo, dark trousers, friendly tired face",
  lines: [
    { text: "Selamat malam, ini cerita dari gang sebelah." },
    { text: "Dia naik motor, membelah gang yang gelap." },
    { text: "Tapi jok belakangnya kosong." },
  ],
  shots: [
    {
      line: 0,
      imagePrompt:
        "A young Indonesian ojek driver waiting at the end of a dark narrow alley at night, holding his motorbike helmet, street lamp glow, moody teal night sky, medium shot",
      camera: "zoom-in",
      startFrame: 0,
      endFrame: 149,
    },
    {
      line: 1,
      imagePrompt:
        "A young Indonesian ojek driver riding his motorbike through a dark narrow alley at night, headlight beam cutting the darkness, motion feel, wide shot",
      camera: "pan-left",
      startFrame: 150,
      endFrame: 299,
    },
    {
      line: 2,
      imagePrompt:
        "A young Indonesian ojek driver turning around in shock on his motorbike at night, staring at the empty back seat, pale moonlight, close-up",
      camera: "static",
      startFrame: 300,
      endFrame: 449,
    },
  ],
  totalFrames: 450,
};
