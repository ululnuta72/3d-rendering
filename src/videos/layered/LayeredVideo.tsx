// LayeredVideo.tsx — Komposisi berlapis: aset gambar dari Muse,
// Remotion yang menganimasikan. Setiap shot punya dua layer:
//  - bg: gambar background full-screen (public/layered/bg-NN.jpg)
//    dengan gerakan kamera (pan/zoom/static)
//  - char: PNG transparan (public/layered/char-NN.png, background
//    dihapus dengan magenta key) yang BERGERAK — melintas naik
//    motor, masuk frame, atau bergoyang — plus karaoke kata-per-kata.
// Ini BUKAN slideshow: karakternya bergerak di atas background yang
// ikut bergeser (parallax), jadi ada gerakan beneran di tiap shot.
// Shot tanpa karakter (char: null) hanya menampilkan background.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SPEC } from "./spec";
import type { BgMotion, CharMotion, KaraokeWord, TimedLayeredShot } from "./types";
import { BigWordKaraoke, Vignette } from "../auto/karaoke";

/** Adegan aktif pada frame f (di luar rentang: tahan adegan terakhir). */
const shotAt = (f: number): { shot: TimedLayeredShot; index: number } => {
  const index = SPEC.shots.findIndex((x) => f >= x.startFrame && f <= x.endFrame);
  if (index >= 0) return { shot: SPEC.shots[index], index };
  if (f < SPEC.shots[0].startFrame) return { shot: SPEC.shots[0], index: 0 };
  const last = SPEC.shots.length - 1;
  return { shot: SPEC.shots[last], index: last };
};

/** Gerakan kamera background selama satu adegan.
 *  pan kiri/kanan 40px pada scale 1.12 (margin 1080*0.12/2 = ~65px,
 *  jadi gambar tetap menutup frame), zoom 1.05 -> 1.12 / sebaliknya,
 *  static scale 1.08 tetap. */
const bgTransform = (
  bgMotion: BgMotion,
  local: number,
  dur: number
): { scale: number; tx: number } => {
  const span = Math.max(dur - 1, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  switch (bgMotion) {
    case "pan-left":
      return { scale: 1.12, tx: interpolate(local, [0, span], [40, -40], clamp) };
    case "pan-right":
      return { scale: 1.12, tx: interpolate(local, [0, span], [-40, 40], clamp) };
    case "zoom-in":
      return { scale: interpolate(local, [0, span], [1.05, 1.12], clamp), tx: 0 };
    case "zoom-out":
      return { scale: interpolate(local, [0, span], [1.12, 1.05], clamp), tx: 0 };
    default:
      return { scale: 1.08, tx: 0 };
  }
};

/** Gerakan karakter selama satu adegan. Karakter selebar 864px di
 *  frame 1080px: setengah frame + setengah karakter = 540 + 432 =
 *  972px, jadi translate +-1000px menaruhnya sepenuhnya di luar
 *  frame di ujung gerakan. */
const CHAR_W = 864;
const OFF_FRAME = 1000;

const charTransform = (
  charMotion: CharMotion,
  local: number,
  dur: number,
  frame: number
): { tx: number; ty: number } => {
  const span = Math.max(dur - 1, 1);
  const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  switch (charMotion) {
    case "ride-across":
      return {
        tx: interpolate(local, [0, span], [-OFF_FRAME, OFF_FRAME], clamp),
        ty: Math.sin(frame * 0.9) * 3, // getaran mesin
      };
    case "walk-across":
      return {
        tx: interpolate(local, [0, span], [-OFF_FRAME, OFF_FRAME], clamp),
        ty: Math.sin(frame * 0.55) * 6, // langkah kaki
      };
    case "enter-left": {
      const enterEnd = Math.max(Math.floor(span * 0.4), 1);
      return { tx: interpolate(local, [0, enterEnd, span], [-OFF_FRAME, 0, 0], clamp), ty: 0 };
    }
    case "enter-right": {
      const enterEnd = Math.max(Math.floor(span * 0.4), 1);
      return { tx: interpolate(local, [0, enterEnd, span], [OFF_FRAME, 0, 0], clamp), ty: 0 };
    }
    case "bob":
      return { tx: 0, ty: Math.sin(frame * 0.35) * 8 }; // goyang halus
    default:
      return { tx: 0, ty: 0 };
  }
};

/** Perkiraan kata karaoke bila spec tidak membawa timing kata
 *  (misalnya contoh di spec.ts): kata dibagi rata sepanjang adegan.
 *  (Disalin dari DynamicVideo.tsx — fungsi yang sama.) */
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

// Karakter duduk di atas zona karaoke (teks di bawah frame), jadi
// alas karakter 200px di atas bawah frame.
const CHAR_BOTTOM = 200;
const CHAR_H = Math.round((CHAR_W * 2048) / 1152);

export const LayeredVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { shot } = shotAt(frame);
  const local = frame - shot.startFrame;
  const dur = shot.endFrame - shot.startFrame + 1;
  const line = SPEC.lines[shot.line];
  const bg = bgTransform(shot.bgMotion, local, dur);
  const karaokeWords =
    line.karaoke && line.karaoke.length > 0
      ? line.karaoke
      : estimateKaraoke(line.text, shot.startFrame, shot.endFrame);
  const char = shot.char
    ? charTransform(shot.charMotion, local, dur, frame)
    : null;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1424", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${bg.tx}px) scale(${bg.scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img
          src={staticFile(`layered/${shot.bg}`)}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </div>
      {shot.char && char && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            marginLeft: -CHAR_W / 2,
            bottom: CHAR_BOTTOM,
            width: CHAR_W,
            height: CHAR_H,
            transform: `translateX(${char.tx}px) translateY(${char.ty}px)`,
          }}
        >
          <Img
            src={staticFile(`layered/${shot.char}`)}
            style={{ width: CHAR_W, height: CHAR_H, objectFit: "contain" }}
          />
        </div>
      )}
      <BigWordKaraoke words={karaokeWords} frame={frame} />
      <Vignette />
    </AbsoluteFill>
  );
};
