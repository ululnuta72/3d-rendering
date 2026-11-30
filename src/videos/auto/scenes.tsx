// scenes.tsx — Latar template: 4 latar 2D sederhana (SVG/CSS) dengan
// bahasa visual yang sama seperti Video33 (palet teal malam lawan
// kuning hangat, outline gelap, vignette dipasang terpisah).
// Sengaja tanpa Three.js: latar 2D cukup untuk template dan jauh lebih
// andal di render farm. Semua animasi adalah fungsi deterministik
// dari `local` (frame sejak adegan mulai).
import React from "react";
import { AbsoluteFill } from "remotion";

/** Gang malam (ala Video33): langit teal gelap, bulan, bangunan,
 *  lampu jalan yang sesekali berkedip, aspal + rumput liar.
 *  Bila `moving`, garis putus-putus jalan bergeser supaya terasa
 *  ada gerakan maju. */
const NightAlley: React.FC<{ local: number; moving?: boolean }> = ({ local, moving }) => {
  const flick = local % 53 < 4 ? 0.55 : 1;
  const dashOffset = moving ? -((local * 16) % 110) : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0e1424" />
            <stop offset="1" stopColor="#16233d" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#nightSky)" />
        {[
          [80, 120],
          [200, 240],
          [350, 90],
          [520, 180],
          [700, 100],
          [950, 300],
          [120, 420],
          [420, 320],
          [820, 420],
          [1020, 150],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r={3} fill="#ffffff" opacity={0.5} />
        ))}
        <circle cx={880} cy={220} r={110} fill="#f2ead8" opacity={0.12} />
        <circle cx={880} cy={220} r={70} fill="#f2ead8" opacity={0.9} />
        <rect x={0} y={620} width={240} height={880} fill="#0a0e1a" />
        <rect x={840} y={560} width={240} height={940} fill="#0a0e1a" />
        <rect x={60} y={700} width={36} height={52} fill="#ffd94a" opacity={0.75} />
        <rect x={140} y={820} width={36} height={52} fill="#ffd94a" opacity={0.4} />
        <rect x={900} y={660} width={36} height={52} fill="#ffd94a" opacity={0.6} />
        <rect x={980} y={800} width={36} height={52} fill="#ffd94a" opacity={0.35} />
        <line x1={300} y1={760} x2={300} y2={1500} stroke="#14141a" strokeWidth={12} strokeLinecap="round" />
        <circle cx={300} cy={740} r={26} fill="#ffd94a" opacity={flick} />
        <ellipse cx={300} cy={740} rx={120} ry={70} fill="#f2a93b" opacity={0.25 * flick} />
        <ellipse cx={300} cy={1500} rx={260} ry={40} fill="#ffd94a" opacity={0.12 * flick} />
        <rect x={0} y={1500} width={1080} height={420} fill="#2a3a55" />
        <line x1={0} y1={1710} x2={1080} y2={1710} stroke="#e8e2d2" strokeWidth={8} strokeDasharray="60 50" strokeDashoffset={dashOffset} opacity={0.7} />
        <ellipse cx={540} cy={1710} rx={520} ry={210} fill="#3a4a68" opacity={0.35} />
        {[60, 180, 300, 430, 560, 680, 800, 920, 1020].map((gx, i) => (
          <path
            key={i}
            d={`M ${gx} 1920 L ${gx + 8} ${1830 - (i % 3) * 30} L ${gx + 16} 1920`}
            fill={i % 2 ? "#1e3a1e" : "#2a4a26"}
            stroke="#12200f"
            strokeWidth={2}
          />
        ))}
        {[150, 480, 760, 1000].map((sx, i) => (
          <ellipse key={`st${i}`} cx={sx} cy={1904} rx={36 - (i % 2) * 10} ry={14} fill="#3a3a36" stroke="#22221f" strokeWidth={3} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Interior ruangan hangat: dinding, jendela bulan, lantai kayu, meja. */
const Room: React.FC<{ local: number }> = ({ local }) => {
  const glow = 0.75 + Math.sin(local * 0.05) * 0.15;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="wallWarm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c9a06a" />
            <stop offset="1" stopColor="#8a6a42" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#wallWarm)" />
        <rect x={640} y={280} width={320} height={440} fill="#1a2438" stroke="#4a3018" strokeWidth={8} />
        <line x1={800} y1={280} x2={800} y2={720} stroke="#4a3018" strokeWidth={6} />
        <line x1={640} y1={500} x2={960} y2={500} stroke="#4a3018" strokeWidth={6} />
        <circle cx={800} cy={400} r={58} fill="#f2ead8" opacity={glow} />
        <circle cx={700} cy={620} r={3} fill="#ffffff" opacity={0.6} />
        <circle cx={900} cy={640} r={3} fill="#ffffff" opacity={0.6} />
        <rect x={110} y={340} width={210} height={270} fill="#f2ead8" stroke="#4a3018" strokeWidth={6} />
        <rect x={130} y={360} width={170} height={230} fill="#7a9ac9" />
        <circle cx={250} cy={430} r={34} fill="#ffd94a" />
        <rect x={130} y={500} width={170} height={90} fill="#3a7a2a" />
        <rect x={0} y={1500} width={1080} height={420} fill="#6a4a2a" />
        <line x1={0} y1={1640} x2={1080} y2={1640} stroke="#4a3018" strokeWidth={4} />
        <line x1={0} y1={1780} x2={1080} y2={1780} stroke="#4a3018" strokeWidth={4} />
        <rect x={120} y={1180} width={460} height={50} rx={8} fill="#4a3018" />
        <rect x={150} y={1230} width={24} height={270} fill="#4a3018" />
        <rect x={520} y={1230} width={24} height={270} fill="#4a3018" />
        <ellipse cx={350} cy={1160} rx={26} ry={34} fill="#8a6a9a" stroke="#4a3018" strokeWidth={4} />
        <rect x={420} y={1140} width={90} height={40} rx={4} fill="#c96a4a" stroke="#4a3018" strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};

/** Panggung polos gelap + sorot lampu lembut, untuk penjelasan langsung. */
const Stage: React.FC<{ local: number }> = ({ local }) => {
  const sway = Math.sin(local * 0.02) * 24;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="stageGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a2a4a" />
            <stop offset="1" stopColor="#0e0e1e" />
          </linearGradient>
          <radialGradient id="spotGrad" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity={0.16} />
            <stop offset="1" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#stageGrad)" />
        <ellipse cx={540 + sway} cy={640} rx={430} ry={560} fill="url(#spotGrad)" />
        <polygon points="0,0 140,0 90,1920 0,1920" fill="#0a0a14" opacity={0.6} />
        <polygon points="1080,0 940,0 990,1920 1080,1920" fill="#0a0a14" opacity={0.6} />
        <rect x={0} y={1500} width={1080} height={420} fill="#14141f" />
        <ellipse cx={540} cy={1520} rx={420} ry={36} fill="#ffffff" opacity={0.06} />
      </svg>
    </AbsoluteFill>
  );
};

/** Jalan siang: langit biru, matahari, rumah, pohon, jalan beraspal.
 *  Bila `moving`, awan melayang lebih cepat dan garis jalan bergeser. */
const DayStreet: React.FC<{ local: number; moving?: boolean }> = ({ local, moving }) => {
  const drift = moving ? Math.sin(local * 0.05) * 40 : Math.sin(local * 0.01) * 10;
  const dashOffset = moving ? -((local * 16) % 110) : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="daySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8d0f0" />
            <stop offset="1" stopColor="#e8f4ff" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#daySky)" />
        <circle cx={880} cy={200} r={120} fill="#ffd94a" opacity={0.3} />
        <circle cx={880} cy={200} r={80} fill="#ffd94a" />
        <g fill="#ffffff" opacity={0.85}>
          <ellipse cx={250 + drift} cy={220} rx={90} ry={30} />
          <ellipse cx={310 + drift} cy={200} rx={70} ry={28} />
          <ellipse cx={700 - drift} cy={150} rx={80} ry={26} />
          <ellipse cx={750 - drift} cy={132} rx={60} ry={24} />
        </g>
        <rect x={60} y={1050} width={300} height={450} fill="#c96a4a" />
        <polygon points="40,1050 210,900 380,1050" fill="#8a3a2a" />
        <rect x={160} y={1250} width={70} height={120} fill="#f2ead8" stroke="#8a3a2a" strokeWidth={4} />
        <rect x={260} y={1150} width={60} height={60} fill="#f2ead8" stroke="#8a3a2a" strokeWidth={4} />
        <rect x={720} y={1100} width={300} height={400} fill="#6a8ac9" />
        <polygon points="700,1100 870,960 1040,1100" fill="#3a4a7a" />
        <rect x={830} y={1300} width={70} height={120} fill="#f2ead8" stroke="#3a4a7a" strokeWidth={4} />
        <rect x={750} y={1180} width={60} height={60} fill="#f2ead8" stroke="#3a4a7a" strokeWidth={4} />
        <rect x={480} y={1250} width={30} height={250} fill="#5a3a22" />
        <circle cx={495} cy={1180} r={90} fill="#3a7a2a" />
        <circle cx={440} cy={1230} r={60} fill="#3a7a2a" />
        <circle cx={550} cy={1230} r={60} fill="#3a7a2a" />
        <rect x={0} y={1440} width={1080} height={60} fill="#4a7a3a" />
        <rect x={0} y={1500} width={1080} height={420} fill="#4a4a52" />
        <line x1={0} y1={1710} x2={1080} y2={1710} stroke="#e8e2d2" strokeWidth={8} strokeDasharray="60 50" strokeDashoffset={dashOffset} />
      </svg>
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{ id: string; local: number; moving?: boolean }> = ({ id, local, moving }) => {
  if (id === "room") return <Room local={local} />;
  if (id === "stage") return <Stage local={local} />;
  if (id === "day-street") return <DayStreet local={local} moving={moving} />;
  return <NightAlley local={local} moving={moving} />;
};
