// karaoke.tsx — Teks layar ala Video33: karaoke Poppins ExtraBold
// putih outline hitam tebal, kata kunci kuning, label waktu + tempat,
// satu kata kunci besar per adegan, vignette permanen.
import React from "react";
import { Easing, interpolate } from "remotion";

const PREMIUM = Easing.bezier(0.4, 0, 0.2, 1);

/** Bagi frasa ke baris-baris pendek (maks 3 baris), font mengecil
 *  sampai 56px bila frasa butuh baris lebih banyak. */
const karaokeLayout = (phrase: string): { fontSize: number; lines: string[] } => {
  const words = phrase.split(" ");
  for (let fs = 100; fs >= 56; fs -= 4) {
    const maxChars = Math.floor(980 / (fs * 0.55));
    const lines: string[] = [];
    let cur = "";
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w;
      if (next.length <= maxChars) cur = next;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    if (lines.length <= 3) return { fontSize: fs, lines };
  }
  return { fontSize: 56, lines: [phrase] };
};

const OUTLINE =
  "0 3px 0 #000000, 3px 0 0 #000000, -3px 0 0 #000000, 0 -3px 0 #000000, 2px 2px 0 #000000, -2px 2px 0 #000000, 2px -2px 0 #000000, -2px -2px 0 #000000, 0 6px 12px rgba(0,0,0,0.55)";

const OUTLINE_BIG =
  "0 5px 0 #000000, 5px 0 0 #000000, -5px 0 0 #000000, 0 -5px 0 #000000, 3px 3px 0 #000000, -3px 3px 0 #000000, 3px -3px 0 #000000, -3px -3px 0 #000000, 0 8px 16px rgba(0,0,0,0.6)";

export const KaraokeText: React.FC<{ phrase: string; highlight?: string }> = ({ phrase, highlight }) => {
  const { fontSize, lines } = karaokeLayout(phrase);
  const renderLine = (line: string, li: number) => {
    if (!highlight || !line.includes(highlight)) {
      return <span key={li}>{line}</span>;
    }
    const parts = line.split(highlight);
    return (
      <span key={li}>
        {parts.map((p, i) => (
          <React.Fragment key={i}>
            {p}
            {i < parts.length - 1 && <span style={{ color: "#ffd94a" }}>{highlight}</span>}
          </React.Fragment>
        ))}
      </span>
    );
  };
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
        paddingLeft: 30,
        paddingRight: 30,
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
            textShadow: OUTLINE_BIG,
            whiteSpace: "nowrap",
          }}
        >
          {renderLine(line, li)}
        </div>
      ))}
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
