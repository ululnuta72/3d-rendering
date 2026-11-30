// AutoVideo.tsx — Komposisi template generik.
// Merender SATU frame berdasarkan SPEC (spec.ts): cari adegan aktif
// untuk frame sekarang (shotAt, pola yang sama seperti Video33),
// lalu gambar latar + karakter + teks karaoke untuk adegan itu.
// AI tidak pernah menulis kode ini — AI hanya menulis spec.json.
// Kamera: locked-off; push-in lambat 1 -> 1.1 hanya bila shot
// memintanya. Gerakan karakter (motion) dihitung dari frame lokal
// adegan: walk/ride-across melintasi frame, enter-left/right masuk
// dari tepi lalu berhenti di posisi penempatan.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SPEC } from "./spec";
import type { KaraokeWord, MotionKind, TimedShot } from "./spec";
import { Character, ContactShadow, Rider } from "./characters";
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

/** Geser horizontal karakter selama satu adegan, dari motion spec.
 *  walk-across / ride-across: melintasi frame kiri -> kanan selama
 *  adegan penuh (mulai dan berakhir di luar frame). enter-left /
 *  enter-right: masuk dari tepi dan berhenti di x penempatan selama
 *  60% pertama adegan (ease-out kubik). static: 0. */
const motionDx = (motion: MotionKind | undefined, local: number, dur: number, baseX: number): number => {
  const span = Math.max(dur - 1, 1);
  switch (motion) {
    case "walk-across":
    case "ride-across":
      return interpolate(local, [0, span], [-400 - baseX, 1120 - baseX], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    case "enter-left": {
      const t = Math.min(local / Math.max(dur * 0.6, 1), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      return (-400 - baseX) * (1 - eased);
    }
    case "enter-right": {
      const t = Math.min(local / Math.max(dur * 0.6, 1), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      return (1120 - baseX) * (1 - eased);
    }
    default:
      return 0;
  }
};

/** Perkiraan kata karaoke bila spec tidak membawa timing kata
 *  (misalnya contoh di spec.ts): kata dibagi rata sepanjang adegan. */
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

export const AutoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const shot = shotAt(frame);
  const local = frame - shot.startFrame;
  const dur = shot.endFrame - shot.startFrame + 1;
  const line = SPEC.lines[shot.line];
  const motion = shot.motion ?? "static";
  const moving = motion === "walk-across" || motion === "ride-across";
  const zoom =
    shot.camera === "push-in"
      ? interpolate(local, [0, 90], [1, 1.1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: PREMIUM,
        })
      : 1;
  const karaokeWords =
    line.karaoke && line.karaoke.length > 0
      ? line.karaoke
      : estimateKaraoke(line.text, shot.startFrame, shot.endFrame);
  // Penempatan bermotor (vehicle "motorbike") digambar sebagai SATU
  // Rider: penempatan pertama = pengendara, kedua = penumpang di
  // motor yang sama. Sisanya digambar sebagai Character biasa.
  const bikes = shot.characters.filter((c) => c.vehicle === "motorbike");
  const onFoot = shot.characters.filter((c) => c.vehicle !== "motorbike");
  const bike = bikes[0];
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
        <Scene id={shot.scene} local={local} moving={moving} />
        {onFoot.map((c, i) => {
          const dx = motionDx(motion, local, dur, c.x);
          return (
            <React.Fragment key={i}>
              <ContactShadow x={c.x + dx} y={c.y} scale={c.scale ?? 1} />
              <Character
                preset={c.id}
                x={c.x + dx}
                y={c.y}
                scale={c.scale ?? 1}
                expr={c.expr ?? "smile"}
                pose={c.pose ?? "stand"}
                local={local}
                boff={i * 37}
              />
            </React.Fragment>
          );
        })}
        {bike ? (
          <React.Fragment>
            <ContactShadow
              x={bike.x + motionDx(motion, local, dur, bike.x) + 30 * (bike.scale ?? 1)}
              y={bike.y}
              scale={(bike.scale ?? 1) * 1.6}
              foot={484}
            />
            <Rider
              rider={bike.id}
              passenger={bikes[1]?.id}
              x={bike.x + motionDx(motion, local, dur, bike.x)}
              y={bike.y}
              scale={bike.scale ?? 1}
              expr={bike.expr ?? "smile"}
              passengerExpr={bikes[1]?.expr ?? "smile"}
              local={local}
            />
          </React.Fragment>
        ) : null}
      </div>
      {shot.label ? <DateLabel text={shot.label} /> : null}
      {shot.beatWord ? <BeatWord word={shot.beatWord} local={local} /> : null}
      <KaraokeText words={karaokeWords} frame={frame} />
      <Vignette />
    </AbsoluteFill>
  );
};
