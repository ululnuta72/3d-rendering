// types.ts — Types for the LayeredVideo pipeline. The single source
// of truth: src/videos/layered/spec.ts imports these, and
// tools/build_dynamic_assets.py reads this file (via
// --type-header-file) and embeds it into the generated spec-timed.ts,
// so the generated file can replace spec.ts and stand on its own.
//
// LayeredVideo differs from DynamicVideo: each shot has TWO image
// layers instead of one flat image — a background (bg-NN.jpg) and an
// optional transparent character PNG (char-NN.png, background removed
// with a magenta key). Remotion animates both layers: the character
// moves (rides/walks across, enters, bobs) while the background pans
// or zooms — real animation, not a slideshow.

export type CharMotion =
  | "ride-across"
  | "walk-across"
  | "enter-left"
  | "enter-right"
  | "static"
  | "bob";

export type BgMotion = "pan-left" | "pan-right" | "zoom-in" | "zoom-out" | "static";

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };

export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type LayeredShot = {
  line: number;
  /** Background image file in public/layered/, e.g. "bg-00.jpg". */
  bg: string;
  /** Transparent character PNG in public/layered/, e.g. "char-00.png", or null for bg-only shots. */
  char: string | null;
  charMotion: CharMotion;
  bgMotion: BgMotion;
  startFrame?: number;
  endFrame?: number;
};

export type LayeredSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: LayeredShot[];
};

export type TimedLayeredShot = LayeredShot & { startFrame: number; endFrame: number };

export type TimedLayeredSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: TimedLayeredShot[];
  totalFrames: number;
};
