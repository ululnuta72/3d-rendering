// types.ts — Types for the ScultaReel pipeline. Environments are real
// 3D sets modeled in Sculta (declarative pipe language) and exported
// as GLB (public/sculta/set-*.glb); Remotion renders them with
// three.js, a moving camera per shot, a layered character PNG overlay
// (public/sculta/char-*.png) and big-word karaoke.
// tools/build_dynamic_assets.py embeds this file into spec-timed.ts.

export type Vec3 = [number, number, number];

export type ShotCamera = {
  from: Vec3;
  to: Vec3;
  lookFrom: Vec3;
  lookTo: Vec3;
};

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };
export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type ScultaShot = {
  line: number;
  /** GLB set name in public/sculta/, without extension, e.g. "set-crane-hero". */
  set: string;
  camera: ShotCamera;
  /** Character overlay PNG name in public/sculta/, without extension, or null. */
  char: string | null;
  charPos: "BL" | "BR" | null;
  /** Character motion: "stand"|"fall"|"fall-fast"|"float"|"rise"|"sink-back"|"pendulum"|null.
   * When set, character is centered and animated through the frame. */
  charAnim?: string | null;
  charScale?: number;
  /** Pop-in label plate text (Prompters-style), e.g. "PENSTOCK". */
  label?: string | null;
  /** Subtitle style: "phrase" = 3-word karaoke with highlight. */
  sub?: string | null;
  /** Special animation: "ruler-crash" | "shake" | "tip-1" | "tip-2" | null. */
  anim: string | null;
  startFrame?: number;
  endFrame?: number;
};

export type ScultaSpec = {
  title: string;
  niche: string;
  language: "en";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: ScultaShot[];
};

export type TimedScultaShot = ScultaShot & { startFrame: number; endFrame: number };

export type TimedScultaSpec = {
  title: string;
  niche: string;
  language: "en";
  voice: string;
  target_duration_seconds: number;
  character: string;
  lines: NarrationLine[];
  shots: TimedScultaShot[];
  totalFrames: number;
};
