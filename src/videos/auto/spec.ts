// spec.ts — Tipe + contoh SPEC untuk komposisi template AutoVideo.
// Bentuk spec yang ditulis AI (spec.json) TIDAK punya nomor frame:
// hanya narasi + pilihan adegan/karakter/kamera. Nomor frame dihitung
// belakangan oleh scripts/generate_vo.py dari durasi VO terukur dan
// ditulis ke file spec-timed.ts (yang menimpa file ini saat render).
// File spec-timed.ts yang digenerate membawa definisi tipe yang SAMA
// persis seperti di bawah ini, supaya bisa berdiri sendiri.

export type Expr =
  | "smile"
  | "amazed"
  | "worried"
  | "shock"
  | "stern"
  | "sad"
  | "content"
  | "frozen"
  | "laugh"
  | "angry";

export type Pose =
  | "stand"
  | "point"
  | "pointL"
  | "wave"
  | "worried"
  | "reachL"
  | "stop"
  | "walk";

export type SceneId = "night-alley" | "room" | "stage" | "day-street";

export type CameraKind = "locked" | "push-in";

export type MotionKind = "static" | "walk-across" | "ride-across" | "enter-left" | "enter-right";

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };

export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type CharacterPlacement = {
  id: string;
  x: number;
  y: number;
  scale?: number;
  expr?: Expr;
  pose?: Pose;
  vehicle?: "motorbike";
};

export type ShotSpec = {
  line: number;
  scene: SceneId;
  characters: CharacterPlacement[];
  camera: CameraKind;
  motion?: MotionKind;
  beatWord?: string;
  label?: string;
};

export type Spec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  lines: NarrationLine[];
  shots: ShotSpec[];
};

export type TimedShot = ShotSpec & { startFrame: number; endFrame: number };

export type TimedSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  lines: NarrationLine[];
  shots: TimedShot[];
  totalFrames: number;
};

// Contoh kecil (~15 detik, 3 adegan) supaya komposisi bisa dibuka dan
// di-render di Remotion Studio tanpa menjalankan pipeline.
export const SPEC: TimedSpec = {
  title: "Penumpang Terakhir (contoh)",
  niche: "AUTO",
  language: "id",
  voice: "id-ID-ArdiNeural",
  target_duration_seconds: 15,
  lines: [
    { text: "Selamat malam, ini cerita dari gang sebelah." },
    { text: "Dia naik motor, membelah gang yang gelap." },
    { text: "Tapi jok belakangnya kosong." },
  ],
  shots: [
    {
      line: 0,
      scene: "night-alley",
      characters: [{ id: "host", x: 360, y: 1000, expr: "smile", pose: "stand" }],
      camera: "push-in",
      motion: "enter-left",
      beatWord: "MALAM",
      label: "23:30, Ujung Gang",
      startFrame: 0,
      endFrame: 149,
    },
    {
      line: 1,
      scene: "night-alley",
      characters: [
        { id: "host", x: 360, y: 1000, expr: "smile", vehicle: "motorbike" },
        { id: "guest", x: 360, y: 1000, expr: "amazed", vehicle: "motorbike" },
      ],
      camera: "locked",
      motion: "ride-across",
      beatWord: "MOTOR",
      startFrame: 150,
      endFrame: 299,
    },
    {
      line: 2,
      scene: "night-alley",
      characters: [{ id: "host", x: 360, y: 1000, expr: "worried", pose: "worried" }],
      camera: "locked",
      motion: "static",
      beatWord: "KOSONG",
      startFrame: 300,
      endFrame: 449,
    },
  ],
  totalFrames: 450,
};
