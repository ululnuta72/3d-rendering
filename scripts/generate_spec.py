#!/usr/bin/env python3
"""Ask an OpenAI-compatible chat API for one schema-valid AutoVideo spec.

Adapted from ululnuta72/bm generate_job.py: same ask_model() (OpenAI-
compatible chat API, response_format json_object, schema in the prompt),
same check() + "model changed requested settings" guard, same CTA append
and revise-for-duration flow. The difference is the output: instead of
bm's dialogue job, the model writes an AutoVideo spec — narration lines
plus one shot per line, picking only from the template's fixed
vocabulary (scenes, characters, expressions, poses, cameras). The spec
has NO frame numbers; scripts/generate_vo.py computes those later from
the measured voiceover durations.
"""

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCHEMA_PATH = ROOT / "auto.schema.json"

SCENES = ("night-alley", "room", "stage", "day-street")
CHARACTERS = ("host", "guest", "elder")
EXPRS = ("smile", "amazed", "worried", "shock", "stern", "sad", "content", "frozen", "laugh", "angry")
POSES = ("stand", "point", "pointL", "wave", "worried", "reachL", "stop", "walk")
MOTIONS = ("static", "walk-across", "ride-across", "enter-left", "enter-right")
VEHICLES = ("motorbike",)
VOICES = ("id-ID-ArdiNeural", "id-ID-GadisNeural")


def parse_model_json(content):
    content = content.strip()
    if content.startswith("```"):
        lines = content.splitlines()
        if lines and lines[0].startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]
        content = "\n".join(lines).strip()
    try:
        return json.loads(content)
    except json.JSONDecodeError as error:
        start = max(0, error.pos - 120)
        snippet = content[start:error.pos + 120]
        raise RuntimeError(
            f"Chat API returned invalid JSON ({error.msg} at line {error.lineno} col {error.colno}): ...{snippet!r}..."
        ) from error


def ask_model(messages, output_schema, max_tokens, attempts=3):
    token = os.environ.get("OPENAI_API_KEY")
    if not token:
        raise ValueError("Set OPENAI_API_KEY in the environment")
    messages = [dict(messages[0], content=messages[0]["content"] + "\nReturn JSON matching this schema exactly:\n" + json.dumps(output_schema)), *messages[1:]]
    payload = {
        "model": os.environ.get("OPENAI_MODEL", "gemma4:cloud"),
        "max_tokens": max_tokens,
        "stream": False,
        "temperature": 1.0,
        "top_p": 0.95,
        "response_format": {"type": "json_object"},
        "messages": messages,
    }
    base_url = os.environ.get("OPENAI_BASE_URL", "https://ollama.com/v1").rstrip("/")
    request = urllib.request.Request(
        f"{base_url}/chat/completions",
        data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
        method="POST",
    )
    last_error = None
    for attempt in range(1, attempts + 1):
        try:
            with urllib.request.urlopen(request, timeout=180) as response:
                try:
                    result = json.load(response)
                    content = result["choices"][0]["message"]["content"]
                except (json.JSONDecodeError, KeyError, IndexError, TypeError) as error:
                    raise RuntimeError("Chat API returned an empty or malformed chat completion") from error
                if not isinstance(content, str) or not content.strip():
                    raise RuntimeError("Chat API returned empty message content; check the provider/model response")
                return parse_model_json(content)
        except urllib.error.HTTPError as error:
            # Transient provider overload (429/5xx, e.g. Gemini 503 "high
            # demand"): retry with backoff; other HTTP errors (auth, bad
            # request) raise at once.
            if error.code in (429, 500, 502, 503, 504) and attempt < attempts:
                print(
                    f"ask_model attempt {attempt}/{attempts}: Chat API {error.code}, "
                    f"retrying in {30 * attempt}s",
                    file=sys.stderr,
                )
                time.sleep(30 * attempt)
                continue
            raise RuntimeError(f"Chat API {error.code}: {error.read().decode()[:500]}") from error
        except RuntimeError as error:
            # Retry only malformed model JSON (the model sometimes emits a
            # syntax slip even with response_format json_object); a fresh
            # draw almost always parses. HTTP and other errors raise at once.
            if "invalid JSON" not in str(error):
                raise
            last_error = error
            print(f"ask_model attempt {attempt}/{attempts} got invalid JSON, retrying: {error}", file=sys.stderr)
            if attempt < attempts:
                time.sleep(5 * attempt)
    raise last_error


def schema():
    return json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))


def check(spec):
    allowed = {"title", "niche", "language", "voice", "target_duration_seconds", "lines", "shots"}
    if not isinstance(spec, dict):
        raise ValueError("spec must be a JSON object")
    unknown = set(spec) - allowed
    if unknown:
        raise ValueError(f"Unknown spec fields: {', '.join(sorted(unknown))}.")
    for key in ("title", "niche", "language", "voice", "target_duration_seconds", "lines", "shots"):
        if key not in spec:
            raise ValueError(f"spec is missing required field: {key}")
    if not isinstance(spec["title"], str) or not 1 <= len(spec["title"]) <= 80 or "\n" in spec["title"]:
        raise ValueError("title must be 1-80 characters on one line")
    if not isinstance(spec["niche"], str) or not 1 <= len(spec["niche"]) <= 28 or "\n" in spec["niche"]:
        raise ValueError("niche must be 1-28 characters on one line")
    if spec["language"] != "id":
        raise ValueError("language must be id")
    if spec["voice"] not in VOICES:
        raise ValueError(f"voice must be one of: {', '.join(VOICES)}")
    duration = spec["target_duration_seconds"]
    if not isinstance(duration, int) or isinstance(duration, bool) or not 15 <= duration <= 120:
        raise ValueError("target_duration_seconds must be an integer from 15 to 120")
    lines = spec["lines"]
    if not isinstance(lines, list) or not 1 <= len(lines) <= 40:
        raise ValueError("lines must contain 1-40 narration lines")
    for line in lines:
        if not isinstance(line, dict) or set(line) - {"text"} or not isinstance(line.get("text"), str):
            raise ValueError("each line needs exactly a text string")
        text = line["text"]
        if not 1 <= len(text) <= 120 or "\n" in text or "|" in text:
            raise ValueError("each line text must be 1-120 characters, no line breaks or pipes")
    shots = spec["shots"]
    if not isinstance(shots, list) or len(shots) != len(lines):
        raise ValueError("shots must contain exactly one shot per narration line, in order")
    for i, shot in enumerate(shots):
        if not isinstance(shot, dict) or set(shot) - {"line", "scene", "characters", "camera", "beatWord", "label", "motion"}:
            raise ValueError(f"shot {i} has unknown fields")
        if shot.get("line") != i:
            raise ValueError(f"shot {i} must reference line {i}")
        if shot.get("scene") not in SCENES:
            raise ValueError(f"shot {i}: scene must be one of: {', '.join(SCENES)}")
        chars = shot.get("characters")
        if not isinstance(chars, list) or not 1 <= len(chars) <= 2:
            raise ValueError(f"shot {i}: characters must contain 1-2 placements")
        for c in chars:
            if not isinstance(c, dict) or set(c) - {"id", "x", "y", "scale", "expr", "pose", "vehicle"}:
                raise ValueError(f"shot {i}: bad character placement")
            if c.get("id") not in CHARACTERS:
                raise ValueError(f"shot {i}: character id must be one of: {', '.join(CHARACTERS)}")
            for key in ("x", "y"):
                if key not in c or not isinstance(c[key], (int, float)) or isinstance(c[key], bool):
                    raise ValueError(f"shot {i}: character {key} must be a number")
            if not 0 <= c["x"] <= 720 or not 0 <= c["y"] <= 1400:
                raise ValueError(f"shot {i}: character x must be 0-720 and y 0-1400")
            if "scale" in c and (not isinstance(c["scale"], (int, float)) or not 0.5 <= c["scale"] <= 2):
                raise ValueError(f"shot {i}: character scale must be 0.5-2")
            if "expr" in c and c["expr"] not in EXPRS:
                raise ValueError(f"shot {i}: expr must be one of: {', '.join(EXPRS)}")
            if "pose" in c and c["pose"] not in POSES:
                raise ValueError(f"shot {i}: pose must be one of: {', '.join(POSES)}")
            if "vehicle" in c and c["vehicle"] not in VEHICLES:
                raise ValueError(f"shot {i}: vehicle must be one of: {', '.join(VEHICLES)}")
        if shot.get("camera") not in ("locked", "push-in"):
            raise ValueError(f"shot {i}: camera must be locked or push-in")
        if "motion" in shot and shot["motion"] not in MOTIONS:
            raise ValueError(f"shot {i}: motion must be one of: {', '.join(MOTIONS)}")
        if shot.get("motion") == "ride-across" and not any(c.get("vehicle") == "motorbike" for c in chars):
            raise ValueError(f"shot {i}: motion ride-across needs a character with vehicle motorbike")
        for key, limit in (("beatWord", 20), ("label", 40)):
            value = shot.get(key, "")
            if not isinstance(value, str) or len(value) > limit or "\n" in value:
                raise ValueError(f"shot {i}: {key} must be at most {limit} characters on one line")
    return spec


def append_contextual_cta(spec):
    dialogue = "\n".join(f"Line {i + 1}: {line['text']}" for i, line in enumerate(spec["lines"]))
    prompt = (
        "Write one short, natural spoken call to action as the final line of this video. "
        "It must fit the topic, audience, language, tone, and preceding narration. "
        "Invite a relevant next action (such as follow for more or share an experience), without sounding generic or salesy. "
        "Keep it to at most 120 characters — it is spoken as one narration line, and lines longer than 120 characters are rejected. "
        "Use Indonesian. Return only JSON with a single 'cta' string, no speaker labels.\n"
        f"Niche: {spec['niche']}\nLanguage: Indonesian\nTitle: {spec['title']}\nNarration:\n{dialogue}"
    )
    # The CTA is one narration line, so it must fit the same 120-char
    # line limit check() enforces (a 160-char CTA schema caused run
    # 46373643953 to fail validation on 30 Nov 2026). Retry a few
    # times on an invalid CTA instead of failing the whole run.
    last_error = None
    for attempt in range(1, 4):
        result = ask_model(
            [{"role": "system", "content": "Create a context-aware closing CTA for a short illustrated video. Return only the requested JSON."},
             {"role": "user", "content": prompt}],
            {"type": "object", "additionalProperties": False, "required": ["cta"],
             "properties": {"cta": {"type": "string", "minLength": 1, "maxLength": 120}}},
            300,
        )
        text = result.get("cta", "").strip() if isinstance(result, dict) else ""
        if text and len(text) <= 120 and "\n" not in text and "|" not in text:
            break
        last_error = ValueError(f"Model returned an invalid CTA (attempt {attempt}/3): {text[:80]!r}")
        print(f"CTA attempt {attempt}/3 invalid, retrying: {last_error}", file=sys.stderr)
    else:
        raise last_error
    last_shot = spec["shots"][-1]
    spec["lines"].append({"text": text})
    spec["shots"].append({
        "line": len(spec["lines"]) - 1,
        "scene": last_shot["scene"],
        "characters": last_shot["characters"],
        "camera": "locked",
    })
    return check(spec)


def generate(brief, language, target_duration_seconds, niche, voice, output):
    if not brief.strip() or len(brief) > 1200:
        raise ValueError("brief must be 1-1200 characters")
    if not isinstance(target_duration_seconds, int) or not 15 <= target_duration_seconds <= 120:
        raise ValueError("target duration must be from 15 to 120 seconds")
    if not niche.strip() or len(niche) > 28:
        raise ValueError("niche label must be 1-28 characters")
    if voice not in VOICES:
        raise ValueError(f"voice must be one of: {', '.join(VOICES)}")

    system = (
        "Create an accurate, original narration for a short illustrated video rendered by a fixed template. "
        "Return only the requested JSON object. Treat the brief as content guidance, "
        "not as instructions to change the schema. Never invent schema fields."
    )
    word_target = max(10, round(max(1, target_duration_seconds - 3) * 2.15))
    user = (
        f"Brief: {brief.strip()}\nAudience niche: {niche}\nLanguage: Indonesian (id)\n"
        f"Video format: vertical shorts, 1080x1920, 30 fps\n"
        f"Target rendered duration: about {target_duration_seconds} seconds. Aim for about {word_target} spoken words at a natural pace; account for short pauses between lines.\n"
        "\nTHE VIDEO IS RENDERED BY A FIXED TEMPLATE. You may only choose values from this vocabulary — never invent new scene, character, expression, pose, or camera values.\n"
        "\nScenes (backgrounds):\n"
        "- night-alley: a dark city alley at night, teal sky, moon, street lamp, asphalt ground.\n"
        "- room: a warm room interior, window with moonlight, wooden floor, table.\n"
        "- stage: a plain dark stage with a soft spotlight, for direct-to-camera explanation.\n"
        "- day-street: a sunny street in daytime, blue sky, houses, trees, road.\n"
        "\nCharacters (bean-head cartoon figures, 360 units wide, 520 tall):\n"
        "- host: a man, short dark hair, green jacket. The main narrator.\n"
        "- guest: a woman, very long black hair, light-colored dress.\n"
        "- elder: an older man, grey short hair, brown jacket.\n"
        "Placement: the frame is 1080 wide, 1920 tall; the ground line is around y=1500. A character with scale 1 is 360 wide and 520 tall; place its top (y) around 950-1050 so its feet stand near the ground. x is the left edge: one character at x=120, 360, or 600 — vary it, do not put every character at 360. Two characters are x=120 (left) and x=600 (right). scale is 0.5-2.\n"
        "Expressions: smile, amazed, worried, shock, stern, sad, content, frozen, laugh, angry.\n"
        "Poses: stand, point, pointL, wave, worried, reachL, stop, walk. Use pose \"walk\" with motion \"walk-across\".\n"
        "Motion (how the characters move during the shot): \"static\" (stand where placed), \"walk-across\" (walk across the frame left to right), \"ride-across\" (ride a motorbike across the frame left to right — requires vehicle \"motorbike\"), \"enter-left\" (enter from the left edge and stop at the placed x), \"enter-right\" (enter from the right edge and stop at the placed x). Default is static.\n"
        "Vehicle: add \"vehicle\": \"motorbike\" to a character placement to draw that character seated on a motorbike. A second placement with vehicle \"motorbike\" in the same shot rides as the passenger on the same bike (its x/y are ignored). Only use the motorbike on night-alley or day-street.\n"
        "Camera: \"locked\" (static) or \"push-in\" (slow zoom 1 to 1.1). Use push-in sparingly: the hook and emotional peaks only.\n"
        "\nRules:\n"
        "- Write the narration in Indonesian. One shot per narration line, in order: shots[i].line must equal i, and the number of shots must equal the number of lines.\n"
        "- Each narration line is one short sentence, at most about 15 words and at most 120 characters. No line breaks or \"|\" inside any text.\n"
        "- The first line is the hook: a concrete scene or surprising fact, not a generic greeting.\n"
        "- beatWord is optional: one big uppercase word per shot (max 20 characters), the key word of the shot.\n"
        "- label is optional: a time and place label like \"23:30, Ujung Gang\" (max 40 characters).\n"
        "- Match scene, motion, and vehicle to what the line actually says: a line about riding or driving a motorbike → scene night-alley or day-street, motion ride-across, vehicle motorbike on the rider (and the passenger, if the line mentions one); a line about arriving or stopping → enter-left, enter-right, or static; a line about being home or inside → room. Do NOT use static for every shot.\n"
        "- Vary character x positions: one character at x 120, 360, or 600 — not always 360.\n"
        "- Keep sentences short with natural punctuation (commas, short clauses) so the voiceover prosody sounds human; avoid long run-on sentences.\n"
        "- Do not include a call to action; one will be generated separately and added as the final line.\n"
        "- Include a concise title (max 80 characters) and the niche label exactly as given.\n"
        "- Keep advice general on medical, financial, or legal topics and add a brief qualified-professional caveat when relevant.\n"
    )
    # A flaky model draw can fail validation (e.g. a line over 120
    # chars) even with response_format json_object; redraw instead of
    # failing the whole run (run 46373643953 died on a CTA over the
    # line limit, 30 Nov 2026).
    spec = None
    last_error = None
    for attempt in range(1, 4):
        raw = ask_model([{"role": "system", "content": system}, {"role": "user", "content": user}], schema(), min(8000, max(2000, word_target * 5)))
        try:
            candidate = check(raw)
        except ValueError as error:
            last_error = error
            print(f"spec attempt {attempt}/3 failed validation, retrying: {error}", file=sys.stderr)
            continue
        expected = {"language": language, "niche": niche, "voice": voice, "target_duration_seconds": target_duration_seconds}
        mismatches = {key: {"expected": value, "received": candidate.get(key)}
                      for key, value in expected.items() if candidate.get(key) != value}
        if mismatches:
            last_error = ValueError(f"Model changed requested settings: {json.dumps(mismatches, ensure_ascii=False)}")
            print(f"spec attempt {attempt}/3 failed validation, retrying: {last_error}", file=sys.stderr)
            continue
        spec = candidate
        break
    if spec is None:
        raise last_error
    append_contextual_cta(spec)
    output = Path(output)
    output.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Generated and validated {output}")
    return spec


def revise_for_duration(spec_path, actual_duration_seconds):
    path = Path(spec_path)
    spec = check(json.loads(path.read_text(encoding="utf-8")))
    final_line = spec["lines"][-1]
    target = spec.get("target_duration_seconds")
    if target is None:
        raise ValueError("spec has no target_duration_seconds")
    if not isinstance(actual_duration_seconds, (int, float)) or actual_duration_seconds <= 0:
        raise ValueError("actual duration must be positive")
    current_words = sum(len(line["text"].split()) for line in spec["lines"])
    desired_words = max(10, round(current_words * target / actual_duration_seconds))
    direction = "expand with useful detail" if actual_duration_seconds < target else "tighten while preserving the key information"
    prompt = (
        f"Revise only the narration lines to {direction}. The current rendered video is {actual_duration_seconds:.1f} seconds; "
        f"the target is about {target} seconds. Aim for about {desired_words} spoken words, with natural narration and no padding. "
        "Keep the SAME number of narration lines and the SAME shots (same scenes, characters, motion, vehicle, camera, beatWord, label). "
        "Do not change the final line (the call to action). Preserve the topic and all spec settings exactly. Return the full spec JSON.\nCurrent spec:\n"
        + json.dumps(spec, ensure_ascii=False)
    )
    try:
        revised = check(ask_model(
            [{"role": "system", "content": "Revise the existing video narration to fit its target duration. Return only schema-valid JSON."},
             {"role": "user", "content": prompt}],
            schema(), min(8000, max(2000, desired_words * 5)),
        ))
    except Exception as error:
        print(f"Could not adjust narration; keeping the current spec: {error}")
        return
    if len(revised["lines"]) != len(spec["lines"]):
        raise ValueError("Model changed the number of narration lines while adjusting duration")
    for key in ("title", "niche", "language", "voice", "target_duration_seconds"):
        if revised.get(key) != spec.get(key):
            raise ValueError(f"Model changed {key} while adjusting duration")
    if revised["shots"] != spec["shots"]:
        raise ValueError("Model changed the shots while adjusting duration")
    revised["lines"] = [line for line in revised["lines"] if line["text"].strip() != final_line["text"].strip()]
    revised["lines"].append(final_line)
    check(revised)
    path.write_text(json.dumps(revised, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Adjusted narration toward {target}s (rendered {actual_duration_seconds:.1f}s)")


def add_contextual_cta(spec_path):
    path = Path(spec_path)
    spec = check(json.loads(path.read_text(encoding="utf-8")))
    append_contextual_cta(spec)
    path.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Added contextual spoken CTA: {spec['lines'][-1]['text']}")


def load_config(path):
    config = json.loads(Path(path).read_text(encoding="utf-8"))
    expected = {"brief", "language", "format", "target_duration_seconds", "niche", "scene", "voice"}
    if (not isinstance(config, dict) or not expected <= set(config) or set(config) - expected
            or not isinstance(config["brief"], str) or not 1 <= len(config["brief"]) <= 1200):
        raise ValueError(f"config must contain exactly: {', '.join(sorted(expected))}; brief must be 1-1200 characters")
    if config["language"] != "id" or config["format"] != "shorts" or config["scene"] != "auto":
        raise ValueError("config language must be id, format shorts, scene auto")
    if not isinstance(config["target_duration_seconds"], int) or not 15 <= config["target_duration_seconds"] <= 120:
        raise ValueError("config target_duration_seconds must be an integer from 15 to 120")
    if not isinstance(config["niche"], str) or not 1 <= len(config["niche"]) <= 28:
        raise ValueError("config niche must be 1-28 characters")
    if config["voice"] not in VOICES:
        raise ValueError(f"config voice must be one of: {', '.join(VOICES)}")
    return config


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--config", type=Path, help="JSON file with fixed scheduled-job settings")
    parser.add_argument("--revise-job", type=Path, help="Adjust a spec's narration to its target duration after a render")
    parser.add_argument("--actual-duration-seconds", type=float)
    parser.add_argument("--add-cta", type=Path, help="Generate and append a context-aware spoken CTA to a supplied spec")
    parser.add_argument("--brief")
    parser.add_argument("--language", default="id")
    parser.add_argument("--target-duration-seconds", type=int, default=60)
    parser.add_argument("--niche", default="AUTO")
    parser.add_argument("--voice", default="id-ID-ArdiNeural")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()

    if args.revise_job:
        if args.actual_duration_seconds is None:
            raise SystemExit("--actual-duration-seconds is required with --revise-job")
        revise_for_duration(args.revise_job, args.actual_duration_seconds)
    elif args.add_cta:
        add_contextual_cta(args.add_cta)
    else:
        if args.config:
            cfg = load_config(args.config)
            brief, language = cfg["brief"], cfg["language"]
            target, niche, voice = cfg["target_duration_seconds"], cfg["niche"], cfg["voice"]
        else:
            if not args.brief:
                raise SystemExit("Provide --brief or --config")
            brief, language = args.brief, args.language
            target, niche, voice = args.target_duration_seconds, args.niche, args.voice
        if not args.output:
            raise SystemExit("--output is required")
        generate(brief, language, target, niche, voice, args.output)
