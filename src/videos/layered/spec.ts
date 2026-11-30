// spec.ts — Contoh SPEC untuk LayeredVideo (dipakai Remotion Studio).
// SPEC beneran ditulis build_dynamic_assets.py ke layered-assets/
// spec-timed.ts saat pipeline jalan; file ini hanya contoh 3 shot
// pertama cerita ojek (gambar contoh tidak ada di repo sebelum
// pipeline jalan — Remotion menampilkan placeholder).
import type { TimedLayeredSpec } from "./types";

export const SPEC: TimedLayeredSpec = {
  title: "Penumpang Terakhir di Gang Gelap",
  niche: "MISTERI",
  language: "id",
  voice: "id-ID-ArdiNeural",
  target_duration_seconds: 60,
  character:
    "Budi, a 40-year-old Indonesian ojek driver wearing a green helmet and green jacket, riding an old black motorbike, tired kind eyes, night-shift worker in Jakarta",
  lines: [
    { text: "Tengah malam, di gang gelap Jakarta, seorang tukang ojek menjemput penumpang terakhirnya." },
    { text: "Penumpangnya seorang perempuan berbaju putih, berdiri diam di bawah lampu jalan yang redup." },
    { text: "Tanpa banyak bicara, perempuan itu naik ke jok belakang, dan motor pun melaju menembus malam." },
  ],
  shots: [
    { line: 0, bg: "bg-00.jpg", char: "char-00.png", charMotion: "ride-across", bgMotion: "pan-left", startFrame: 0, endFrame: 149 },
    { line: 1, bg: "bg-01.jpg", char: "char-01.png", charMotion: "enter-right", bgMotion: "zoom-in", startFrame: 150, endFrame: 299 },
    { line: 2, bg: "bg-02.jpg", char: "char-02.png", charMotion: "ride-across", bgMotion: "pan-left", startFrame: 300, endFrame: 449 },
  ],
  totalFrames: 450,
};
