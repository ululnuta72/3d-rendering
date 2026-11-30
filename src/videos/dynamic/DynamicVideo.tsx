// DynamicVideo.tsx — Komposisi dinamis: satu gambar AI per adegan.
// Merender SATU frame berdasarkan SPEC (spec.ts): cari adegan aktif
// untuk frame sekarang (shotAt, pola yang sama seperti AutoVideo),
// lalu gambar AI shot itu full-screen dengan gerakan kamera Ken Burns
// (zoom-in / zoom-out / pan-left / pan-right / static) + teks karaoke
// kata-per-kata. AI tidak pernah menulis kode ini — AI hanya menulis
// spec.json (narasi + imagePrompt per shot + deskripsi karakter).
// Gambar dimuat dari public/dynamic/shot-NN.jpg via staticFile; job
// render menyalinnya dari plan artifact ke sana sebelum render.
// (Di Remotion Studio tanpa menjalankan pipeline, gambar contoh tidak
// ada — Remotion menampilkan placeholder.)
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SPEC } from "./spec";
import type { CameraKind, KaraokeWord, TimedDynamicShot } from "./types";
import { KaraokeText, Vignette } from "../auto/karaoke";

/** Adegan aktif pada frame f (di luar rentang: tahan adegan terakhir). */
const shotAt = (f: number): { shot: TimedDynamicShot; index: number } => {
  const index = SPEC.shots.findIndex((x) => f >= x.startFrame && f <= x.endFrame);
  if (index >= 0) return { shot: SPEC.shots[index], index };
  if (f < SPEC.shots[0].startFrame) return { shot: SPEC.shots[0], index: 0 };
  const last = SPEC.shots.length - 1;
  return { shot: SPEC.shots[last], index: last };
};

/** Gerakan kamera Ken Burns selama satu adegan, dari camera spec.
 *  zoom-in 1.0 -> 1.12, zoom-out 1.12 -> 1.0, pan kiri/kanan 40px
 *  pada scale 1.12 (margin 1080*0.12/2 = ~65px, jadi gambar tetap
 *  menutup frame), static scale 1.05 tetap. */
const cameraTransform = (
  camera: CameraKind,
  local: number,
  dur: number
): { scale: number; tx: number } => {
  const span = Math.max(dur - 1, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  switch (camera) {
    case "zoom-in":
      return { scale: interpolate(local, [0, span], [1, 1.12], clamp), tx: 0 };
    case "zoom-out":
      return { scale: interpolate(local, [0, span], [1.12, 1], clamp), tx: 0 };
    case "pan-left":
      return { scale: 1.12, tx: interpolate(local, [0, span], [0, -40], clamp) };
    case "pan-right":
      return { scale: 1.12, tx: interpolate(local, [0, span], [-40, 0], clamp) };
    default:
      return { scale: 1.05, tx: 0 };
  }
};

/** Perkiraan kata karaoke bila spec tidak membawa timing kata
 *  (misalnya contoh di spec.ts): kata dibagi rata sepanjang adegan.
 *  (Disalin dari AutoVideo.tsx — fungsi yang sama.) */
const estimateKaraoke = (text: string, startFrame: number, endFrame: number): KaraokeWord[] => {
  const words = text.split(" ").filter(Boolean);
  if (words.length === 0) return [];
  const dur = Math.max(endFrame - startFrame + 1, words.length);
  const per = dur / words.length;
  return words.map((word, i) => ({
    word,
    startFrame: startFrame + Math.floor(i * per),
    endFrame: startFrame + Math.floor((i + 1) * per) - 1,
  }));
};

export const DynamicVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { shot, index } = shotAt(frame);
  const local = frame - shot.startFrame;
  const dur = shot.endFrame - shot.startFrame + 1;
  const line = SPEC.lines[shot.line];
  const { scale, tx } = cameraTransform(shot.camera, local, dur);
  const karaokeWords =
    line.karaoke && line.karaoke.length > 0
      ? line.karaoke
      : estimateKaraoke(line.text, shot.startFrame, shot.endFrame);
  // Nama file gambar = indeks shot (shot-00.jpg = shots[0]), sama
  // seperti yang ditulis scripts/generate_images.py.
  const img = staticFile(`dynamic/shot-${String(index).padStart(2, "0")}.jpg`);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1424", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${tx}px) scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img src={img} style={{ width: 1080, height: 1920, objectFit: "cover" }} />
      </div>
      <KaraokeText words={karaokeWords} frame={frame} />
      <Vignette />
    </AbsoluteFill>
  );
};
