// types.ts — Types for the DynamicVideo pipeline. The single source
// of truth: src/videos/dynamic/spec.ts imports these, and
// scripts/generate_vo.py reads this file (via --type-header-file)
// and embeds it into the generated spec-timed.ts, so the generated
// file can replace spec.ts and stand on its own.

export type CameraKind = "zoom-in" | "zoom-out" | "pan-left" | "pan-right" | "static";

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };

export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type DynamicShot = {
  line: number;
  imagePrompt: string;
  camera: CameraKind;
  startFrame?: number;
  endFrame?: number;
};

export type DynamicSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: DynamicShot[];
};

export type TimedDynamicShot = DynamicShot & { startFrame: number; endFrame: number };

export type TimedDynamicSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: TimedDynamicShot[];
  totalFrames: number;
};
