// karaoke.tsx — Teks layar ala Video33: karaoke Poppins ExtraBold
// putih outline hitam tebal, kata kunci kuning, label waktu + tempat,
// satu kata kunci besar per adegan, vignette permanen.
import React from "react";
import { Easing, interpolate } from "remotion";
import type { KaraokeWord } from "./spec";

const PREMIUM = Easing.bezier(0.4, 0, 0.2, 1);

/** Bagi kata-kata karaoke ke baris-baris pendek (maks 3 baris), font
 *  mengecil dari 56 sampai 34px bila butuh baris lebih banyak.
 *  TIDAK PERNAH mengembalikan satu baris utuh yang terpotong: kalau
 *  tidak muat dalam 3 baris, pakai 34px dan biarkan barisnya lebih
 *  banyak (maks 4). Ukuran lama (88->44px, 4 baris) terbukti terlalu
 *  besar di video v2 30 Nov 2026 — layout memilih 80px untuk baris
 *  ~84 karakter.
 *
 *  Lebar baris DIUKUR dari font aslinya, bukan ditebak: Poppins
 *  ExtraBold rata-rata 0.584 em/karakter pada teks Indonesia (diukur
 *  30 Nov 2026 dengan PIL dari fonts/Poppins-ExtraBold.ttf), dengan
 *  baris terburuk 0.635 em/karakter. Faktor lama 0.52 em meremehkan
 *  lebar asli — baris 34 karakter di 56px dirender 1124-1167px,
 *  lebih lebar dari frame 1080px, jadi titik di ujung kalimat
 *  terpotong (video run 46375238510, frame 5 detik). Faktor 0.62
 *  dengan lebar desain 980px menjamin muat bahkan untuk baris
 *  terburuk: 980 x (0.635/0.62) = 1004px < 1000px kotak konten
 *  (padding 40px tiap sisi). */
const karaokeLayout = (words: KaraokeWord[]): { fontSize: number; lines: KaraokeWord[][] } => {
  const wrap = (maxChars: number): KaraokeWord[][] => {
    const lines: KaraokeWord[][] = [];
    let cur: KaraokeWord[] = [];
    let curLen = 0;
    for (const w of words) {
      const nextLen = cur.length === 0 ? w.word.length : curLen + 1 + w.word.length;
      if (nextLen <= maxChars) {
        cur.push(w);
        curLen = nextLen;
      } else {
        if (cur.length > 0) lines.push(cur);
        cur = [w];
        curLen = w.word.length;
      }
    }
    if (cur.length > 0) lines.push(cur);
    return lines;
  };
  for (let fs = 56; fs >= 34; fs -= 2) {
    const lines = wrap(Math.floor(980 / (fs * 0.62)));
    if (lines.length <= 3) return { fontSize: fs, lines };
  }
  return { fontSize: 34, lines: wrap(Math.floor(980 / (34 * 0.62))).slice(0, 4) };
};

const OUTLINE =
  "0 3px 0 #000000, 3px 0 0 #000000, -3px 0 0 #000000, 0 -3px 0 #000000, 2px 2px 0 #000000, -2px 2px 0 #000000, 2px -2px 0 #000000, -2px -2px 0 #000000, 0 6px 12px rgba(0,0,0,0.55)";

const OUTLINE_BIG =
  "0 5px 0 #000000, 5px 0 0 #000000, -5px 0 0 #000000, 0 -5px 0 #000000, 3px 3px 0 #000000, -3px 3px 0 #000000, 3px -3px 0 #000000, -3px -3px 0 #000000, 0 8px 16px rgba(0,0,0,0.6)";

/** Karaoke kata-per-kata: kata yang sudah terucap (startFrame <= frame)
 *  berwarna kuning, sisanya putih. Poppins ExtraBold + outline hitam
 *  tebal, beberapa baris bila narasi panjang. `frame` adalah nomor
 *  frame global video (sama seperti startFrame kata). */
export const KaraokeText: React.FC<{ words: KaraokeWord[]; frame: number }> = ({ words, frame }) => {
  const { fontSize, lines } = karaokeLayout(words);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 150,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingLeft: 40,
        paddingRight: 40,
        textAlign: "center",
        zIndex: 6,
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif",
            fontWeight: 800,
            fontSize,
            lineHeight: 1.12,
            color: "#ffffff",
            textShadow: OUTLINE,
            whiteSpace: "nowrap",
          }}
        >
          {line.map((w, wi) => (
            <span key={wi} style={{ color: w.startFrame <= frame ? "#ffd94a" : "#ffffff" }}>
              {w.word}
              {wi < line.length - 1 ? " " : ""}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

/** Kata besar ala DuniaSilidi: hanya kata yang sedang terucap, tampil
 *  BESAR (120px, 96px untuk kata panjang) di tengah-bawah frame, dengan
 *  outline hitam tebal dan pop-in tiap ganti kata. Satu kata terlihat
 *  dalam satu waktu — bukan seluruh baris. */
export const BigWordKaraoke: React.FC<{
  words: KaraokeWord[];
  frame: number;
  fontSize?: number;
  top?: number;
}> = ({ words, frame, fontSize: baseFontSize = 120, top = 1120 }) => {
  const active = [...words].reverse().find((w) => w.startFrame <= frame) ?? words[0];
  if (!active) return null;
  const local = frame - active.startFrame;
  const enter =
    local < 6
      ? interpolate(local, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
      : 1;
  const fontSize = active.word.length > 10 ? Math.round(baseFontSize * 0.8) : baseFontSize;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top,
        display: "flex",
        justifyContent: "center",
        zIndex: 6,
      }}
    >
      <div
        style={{
          fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif",
          fontWeight: 800,
          fontSize,
          lineHeight: 1.1,
          color: "#ffffff",
          textShadow: OUTLINE_BIG,
          transform: `scale(${0.9 + enter * 0.1}) translateY(${(1 - enter) * 16}px)`,
          opacity: enter,
          textAlign: "center",
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        {active.word}
      </div>
    </div>
  );
};

/** Label waktu + tempat di awal tiap adegan. */
export const DateLabel: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center" }}>
    <div
      style={{
        fontFamily: "Poppins, 'Poppins ExtraBold', Arial, sans-serif",
        fontWeight: 800,
        fontSize: 44,
        lineHeight: 1.15,
        color: "#ffffff",
        textShadow: OUTLINE,
        backgroundColor: "rgba(0,0,0,0.45)",
        borderRadius: 18,
        padding: "14px 28px",
        textAlign: "center",
      }}
    >
      {text}
    </div>
  </div>
);

/** SATU KATA KUNCI BESAR per adegan: huruf tebal Poppins ExtraBold
 *  putih outline hitam, di tengah frame. Masuk dari bawah 20 px +
 *  scale 0.97 -> 1, PREMIUM. */
export const BeatWord: React.FC<{ word: string; local: number; top?: number; fontSize?: number }> = ({
  word,
  local,
  top = 380,
  fontSize = 110,
}) => {
  const enter =
    local < 12
      ? interpolate(local, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: PREMIUM })
      : 1;
  return (
    <div
      style={{
        position: "absolute",
        top: top + (1 - enter) * 20,
        left: 0,
        width: 1080,
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 900,
        fontSize,
        letterSpacing: 6,
        color: "#ffffff",
        textShadow:
          "6px 0 0 #241726, -6px 0 0 #241726, 0 6px 0 #241726, 0 -6px 0 #241726, 4px 4px 0 #241726, -4px -4px 0 #241726, 4px -4px 0 #241726, -4px 4px 0 #241726, 0 10px 18px rgba(0,0,0,0.45)",
        transform: `scale(${0.97 + enter * 0.03})`,
        opacity: enter,
        zIndex: 5,
      }}
    >
      {word}
    </div>
  );
};

/** Vignette PERMANEN ala Lorong Sebelas: tepi frame gelap lembut di
 *  SEMUA shot. */
export const Vignette: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: -40,
      background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 52%, rgba(5,5,12,0.38) 100%)",
      zIndex: 4,
      pointerEvents: "none",
    }}
  />
);
