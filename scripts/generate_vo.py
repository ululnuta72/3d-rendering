#!/usr/bin/env python3
"""Generate the edge-tts voiceover for an AutoVideo spec and compute timing.

Reads the AI-written spec.json (no frame numbers), synthesizes one mp3
per narration line with edge-tts, measures each line's real duration,
then computes shot start/end frames at 30 fps and writes the timed
spec module plus the render matrix, the joined vo.mp3, and the SAS
title/caption files.

Two-stage timing: a shot starts at its line's VO onset and runs until
the next line's onset (the 0.3s gap between lines belongs to the shot
before it); the last shot runs to the end of the audio. This is what
keeps the cuts and karaoke in sync with the voice.

Fails loudly if edge-tts is unavailable — there is no fallback voice.
"""

import argparse
import asyncio
import json
import math
import subprocess
import sys
import time
from pathlib import Path

FPS = 30
CHUNK_FRAMES = 120
GAP_SECONDS = 0.3
MAX_TOTAL_FRAMES = 3600
RATE = "+0%"

# Types — kept identical to src/videos/auto/spec.ts, so the generated
# spec-timed.ts can replace spec.ts and stand on its own.
TYPE_HEADER = """// Types — kept identical to src/videos/auto/spec.ts.
export type Expr =
  | "smile"
  | "amazed"
  | "worried"
  | "shock"
  | "stern"
  | "sad"
  | "content"
  | "frozen"
  | "laugh"
  | "angry";

export type Pose =
  | "stand"
  | "point"
  | "pointL"
  | "wave"
  | "worried"
  | "reachL"
  | "stop"
  | "walk";

export type SceneId = "night-alley" | "room" | "stage" | "day-street";

export type CameraKind = "locked" | "push-in";

export type NarrationLine = { text: string };

export type CharacterPlacement = {
  id: string;
  x: number;
  y: number;
  scale?: number;
  expr?: Expr;
  pose?: Pose;
};

export type ShotSpec = {
  line: number;
  scene: SceneId;
  characters: CharacterPlacement[];
  camera: CameraKind;
  beatWord?: string;
  label?: string;
  highlight?: string;
};

export type Spec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  lines: NarrationLine[];
  shots: ShotSpec[];
};

export type TimedShot = ShotSpec & { startFrame: number; endFrame: number };

export type TimedSpec = {
  title: string;
  niche: string;
  language: "id";
  voice: string;
  target_duration_seconds: number;
  lines: NarrationLine[];
  shots: TimedShot[];
  totalFrames: number;
};
"""


def sh(cmd):
    subprocess.run(cmd, check=True)


def ffprobe_duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        check=True, capture_output=True, text=True,
    ).stdout.strip()
    return float(out)


def synth_line(text, voice, out_mp3):
    last = None
    for attempt in range(1, 6):  # Microsoft's endpoint sometimes answers 403 for a while; retry before failing
        try:
            import edge_tts
            asyncio.run(edge_tts.Communicate(text, voice, rate=RATE).save(str(out_mp3)))
            return
        except Exception as e:
            last = e
            print(f"edge-tts attempt {attempt}/5 failed ({e})", file=sys.stderr)
            if attempt < 5:
                time.sleep(4 * attempt)
    print(f"::error::edge-tts unavailable after 5 attempts ({last}); no fallback voice is used.", file=sys.stderr)
    raise SystemExit(1)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--spec", type=Path, required=True, help="AI-written spec.json (no frame numbers)")
    parser.add_argument("--out", type=Path, required=True, help="Output directory")
    args = parser.parse_args()

    spec = json.loads(args.spec.read_text(encoding="utf-8"))
    voice = spec.get("voice") or "id-ID-ArdiNeural"
    lines = [line["text"] for line in spec["lines"]]
    if not lines:
        raise SystemExit("spec has no narration lines")
    if len(spec["shots"]) != len(lines):
        raise SystemExit("spec must have exactly one shot per narration line")
    out = args.out
    out.mkdir(parents=True, exist_ok=True)

    line_files = []
    durations = []
    for i, text in enumerate(lines):
        mp3 = out / f"line-{i:02d}.mp3"
        synth_line(text, voice, mp3)
        d = ffprobe_duration(mp3)
        line_files.append(mp3)
        durations.append(d)
        print(f"line {i}: {d:.2f}s  {text[:60]}")

    silence = out / "silence.mp3"
    sh(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i",
        "anullsrc=r=24000:cl=mono", "-t", str(GAP_SECONDS),
        "-c:a", "libmp3lame", "-q:a", "9", str(silence)])
    gap = ffprobe_duration(silence)

    concat = out / "concat.txt"
    with concat.open("w", encoding="utf-8") as f:
        for i, mp3 in enumerate(line_files):
            f.write(f"file '{mp3.resolve()}'\n")
            if i < len(line_files) - 1:
                f.write(f"file '{silence.resolve()}'\n")
    vo = out / "vo.mp3"
    sh(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0",
        "-i", str(concat), "-c:a", "libmp3lame", "-q:a", "3", str(vo)])

    onsets = []
    t = 0.0
    for i, d in enumerate(durations):
        onsets.append(t)
        t += d + (gap if i < len(durations) - 1 else 0.0)
    total_seconds = t
    total_frames = math.ceil(total_seconds * FPS)
    if total_frames > MAX_TOTAL_FRAMES:
        raise SystemExit(
            f"::error::total {total_frames} frames exceeds the registered AutoVideo "
            f"duration ({MAX_TOTAL_FRAMES} frames = 120s); shorten the target duration or the lines."
        )

    timed_shots = []
    for i, shot in enumerate(spec["shots"]):
        start = int(round(onsets[i] * FPS))
        end = (int(round(onsets[i + 1] * FPS)) - 1) if i + 1 < len(onsets) else total_frames - 1
        timed_shots.append({**shot, "startFrame": start, "endFrame": end})

    timed = dict(spec)
    timed["shots"] = timed_shots
    timed["totalFrames"] = total_frames

    (out / "spec-timed.ts").write_text(
        "// AUTO-GENERATED by scripts/generate_vo.py — do not edit by hand.\n"
        "// Source: the AI-written spec.json plus measured edge-tts line durations.\n"
        + TYPE_HEADER
        + "\nexport const SPEC: TimedSpec = "
        + json.dumps(timed, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )

    chunks = []
    for job, start in enumerate(range(0, total_frames, CHUNK_FRAMES)):
        end = min(start + CHUNK_FRAMES - 1, total_frames - 1)
        chunks.append({"job": job, "start": start, "end": end, "frames": end - start + 1})
    (out / "matrix.json").write_text(json.dumps({"include": chunks}) + "\n", encoding="utf-8")

    (out / "title.txt").write_text(spec["title"] + "\n", encoding="utf-8")
    (out / "caption.txt").write_text(spec["title"] + "\n\n" + " ".join(lines) + "\n", encoding="utf-8")

    print(f"TOTAL_SECONDS={total_seconds:.2f}")
    print(f"TOTAL_FRAMES={total_frames}")
    print(f"CHUNKS={len(chunks)}")
    print(f"Wrote spec-timed.ts, matrix.json, vo.mp3, title.txt, caption.txt to {out}")


if __name__ == "__main__":
    main()
