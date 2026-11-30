#!/usr/bin/env python3
"""Generate the voiceover for an AutoVideo spec and compute timing.

Reads the AI-written spec.json (no frame numbers), synthesizes one mp3
per narration line, measures each line's real duration, then computes
shot start/end frames at 30 fps and writes the timed spec module plus
the render matrix, the joined vo.mp3, and the SAS title/caption files.

Two-stage timing: a shot starts at its line's VO onset and runs until
the next line's onset (the 0.3s gap between lines belongs to the shot
before it); the last shot runs to the end of the audio. This is what
keeps the cuts and karaoke in sync with the voice.

Voiceover engines (--tts-engine):
- edge-tts (default, free): plain text is sent to Communicate with
  rate -4% (slightly slower, sounds less flat). The library builds
  the SSML envelope itself — hand-built SSML must NEVER be passed in,
  because the library escapes it and the markup gets read aloud as
  narration. Word timings come from edge-tts WordBoundary events,
  giving true word-by-word karaoke.
- elevenlabs (needs ELEVENLABS_API_KEY + ELEVENLABS_VOICE_ID): more
  natural voices, but a paid API. This endpoint gives no word
  timings, so karaoke falls back to an even split of the line's
  words across its duration.

Fails loudly if the chosen engine is unavailable — there is no
fallback voice.
"""

import argparse
import asyncio
import json
import math
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

FPS = 30
CHUNK_FRAMES = 120
GAP_SECONDS = 0.3
MAX_TOTAL_FRAMES = 3600
RATE = "-4%"

ELEVENLABS_MODEL = "eleven_multilingual_v2"
ELEVENLABS_URL = "https://api.elevenlabs.io/v1/text-to-speech"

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

export type MotionKind = "static" | "walk-across" | "ride-across" | "enter-left" | "enter-right";

export type KaraokeWord = { word: string; startFrame: number; endFrame: number };

export type NarrationLine = { text: string; karaoke?: KaraokeWord[] };

export type CharacterPlacement = {
  id: string;
  x: number;
  y: number;
  scale?: number;
  expr?: Expr;
  pose?: Pose;
  vehicle?: "motorbike";
};

export type ShotSpec = {
  line: number;
  scene: SceneId;
  characters: CharacterPlacement[];
  camera: CameraKind;
  motion?: MotionKind;
  beatWord?: string;
  label?: string;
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


async def _stream_edge_tts(text, voice, out_mp3):
    """Stream satu baris dari edge-tts: tulis audio ke mp3 dan kumpulkan
    WordBoundary (offset/durasi dalam tick 100ns -> detik). Teks HARUS
    polos: Communicate meng-escape teks lalu membungkusnya sendiri ke
    SSML (mkssml), jadi SSML buatan tangan akan DIBACAKAN sebagai teks
    — di run 30 Nov 13:56 WIB itu membuat tiap baris jadi ~23 detik
    dan total 7075 frame. Prosodi diatur lewat parameter rate di bawah."""
    import edge_tts
    communicate = edge_tts.Communicate(text, voice, rate=RATE)
    boundaries = []
    with open(out_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                boundaries.append({
                    "offset": chunk["offset"] / 10_000_000,
                    "duration": chunk["duration"] / 10_000_000,
                    "text": chunk["text"],
                })
    return boundaries


def synth_line_edge(text, voice, out_mp3):
    last = None
    for attempt in range(1, 6):  # Microsoft's endpoint sometimes answers 403 for a while; retry before failing
        try:
            return asyncio.run(_stream_edge_tts(text, voice, out_mp3))
        except Exception as e:
            last = e
            print(f"edge-tts attempt {attempt}/5 failed ({e})", file=sys.stderr)
            if attempt < 5:
                time.sleep(4 * attempt)
    print(f"::error::edge-tts unavailable after 5 attempts ({last}); no fallback voice is used.", file=sys.stderr)
    raise SystemExit(1)


def synth_line_elevenlabs(text, voice_id, out_mp3):
    """Satu baris via ElevenLabs. Mengembalikan [] — endpoint ini tidak
    memberi word timings, jadi karaoke memakai perkiraan (lihat
    estimate_karaoke)."""
    api_key = os.environ.get("ELEVENLABS_API_KEY")
    if not api_key:
        print("::error::ELEVENLABS_API_KEY is not set; add it (and ELEVENLABS_VOICE_ID) to GitHub Secrets to use the elevenlabs engine.", file=sys.stderr)
        raise SystemExit(1)
    if not voice_id:
        print("::error::ElevenLabs voice ID is missing; set ELEVENLABS_VOICE_ID in GitHub Secrets (a voice ID from the ElevenLabs voice library).", file=sys.stderr)
        raise SystemExit(1)
    payload = {
        "text": text,
        "model_id": ELEVENLABS_MODEL,
        "voice_settings": {"stability": 0.5, "similarity_boost": 0.75, "style": 0.0, "use_speaker_boost": True},
    }
    request = urllib.request.Request(
        f"{ELEVENLABS_URL}/{voice_id}",
        data=json.dumps(payload).encode(),
        headers={"xi-api-key": api_key, "Content-Type": "application/json", "Accept": "audio/mpeg"},
        method="POST",
    )
    last = None
    for attempt in range(1, 4):
        try:
            with urllib.request.urlopen(request, timeout=120) as response:
                data = response.read()
            if not data:
                raise RuntimeError("ElevenLabs returned empty audio")
            out_mp3.write_bytes(data)
            return []
        except Exception as e:
            last = e
            print(f"elevenlabs attempt {attempt}/3 failed ({e})", file=sys.stderr)
            if attempt < 3:
                time.sleep(4 * attempt)
    print(f"::error::ElevenLabs unavailable after 3 attempts ({last}); check ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID.", file=sys.stderr)
    raise SystemExit(1)


def synth_line(text, voice, out_mp3, tts_engine="edge-tts", elevenlabs_voice_id=None):
    """Sintesis satu baris; mengembalikan daftar word boundary
    [{offset, duration, text}] dalam detik, atau [] bila engine tidak
    memberi timing (elevenlabs)."""
    if tts_engine == "elevenlabs":
        return synth_line_elevenlabs(text, elevenlabs_voice_id, out_mp3)
    return synth_line_edge(text, voice, out_mp3)


def estimate_karaoke(text, onset_seconds, duration_seconds):
    """Perkiraan timing kata: kata dibagi rata sepanjang durasi baris.
    Dipakai bila engine tidak memberi word boundaries (elevenlabs)."""
    words = text.split()
    if not words:
        return []
    per = duration_seconds / len(words)
    return [
        {"word": word, "startFrame": int(round((onset_seconds + i * per) * FPS)),
         "endFrame": int(round((onset_seconds + (i + 1) * per) * FPS)) - 1}
        for i, word in enumerate(words)
    ]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--spec", type=Path, required=True, help="AI-written spec.json (no frame numbers)")
    parser.add_argument("--out", type=Path, required=True, help="Output directory")
    parser.add_argument("--tts-engine", choices=("edge-tts", "elevenlabs"), default="edge-tts",
                        help="Voiceover engine: edge-tts (free) or elevenlabs (needs ELEVENLABS_API_KEY + ELEVENLABS_VOICE_ID)")
    parser.add_argument("--elevenlabs-voice-id", default=None,
                        help="ElevenLabs voice ID (default: ELEVENLABS_VOICE_ID env)")
    parser.add_argument("--type-header-file", type=Path, default=None,
                        help="Optional .ts file holding type definitions; when given, its contents replace the embedded AutoVideo TYPE_HEADER in spec-timed.ts (used by the DynamicVideo pipeline with src/videos/dynamic/types.ts)")
    parser.add_argument("--timed-spec-type", default="TimedSpec",
                        help="Type name of the generated SPEC const (default TimedSpec; DynamicVideo passes TimedDynamicSpec)")
    args = parser.parse_args()

    spec = json.loads(args.spec.read_text(encoding="utf-8"))
    voice = spec.get("voice") or "id-ID-ArdiNeural"
    lines = [line["text"] for line in spec["lines"]]
    if not lines:
        raise SystemExit("spec has no narration lines")
    if len(spec["shots"]) != len(lines):
        raise SystemExit("spec must have exactly one shot per narration line")
    elevenlabs_voice_id = args.elevenlabs_voice_id or os.environ.get("ELEVENLABS_VOICE_ID") or None
    out = args.out
    out.mkdir(parents=True, exist_ok=True)

    line_files = []
    durations = []
    boundaries_per_line = []
    for i, text in enumerate(lines):
        mp3 = out / f"line-{i:02d}.mp3"
        boundaries = synth_line(text, voice, mp3, tts_engine=args.tts_engine, elevenlabs_voice_id=elevenlabs_voice_id)
        d = ffprobe_duration(mp3)
        line_files.append(mp3)
        durations.append(d)
        boundaries_per_line.append(boundaries)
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

    # Timing kata karaoke per baris: dari WordBoundary bila ada, kalau
    # tidak ada (elevenlabs) perkiraan bagi rata sepanjang durasi baris.
    timed_lines = []
    for i, line in enumerate(spec["lines"]):
        entry = {"text": line["text"]}
        boundaries = boundaries_per_line[i]
        if boundaries:
            karaoke = []
            for b in boundaries:
                start = int(round((onsets[i] + b["offset"]) * FPS))
                end = int(round((onsets[i] + b["offset"] + b["duration"]) * FPS)) - 1
                karaoke.append({"word": b["text"], "startFrame": start, "endFrame": max(end, start)})
            entry["karaoke"] = karaoke
        else:
            entry["karaoke"] = estimate_karaoke(line["text"], onsets[i], durations[i])
        timed_lines.append(entry)

    timed = dict(spec)
    timed["lines"] = timed_lines
    timed["shots"] = timed_shots
    timed["totalFrames"] = total_frames

    # Type header: the embedded AutoVideo header by default; the
    # DynamicVideo pipeline passes its own types file instead, and the
    # SPEC const is then typed with that pipeline's timed spec type.
    type_header = (
        Path(args.type_header_file).read_text(encoding="utf-8")
        if args.type_header_file
        else TYPE_HEADER
    )
    spec_type = args.timed_spec_type or "TimedSpec"

    (out / "spec-timed.ts").write_text(
        "// AUTO-GENERATED by scripts/generate_vo.py — do not edit by hand.\n"
        f"// Source: the AI-written spec.json plus measured {args.tts_engine} line durations and word timings.\n"
        + type_header
        + f"\nexport const SPEC: {spec_type} = "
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
