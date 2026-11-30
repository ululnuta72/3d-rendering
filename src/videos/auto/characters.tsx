// characters.tsx — Karakter template gaya bean-head (generalisasi Video33).
// Satu komponen Character yang digambar sebagai SVG, diparameterisasi
// lewat preset (palet + gaya rambut). Ekspresi dan pose mengikuti pola
// yang sama seperti Video33.tsx. Semua gerakan adalah fungsi
// deterministik dari `local` (frame sejak adegan mulai), supaya still
// Remotion stabil.
import React, { useId } from "react";
import type { Expr, Pose } from "./spec";

export type CharacterId = "host" | "guest" | "elder";
export type HairStyle = "short" | "long" | "cap";

export type Palette = {
  skin: string;
  skinShade: string;
  hair: string;
  top: string;
  topDark: string;
  trouser: string;
  ink: string;
};

const BOOT = "#3a2a1a";
const TROUSER_DARK = "#1e1e22";
const MOUTH_DARK = "#5a1e28";
const BIKE_INK = "#241726"; // outline motor — sama seperti ink Character (pal.ink).

export const PRESETS: Record<CharacterId, { palette: Palette; hairStyle: HairStyle }> = {
  host: {
    palette: {
      skin: "#ffe2c2",
      skinShade: "#f0c09e",
      hair: "#2a2a26",
      top: "#2a6a34",
      topDark: "#1e4a26",
      trouser: "#2e2e34",
      ink: "#241726",
    },
    hairStyle: "short",
  },
  guest: {
    palette: {
      skin: "#ffe2c2",
      skinShade: "#f0c09e",
      hair: "#0a0a0a",
      top: "#d8d2c2",
      topDark: "#b8b2a2",
      trouser: "#2e2e34",
      ink: "#241726",
    },
    hairStyle: "long",
  },
  elder: {
    palette: {
      skin: "#f2d8b8",
      skinShade: "#d8b090",
      hair: "#c9c9c9",
      top: "#6a4a2a",
      topDark: "#4a3018",
      trouser: "#2e2e34",
      ink: "#241726",
    },
    hairStyle: "short",
  },
};

export const Character: React.FC<{
  preset: string;
  x: number;
  y: number;
  scale?: number;
  expr?: Expr;
  pose?: Pose;
  local?: number;
  boff?: number;
}> = ({ preset, x, y, scale = 1, expr = "smile", pose = "stand", local = 0, boff = 0 }) => {
  const uid = useId().replace(/:/g, "");
  const entry = PRESETS[preset as CharacterId] ?? PRESETS.host;
  const pal = entry.palette;
  const INK = pal.ink;
  const SKIN = pal.skin;
  const SKIN_SHADE = pal.skinShade;

  const walking = pose === "walk";
  const stepIdx = Math.floor(local / 12);
  const stepT = (local % 12) / 12;
  const liftPhase = Math.sin(stepT * Math.PI);
  const LIFT = 20;
  const leftLifting = stepIdx % 2 === 0;
  const liftL = walking && leftLifting ? LIFT * liftPhase : 0;
  const liftR = walking && !leftLifting ? LIFT * liftPhase : 0;
  // Bob berdiri = 0 (koreksi bill 27 Nov di Video33): karakter diam
  // tidak boleh bergoyang; bob hanya untuk pose "walk".
  const bob = walking ? -Math.abs(Math.sin(local * 0.26)) * 12 : 0;
  const armLiftL = walking && !leftLifting ? 6 * liftPhase : 0;
  const armLiftR = walking && leftLifting ? 6 * liftPhase : 0;
  // Kedip di-offset posisi x supaya tidak semua karakter berkedip
  // di frame yang sama.
  const blink = (local + Math.floor(x / 50) + boff) % 90 < 4;
  // Lambaian tangan (pose wave): naik-turun pelan, bukan putaran.
  const waveY = pose === "wave" ? Math.sin(local * 0.25) * 8 : 0;
  // Napas idle: dada naik-turun SANGAT pelan (2px), bukan goyang badan.
  const breathY = pose !== "walk" ? Math.sin(local * 0.06) * 2 : 0;

  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const eyes = () => {
    if (blink) {
      return (
        <>
          <line x1={EX - 13} y1={EY} x2={EX + 13} y2={EY} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <line x1={EX2 - 13} y1={EY} x2={EX2 + 13} y2={EY} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      );
    }
    switch (expr) {
      case "amazed":
      case "shock":
      case "frozen": {
        const r = expr === "shock" || expr === "frozen" ? 17 : 15;
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={r} ry={r + 1} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <ellipse cx={EX2} cy={EY} rx={r} ry={r + 1} fill="#ffffff" stroke={INK} strokeWidth={4} />
            <circle cx={EX} cy={EY + 1} r={5} fill={INK} />
            <circle cx={EX2} cy={EY + 1} r={5} fill={INK} />
          </>
        );
      }
      case "stern":
        return (
          <>
            <path d={`M ${EX - 14} ${EY} A 14 12 0 0 1 ${EX + 14} ${EY} Z`} fill={INK} />
            <line x1={EX - 15} y1={EY} x2={EX + 15} y2={EY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY} A 14 12 0 0 1 ${EX2 + 14} ${EY} Z`} fill={INK} />
            <line x1={EX2 - 15} y1={EY} x2={EX2 + 15} y2={EY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </>
        );
      case "angry":
        return (
          <>
            <path d={`M ${EX - 12} ${EY - 10} L ${EX + 12} ${EY} L ${EX - 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M ${EX2 + 12} ${EY - 10} L ${EX2 - 12} ${EY} L ${EX2 + 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case "laugh":
        return (
          <>
            <path d={`M ${EX - 14} ${EY + 4} Q ${EX} ${EY - 14} ${EX + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY + 4} Q ${EX2} ${EY - 14} ${EX2 + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      case "worried":
      case "sad":
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={5.5} ry={8} fill={INK} />
            <ellipse cx={EX2} cy={EY} rx={5.5} ry={8} fill={INK} />
          </>
        );
      case "smile":
      case "content":
        return (
          <>
            <path d={`M ${EX - 14} ${EY + 4} A 15 12 0 0 1 ${EX + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY + 4} A 15 12 0 0 1 ${EX2 + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <ellipse cx={EX} cy={EY} rx={7} ry={10} fill={INK} />
            <ellipse cx={EX2} cy={EY} rx={7} ry={10} fill={INK} />
          </>
        );
    }
  };

  const brows = () => {
    const sw = 6;
    switch (expr) {
      case "amazed":
      case "shock":
      case "frozen":
        return (
          <>
            <path d={`M ${EX - 14} ${EY - 24} Q ${EX} ${EY - 32} ${EX + 14} ${EY - 24}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <path d={`M ${EX2 - 14} ${EY - 24} Q ${EX2} ${EY - 32} ${EX2 + 14} ${EY - 24}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      case "angry":
        return (
          <>
            <line x1={EX - 14} y1={EY - 28} x2={EX + 14} y2={EY - 12} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <line x1={EX2 + 14} y1={EY - 28} x2={EX2 - 14} y2={EY - 12} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      case "stern":
        return (
          <>
            <line x1={EX - 14} y1={EY - 24} x2={EX + 14} y2={EY - 16} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <line x1={EX2 + 14} y1={EY - 24} x2={EX2 - 14} y2={EY - 16} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      case "worried":
      case "sad":
        return (
          <>
            <line x1={EX - 14} y1={EY - 16} x2={EX + 14} y2={EY - 24} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <line x1={EX2 + 14} y1={EY - 16} x2={EX2 - 14} y2={EY - 24} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            <path d={`M ${EX - 13} ${EY - 20} Q ${EX} ${EY - 25} ${EX + 13} ${EY - 20}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
            <path d={`M ${EX2 - 13} ${EY - 20} Q ${EX2} ${EY - 25} ${EX2 + 13} ${EY - 20}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          </>
        );
    }
  };

  // MULUT: bentuk TETAP sesuai ekspresi saja (aturan mulut Video33).
  // Tidak ada animasi mulut mengikuti narasi.
  const mouth = () => {
    switch (expr) {
      case "frozen":
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "amazed":
        return <ellipse cx={MX + 4} cy={MY} rx={7} ry={8} fill={MOUTH_DARK} stroke={INK} strokeWidth={3} />;
      case "shock":
        return <ellipse cx={MX} cy={MY + 2} rx={15} ry={18} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />;
      case "angry":
        return <path d={`M ${MX - 14} ${MY + 2} L ${MX + 14} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "laugh":
        return (
          <>
            <path d={`M ${MX - 22} ${MY - 6} A 22 14 0 0 0 ${MX + 22} ${MY - 6} Z`} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />
            <rect x={MX - 16} y={MY - 5} width={32} height={9} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
            <line x1={MX - 5} y1={MY - 5} x2={MX - 5} y2={MY + 4} stroke={INK} strokeWidth={2} />
            <line x1={MX + 6} y1={MY - 5} x2={MX + 6} y2={MY + 4} stroke={INK} strokeWidth={2} />
          </>
        );
      case "stern":
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "worried":
        return <path d={`M ${MX - 14} ${MY} Q ${MX - 7} ${MY - 5} ${MX} ${MY} Q ${MX + 7} ${MY + 5} ${MX + 14} ${MY}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
      case "sad":
        return <path d={`M ${MX - 12} ${MY + 4} A 13 9 0 0 1 ${MX + 12} ${MY + 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case "smile":
        return <path d={`M ${MX - 20} ${MY - 4} A 20 12 0 0 0 ${MX + 20} ${MY - 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "content":
        return <path d={`M ${MX - 14} ${MY - 2} A 14 9 0 0 0 ${MX + 14} ${MY - 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      default:
        return <line x1={MX - 12} y1={MY} x2={MX + 12} y2={MY - 1} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  };

  const armLPath =
    pose === "pointL"
      ? "M115,228 Q71,198 49,166"
      : pose === "reachL"
        ? "M115,228 Q88,246 70,238"
        : pose === "worried"
          ? "M115,228 Q89,276 85,322"
          : pose === "wave"
            ? "M115,228 Q80,170 66,110"
            : "M115,228 Q101,282 107,336";
  const armLHand: [number, number] =
    pose === "pointL" ? [49, 166] : pose === "reachL" ? [70, 238] : pose === "worried" ? [85, 322] : pose === "wave" ? [66, 110] : [107, 336];
  const armRPath =
    pose === "point"
      ? "M245,228 Q289,198 311,166"
      : pose === "wave"
        ? "M245,228 Q292,190 306,140"
        : pose === "stop"
          ? "M245,228 Q296,176 304,120"
          : pose === "worried"
            ? "M245,228 Q271,276 275,322"
            : "M245,228 Q259,282 253,336";
  const armRHand: [number, number] =
    pose === "point" ? [311, 166] : pose === "wave" ? [306, 140] : pose === "stop" ? [304, 120] : pose === "worried" ? [275, 322] : [253, 336];

  const bodyFill = pal.top;
  // Lengan TEBAL ala Lorong Sebelas: lengan = tabung berisi warna baju.
  const armFill = pal.top;
  const skinFill = SKIN;

  const hair = () => {
    if (entry.hairStyle === "long") {
      // Rambut hitam SANGAT panjang menutupi sisi wajah sampai bawah bahu.
      return (
        <path
          d="M88,40 C84,-6 130,-10 180,-10 C230,-10 276,-6 272,40 C278,120 272,220 258,300 C250,220 246,140 240,80 C220,44 200,36 180,36 C160,36 140,44 120,80 C114,140 110,220 102,300 C88,220 82,120 88,40 Z"
          fill={pal.hair}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      );
    }
    if (entry.hairStyle === "cap") {
      return (
        <>
          <path
            d="M92,84 C92,20 132,4 180,4 C228,4 268,20 268,84 C250,58 220,46 180,46 C140,46 110,58 92,84 Z"
            fill={pal.top}
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M92,84 C140,58 220,58 268,84 L268,102 C220,80 140,80 92,102 Z"
            fill={pal.topDark}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <circle cx={180} cy={12} r={8} fill={pal.topDark} stroke={INK} strokeWidth={3} />
        </>
      );
    }
    return (
      <path
        d="M92,84 C92,20 132,4 180,4 C228,4 268,20 268,84 C250,58 220,46 180,46 C140,46 110,58 92,84 Z"
        fill={pal.hair}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + bob + breathY,
        width: 360,
        height: 520,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
      }}
    >
      <svg width={360} height={520} viewBox="0 0 360 520">
        <defs>
          <clipPath id={`head-${uid}`}>
            <path d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z" />
          </clipPath>
        </defs>

        {/* kaki: celana gelap TEBAL + sepatu lebih besar */}
        <g transform={`translate(0 ${-liftL})`}>
          <line x1={160} y1={378} x2={157} y2={490} stroke={TROUSER_DARK} strokeWidth={26} strokeLinecap="round" />
          <line x1={160} y1={378} x2={157} y2={490} stroke={pal.trouser} strokeWidth={18} strokeLinecap="round" />
          <rect x={136} y={482} width={46} height={20} rx={8} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>
        <g transform={`translate(0 ${-liftR})`}>
          <line x1={200} y1={378} x2={203} y2={490} stroke={TROUSER_DARK} strokeWidth={26} strokeLinecap="round" />
          <line x1={200} y1={378} x2={203} y2={490} stroke={pal.trouser} strokeWidth={18} strokeLinecap="round" />
          <rect x={182} y={482} width={46} height={20} rx={8} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        </g>

        {/* badan kapsul, outline plum */}
        <path
          d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
          fill={bodyFill}
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* rim light 3-6px di sisi sumber cahaya (kanan) */}
        <path d="M240,235 C246,290 232,350 205,382" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />

        {/* kepala bean */}
        <path
          d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z"
          fill={skinFill}
          stroke={INK}
          strokeWidth={7}
          strokeLinejoin="round"
        />
        <g clipPath={`url(#head-${uid})`}>
          <path d="M252,36 C276,72 280,132 250,188 C264,140 264,82 252,36 Z" fill={SKIN_SHADE} opacity={0.7} />
        </g>
        {/* rambut / topi per preset */}
        {hair()}
        {/* rim light tepi kanan kepala */}
        <path d="M268,55 C280,95 276,150 244,184" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {/* wajah */}
        {brows()}
        {eyes()}
        {/* pipi merona (semua preset kecuali rambut panjang) */}
        {entry.hairStyle !== "long" && (
          <>
            <ellipse cx={128} cy={146} rx={15} ry={9} fill="#f2a0a0" opacity={0.75} />
            <ellipse cx={232} cy={146} rx={15} ry={9} fill="#f2a0a0" opacity={0.75} />
          </>
        )}
        {mouth()}

        {/* lengan digambar SETELAH kepala supaya tangan terangkat
            terlihat di depan wajah. Lengan TEBAL (outline 30 + isi 22),
            tangan r17 berkulit, bukan titik kecil. */}
        <g transform={`translate(0 ${-armLiftL})`}>
          <path d={armLPath} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <path d={armLPath} fill="none" stroke={armFill} strokeWidth={22} strokeLinecap="round" />
          <circle cx={armLHand[0]} cy={armLHand[1]} r={17} fill={skinFill} stroke={INK} strokeWidth={4} />
        </g>
        <g transform={`translate(0 ${-armLiftR + waveY})`}>
          <path d={armRPath} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <path d={armRPath} fill="none" stroke={armFill} strokeWidth={22} strokeLinecap="round" />
          <circle cx={armRHand[0]} cy={armRHand[1] + waveY} r={17} fill={skinFill} stroke={INK} strokeWidth={4} />
        </g>
      </svg>
    </div>
  );
};

// ---- Motor + pengendara ------------------------------------------------
// Motor tampak samping menghadap kanan, bahasa visual yang sama seperti
// Character (outline gelap tebal, warna datar). Kotak 420x520, roda
// menyentuh y+480. Pengendara duduk di atas jok; penumpang (opsional)
// duduk di belakang, lebih kecil, tangan memeluk pinggang pengendara.

/** Bentuk motor saja (sebagai <g> di dalam svg Rider). */
const BikeShapes: React.FC<{ color: string }> = ({ color }) => (
  <g>
    {/* roda belakang + depan */}
    <circle cx={95} cy={425} r={55} fill="#1e1e22" stroke={BIKE_INK} strokeWidth={6} />
    <circle cx={95} cy={425} r={34} fill="#2e2e34" stroke={BIKE_INK} strokeWidth={4} />
    <circle cx={325} cy={425} r={55} fill="#1e1e22" stroke={BIKE_INK} strokeWidth={6} />
    <circle cx={325} cy={425} r={34} fill="#2e2e34" stroke={BIKE_INK} strokeWidth={4} />
    <line x1={95} y1={391} x2={95} y2={459} stroke="#6a6a72" strokeWidth={5} />
    <line x1={61} y1={425} x2={129} y2={425} stroke="#6a6a72" strokeWidth={5} />
    <line x1={325} y1={391} x2={325} y2={459} stroke="#6a6a72" strokeWidth={5} />
    <line x1={291} y1={425} x2={359} y2={425} stroke="#6a6a72" strokeWidth={5} />
    <circle cx={95} cy={425} r={12} fill="#6a6a72" stroke={BIKE_INK} strokeWidth={3} />
    <circle cx={325} cy={425} r={12} fill="#6a6a72" stroke={BIKE_INK} strokeWidth={3} />
    {/* rangka */}
    <line x1={95} y1={425} x2={210} y2={360} stroke={BIKE_INK} strokeWidth={14} strokeLinecap="round" />
    <line x1={325} y1={425} x2={280} y2={360} stroke={BIKE_INK} strokeWidth={14} strokeLinecap="round" />
    <line x1={210} y1={360} x2={280} y2={360} stroke={BIKE_INK} strokeWidth={14} strokeLinecap="round" />
    {/* tangki + jok */}
    <path
      d="M205,330 C205,305 235,295 260,305 C280,313 285,335 270,350 C250,360 215,358 205,350 Z"
      fill={color}
      stroke={BIKE_INK}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <rect x={105} y={322} width={105} height={26} rx={12} fill="#1e1e22" stroke={BIKE_INK} strokeWidth={4} />
    {/* mesin + knalpot */}
    <rect x={205} y={375} width={70} height={42} rx={10} fill="#3a3a42" stroke={BIKE_INK} strokeWidth={4} />
    <line x1={205} y1={405} x2={58} y2={438} stroke={BIKE_INK} strokeWidth={20} strokeLinecap="round" />
    <line x1={205} y1={405} x2={58} y2={438} stroke="#8a8a92" strokeWidth={12} strokeLinecap="round" />
    {/* garpu depan + setang + lampu */}
    <line x1={325} y1={425} x2={352} y2={298} stroke={BIKE_INK} strokeWidth={14} strokeLinecap="round" />
    <line x1={325} y1={425} x2={352} y2={298} stroke="#6a6a72" strokeWidth={7} strokeLinecap="round" />
    <line x1={352} y1={298} x2={362} y2={248} stroke={BIKE_INK} strokeWidth={12} strokeLinecap="round" />
    <line x1={362} y1={248} x2={392} y2={240} stroke={BIKE_INK} strokeWidth={12} strokeLinecap="round" />
    <circle cx={398} cy={330} r={18} fill="#ffd94a" stroke={BIKE_INK} strokeWidth={4} />
    <ellipse cx={398} cy={330} rx={10} ry={10} fill="#fff2b0" />
    {/* spatbor depan */}
    <path d="M272,392 A 62 62 0 0 1 378,392" fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" />
  </g>
);

/** Motor saja sebagai svg utuh 420x520 (untuk dipakai di luar Rider). */
export const Motorbike: React.FC<{ color?: string }> = ({ color = "#c94a3a" }) => (
  <svg width={420} height={520} viewBox="0 0 420 520">
    <BikeShapes color={color} />
  </svg>
);

/** Kepala bean + rambut + wajah untuk pengendara/penumpang. Koordinat
 *  kepala sama seperti Character (pusat kepala di (180, ~103)),
 *  digeser lewat transform translate/scale. */
const RiderHead: React.FC<{
  preset: string;
  expr?: Expr;
  tx: number;
  ty: number;
  scale?: number;
  local?: number;
  boff?: number;
}> = ({ preset, expr = "smile", tx, ty, scale = 1, local = 0, boff = 0 }) => {
  const entry = PRESETS[preset as CharacterId] ?? PRESETS.host;
  const pal = entry.palette;
  const INK = pal.ink;
  const blink = (local + boff) % 90 < 4;
  const EX = 152;
  const EX2 = 208;
  const EY = 118;
  const MX = 180;
  const MY = 152;

  const eyes = () => {
    if (blink) {
      return (
        <>
          <line x1={EX - 13} y1={EY} x2={EX + 13} y2={EY} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <line x1={EX2 - 13} y1={EY} x2={EX2 + 13} y2={EY} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      );
    }
    if (expr === "amazed" || expr === "shock" || expr === "frozen") {
      const r = expr === "amazed" ? 15 : 17;
      return (
        <>
          <ellipse cx={EX} cy={EY} rx={r} ry={r + 1} fill="#ffffff" stroke={INK} strokeWidth={4} />
          <ellipse cx={EX2} cy={EY} rx={r} ry={r + 1} fill="#ffffff" stroke={INK} strokeWidth={4} />
          <circle cx={EX} cy={EY + 1} r={5} fill={INK} />
          <circle cx={EX2} cy={EY + 1} r={5} fill={INK} />
        </>
      );
    }
    if (expr === "angry") {
      return (
        <>
          <path d={`M ${EX - 12} ${EY - 10} L ${EX + 12} ${EY} L ${EX - 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${EX2 + 12} ${EY - 10} L ${EX2 - 12} ${EY} L ${EX2 + 12} ${EY + 10}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    }
    if (expr === "laugh") {
      return (
        <>
          <path d={`M ${EX - 14} ${EY + 4} Q ${EX} ${EY - 14} ${EX + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d={`M ${EX2 - 14} ${EY + 4} Q ${EX2} ${EY - 14} ${EX2 + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      );
    }
    if (expr === "worried" || expr === "sad") {
      return (
        <>
          <ellipse cx={EX} cy={EY} rx={5.5} ry={8} fill={INK} />
          <ellipse cx={EX2} cy={EY} rx={5.5} ry={8} fill={INK} />
        </>
      );
    }
    if (expr === "stern") {
      return (
        <>
          <path d={`M ${EX - 14} ${EY} A 14 12 0 0 1 ${EX + 14} ${EY} Z`} fill={INK} />
          <line x1={EX - 15} y1={EY} x2={EX + 15} y2={EY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d={`M ${EX2 - 14} ${EY} A 14 12 0 0 1 ${EX2 + 14} ${EY} Z`} fill={INK} />
          <line x1={EX2 - 15} y1={EY} x2={EX2 + 15} y2={EY} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d={`M ${EX - 14} ${EY + 4} A 15 12 0 0 1 ${EX + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d={`M ${EX2 - 14} ${EY + 4} A 15 12 0 0 1 ${EX2 + 14} ${EY + 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </>
    );
  };

  const brows = () => {
    const sw = 6;
    if (expr === "amazed" || expr === "shock" || expr === "frozen") {
      return (
        <>
          <path d={`M ${EX - 14} ${EY - 24} Q ${EX} ${EY - 32} ${EX + 14} ${EY - 24}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          <path d={`M ${EX2 - 14} ${EY - 24} Q ${EX2} ${EY - 32} ${EX2 + 14} ${EY - 24}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
        </>
      );
    }
    if (expr === "angry") {
      return (
        <>
          <line x1={EX - 14} y1={EY - 28} x2={EX + 14} y2={EY - 12} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          <line x1={EX2 + 14} y1={EY - 28} x2={EX2 - 14} y2={EY - 12} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
        </>
      );
    }
    if (expr === "worried" || expr === "sad") {
      return (
        <>
          <line x1={EX - 14} y1={EY - 16} x2={EX + 14} y2={EY - 24} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
          <line x1={EX2 + 14} y1={EY - 16} x2={EX2 - 14} y2={EY - 24} stroke={INK} strokeWidth={sw} strokeLinecap="round" />
        </>
      );
    }
    return (
      <>
        <path d={`M ${EX - 13} ${EY - 20} Q ${EX} ${EY - 25} ${EX + 13} ${EY - 20}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
        <path d={`M ${EX2 - 13} ${EY - 20} Q ${EX2} ${EY - 25} ${EX2 + 13} ${EY - 20}`} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
      </>
    );
  };

  const mouth = () => {
    switch (expr) {
      case "shock":
        return <ellipse cx={MX} cy={MY + 2} rx={15} ry={18} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />;
      case "amazed":
        return <ellipse cx={MX + 4} cy={MY} rx={7} ry={8} fill={MOUTH_DARK} stroke={INK} strokeWidth={3} />;
      case "laugh":
        return <path d={`M ${MX - 22} ${MY - 6} A 22 14 0 0 0 ${MX + 22} ${MY - 6} Z`} fill={MOUTH_DARK} stroke={INK} strokeWidth={4} />;
      case "worried":
        return <path d={`M ${MX - 14} ${MY} Q ${MX - 7} ${MY - 5} ${MX} ${MY} Q ${MX + 7} ${MY + 5} ${MX + 14} ${MY}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
      case "sad":
        return <path d={`M ${MX - 12} ${MY + 4} A 13 9 0 0 1 ${MX + 12} ${MY + 4}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
      case "smile":
        return <path d={`M ${MX - 20} ${MY - 4} A 20 12 0 0 0 ${MX + 20} ${MY - 4}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "content":
        return <path d={`M ${MX - 14} ${MY - 2} A 14 9 0 0 0 ${MX + 14} ${MY - 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
      case "angry":
      case "stern":
      case "frozen":
      default:
        return <path d={`M ${MX - 13} ${MY + 2} L ${MX + 13} ${MY + 2}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    }
  };

  const hair = () => {
    if (entry.hairStyle === "long") {
      return (
        <path
          d="M88,40 C84,-6 130,-10 180,-10 C230,-10 276,-6 272,40 C278,120 272,220 258,300 C250,220 246,140 240,80 C220,44 200,36 180,36 C160,36 140,44 120,80 C114,140 110,220 102,300 C88,220 82,120 88,40 Z"
          fill={pal.hair}
          stroke={INK}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      );
    }
    if (entry.hairStyle === "cap") {
      return (
        <>
          <path
            d="M92,84 C92,20 132,4 180,4 C228,4 268,20 268,84 C250,58 220,46 180,46 C140,46 110,58 92,84 Z"
            fill={pal.top}
            stroke={INK}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d="M92,84 C140,58 220,58 268,84 L268,102 C220,80 140,80 92,102 Z"
            fill={pal.topDark}
            stroke={INK}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <circle cx={180} cy={12} r={8} fill={pal.topDark} stroke={INK} strokeWidth={3} />
        </>
      );
    }
    return (
      <path
        d="M92,84 C92,20 132,4 180,4 C228,4 268,20 268,84 C250,58 220,46 180,46 C140,46 110,58 92,84 Z"
        fill={pal.hair}
        stroke={INK}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    );
  };

  return (
    <g transform={`translate(${tx} ${ty}) scale(${scale})`}>
      <path
        d="M180,6 C235,6 278,48 278,100 C278,150 250,192 180,200 C110,192 82,150 82,100 C82,48 125,6 180,6 Z"
        fill={pal.skin}
        stroke={INK}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <path d="M252,36 C276,72 280,132 250,188 C264,140 264,82 252,36 Z" fill={pal.skinShade} opacity={0.7} />
      {hair()}
      <path d="M268,55 C280,95 276,150 244,184" fill="none" stroke="#c9d4ff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      {brows()}
      {eyes()}
      {entry.hairStyle !== "long" && (
        <>
          <ellipse cx={128} cy={146} rx={15} ry={9} fill="#f2a0a0" opacity={0.75} />
          <ellipse cx={232} cy={146} rx={15} ry={9} fill="#f2a0a0" opacity={0.75} />
        </>
      )}
      {mouth()}
    </g>
  );
};

/** Karakter duduk di atas motor (tampak samping, menghadap kanan).
 *  `rider` = preset pengendara; `passenger` = preset penumpang di
 *  belakang (opsional). Kotak 420x520, sama seperti Character
 *  (y = atas, roda di y+480). Goyangan naik-turun kecil saat melaju
 *  dihitung dari `local` (bayangan kontak di AutoVideo tetap di tanah). */
export const Rider: React.FC<{
  rider: string;
  passenger?: string;
  x: number;
  y: number;
  scale?: number;
  expr?: Expr;
  passengerExpr?: Expr;
  local?: number;
  boff?: number;
}> = ({ rider, passenger, x, y, scale = 1, expr = "smile", passengerExpr = "smile", local = 0, boff = 0 }) => {
  const entry = PRESETS[rider as CharacterId] ?? PRESETS.host;
  const pal = entry.palette;
  const INK = pal.ink;
  const pEntry = passenger ? PRESETS[passenger as CharacterId] ?? PRESETS.guest : null;
  const bob = -Math.abs(Math.sin(local * 0.45)) * 8;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + bob,
        width: 420,
        height: 520,
        transform: `scale(${scale})`,
        transformOrigin: "top left",
      }}
    >
      <svg width={420} height={520} viewBox="0 0 420 520">
        <BikeShapes color={pal.top} />
        {/* penumpang: duduk di belakang, lebih kecil */}
        {pEntry ? (
          <g>
            <RiderHead preset={passenger as string} expr={passengerExpr} tx={-60} ty={5} scale={0.85} local={local} boff={boff + 20} />
            <path
              d="M80,178 C110,178 130,208 126,252 C123,288 106,310 82,310 C58,310 42,284 45,250 C48,214 56,178 80,178 Z"
              fill={pEntry.palette.top}
              stroke={INK}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            <line x1={82} y1={305} x2={115} y2={385} stroke={TROUSER_DARK} strokeWidth={22} strokeLinecap="round" />
            <line x1={82} y1={305} x2={115} y2={385} stroke={pEntry.palette.trouser} strokeWidth={15} strokeLinecap="round" />
            <rect x={100} y={378} width={40} height={18} rx={8} fill={BOOT} stroke={INK} strokeWidth={3.5} />
          </g>
        ) : null}
        {/* kaki pengendara: paha ke lutut, betis ke pijakan */}
        <line x1={165} y1={330} x2={235} y2={395} stroke={TROUSER_DARK} strokeWidth={24} strokeLinecap="round" />
        <line x1={165} y1={330} x2={235} y2={395} stroke={pal.trouser} strokeWidth={16} strokeLinecap="round" />
        <line x1={235} y1={395} x2={255} y2={432} stroke={TROUSER_DARK} strokeWidth={24} strokeLinecap="round" />
        <line x1={235} y1={395} x2={255} y2={432} stroke={pal.trouser} strokeWidth={16} strokeLinecap="round" />
        <rect x={238} y={424} width={44} height={18} rx={8} fill={BOOT} stroke={INK} strokeWidth={3.5} />
        {/* badan pengendara: kapsul condong ke depan */}
        <g transform="rotate(-8 180 275)">
          <path
            d="M180,198 C220,198 245,228 245,286 C245,340 220,388 180,388 C140,388 115,340 115,286 C115,228 140,198 180,198 Z"
            fill={pal.top}
            stroke={INK}
            strokeWidth={6}
            strokeLinejoin="round"
          />
        </g>
        {/* lengan penumpang memeluk pinggang pengendara (di atas badan) */}
        {pEntry ? (
          <g>
            <path d="M115,225 Q150,280 170,298" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
            <path d="M115,225 Q150,280 170,298" fill="none" stroke={pEntry.palette.top} strokeWidth={18} strokeLinecap="round" />
            <circle cx={170} cy={298} r={14} fill={pEntry.palette.skin} stroke={INK} strokeWidth={4} />
          </g>
        ) : null}
        {/* lengan pengendara ke setang */}
        <path d="M225,235 Q300,225 358,246" fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" />
        <path d="M225,235 Q300,225 358,246" fill="none" stroke={pal.top} strokeWidth={20} strokeLinecap="round" />
        <circle cx={360} cy={247} r={16} fill={pal.skin} stroke={INK} strokeWidth={4} />
        {/* kepala pengendara */}
        <RiderHead preset={rider} expr={expr} tx={5} ty={0} scale={1} local={local} boff={boff} />
      </svg>
    </div>
  );
};

/** Bayangan kontak kecil di bawah kaki supaya karakter "menapak". */
export const ContactShadow: React.FC<{ x: number; y: number; scale?: number; foot?: number }> = ({
  x,
  y,
  scale = 1,
  foot = 500,
}) => {
  const w = 130 * scale;
  return (
    <div
      style={{
        position: "absolute",
        left: x + 180 * scale - w / 2,
        top: y + (foot - 4) * scale,
        width: w,
        height: 22 * scale,
        background: "radial-gradient(ellipse at center, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0) 70%)",
        borderRadius: "50%",
      }}
    />
  );
};
