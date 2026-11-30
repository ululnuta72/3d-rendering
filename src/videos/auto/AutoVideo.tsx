// AutoVideo.tsx — Komposisi template generik.
// Merender SATU frame berdasarkan SPEC (spec.ts): cari adegan aktif
// untuk frame sekarang (shotAt, pola yang sama seperti Video33),
// lalu gambar latar + karakter + teks karaoke untuk adegan itu.
// AI tidak pernah menulis kode ini — AI hanya menulis spec.json.
// Kamera: locked-off; push-in lambat 1 -> 1.1 hanya bila shot
// memintanya.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SPEC } from "./spec";
import type { TimedShot } from "./spec";
import { Character, ContactShadow } from "./characters";
import { Scene } from "./scenes";
import { BeatWord, DateLabel, KaraokeText, Vignette } from "./karaoke";

const PREMIUM = Easing.bezier(0.4, 0, 0.2, 1);

/** Adegan aktif pada frame f (di luar rentang: tahan adegan terakhir). */
const shotAt = (f: number): TimedShot => {
  const s = SPEC.shots.find((x) => f >= x.startFrame && f <= x.endFrame);
  if (s) return s;
  if (f < SPEC.shots[0].startFrame) return SPEC.shots[0];
  return SPEC.shots[SPEC.shots.length - 1];
};

export const AutoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = shotAt(frame);
  const local = frame - shot.startFrame;
  const line = SPEC.lines[shot.line];
  const zoom =
    shot.camera === "push-in"
      ? interpolate(local, [0, 90], [1, 1.1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: PREMIUM,
        })
      : 1;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1424" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 55%",
        }}
      >
        <Scene id={shot.scene} local={local} />
        {shot.characters.map((c, i) => (
          <React.Fragment key={i}>
            <ContactShadow x={c.x} y={c.y} scale={c.scale ?? 1} />
            <Character
              preset={c.id}
              x={c.x}
              y={c.y}
              scale={c.scale ?? 1}
              expr={c.expr ?? "smile"}
              pose={c.pose ?? "stand"}
              local={local}
              boff={i * 37}
            />
          </React.Fragment>
        ))}
      </div>
      {shot.label ? <DateLabel text={shot.label} /> : null}
      {shot.beatWord ? <BeatWord word={shot.beatWord} local={local} /> : null}
      <KaraokeText phrase={line.text} highlight={shot.highlight} />
      <Vignette />
    </AbsoluteFill>
  );
};
