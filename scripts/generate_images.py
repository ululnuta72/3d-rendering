#!/usr/bin/env python3
"""Generate one AI image per shot for a DynamicVideo spec.

Image provider: Pollinations.ai — free, no API key, no signup.
GET https://image.pollinations.ai/prompt/{urlencoded-prompt}
    ?width=1080&height=1920&model=flux&seed={seed}

Anonymous tier rate limit: 1 image every 45 seconds per IP (stated
in Pollinations' 402 FREE_LIMIT error body), so this script sleeps
46s between requests (about 8 minutes for 10 images). GitHub
Actions runners share IPs with many other users, so the limit is
often already consumed when a run starts — retries wait 60s and try
up to 5 times. A free Pollinations API key (register at
enter.pollinations.ai, set as the POLLINATIONS_API_KEY secret)
raises the 402 rate limit, but it does NOT fix HTTP 503 capacity
errors: proven 30 Nov 2026 (run 46382720802), shots 0-1 succeeded
with the key set and shot 2 still failed 5x 503 "The Classic API
is at its limit right now". When the flux model is saturated, try
--model turbo: a different model may run on a different capacity
pool. Anonymous-tier images appear in the public Pollinations feed
and may carry a small Pollinations logo. Do NOT pass private=true:
it requires a registered account and returns HTTP 402 Payment
Required for anonymous requests (proven 30 Nov 2026: flux+private=402,
flux=200).

Each shot's final prompt is: imagePrompt + ", " + character + ", " +
STYLE_SUFFIX. The character description is repeated verbatim in
every prompt — the only character-consistency lever this pipeline
has; faces and outfits will still drift between shots, which is
inherent to per-shot generation.

Uses only the Python standard library (urllib). Fails loudly if any
image cannot be produced after retries — no placeholder images.
"""

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

BASE_URL = "https://image.pollinations.ai/prompt"
WIDTH = 1080
HEIGHT = 1920
MODELS = ("flux", "turbo")
RATE_LIMIT_SECONDS = 46
RETRY_SECONDS = 60
MAX_ATTEMPTS = 5
MIN_JPEG_BYTES = 10_000

# Fixed style suffix appended to every prompt, keeping the look close
# to the AutoVideo template the user already approved: rich-color
# cartoon, bold outlines, vibrant colors, vertical framing, no text.
STYLE_SUFFIX = (
    "rich-color cartoon illustration, bold outlines, vibrant colors, "
    "vertical 9:16 composition, no text, no watermark"
)


def build_url(prompt, seed, model):
    params = {
        "width": WIDTH,
        "height": HEIGHT,
        "model": model,
        "seed": seed,
    }
    # A free Pollinations API key (POLLINATIONS_API_KEY secret) raises
    # the anonymous rate limit; without it the shared runner IP is
    # often already over the 1-image-per-45s limit.
    token = os.environ.get("POLLINATIONS_API_KEY")
    if token:
        params["token"] = token
    query = urllib.parse.urlencode(params)
    return f"{BASE_URL}/{urllib.parse.quote(prompt, safe='')}?{query}"


def download_image(url):
    request = urllib.request.Request(url, headers={"User-Agent": "DynamicVideo/1.0"})
    with urllib.request.urlopen(request, timeout=120) as response:
        if response.status != 200:
            raise RuntimeError(f"Pollinations returned HTTP {response.status}")
        return response.read()


def is_valid_jpeg(data):
    return len(data) > MIN_JPEG_BYTES and data[:3] == b"\xff\xd8\xff"


def fetch_shot(prompt, seed, out_path, first_request, model):
    """Download one image with retries. Returns the byte count."""
    url = build_url(prompt, seed, model)
    last_error = None
    for attempt in range(1, MAX_ATTEMPTS + 1):
        if attempt > 1:
            # Retry after a 402 (rate limit) / 503 (capacity): wait
            # longer than the 45s/IP window so the next attempt has a
            # real chance, instead of failing again inside the window.
            time.sleep(RETRY_SECONDS)
        elif not first_request:
            # Anonymous tier: 1 image per 45 seconds per IP. Sleep
            # before every request except the very first one of the run.
            time.sleep(RATE_LIMIT_SECONDS)
        try:
            data = download_image(url)
        except Exception as error:
            last_error = error
            print(f"  attempt {attempt}/{MAX_ATTEMPTS} failed ({error})", file=sys.stderr)
            continue
        if not is_valid_jpeg(data):
            last_error = RuntimeError(
                f"downloaded data is not a valid JPEG ({len(data)} bytes)"
            )
            print(f"  attempt {attempt}/{MAX_ATTEMPTS} failed ({last_error})", file=sys.stderr)
            continue
        out_path.write_bytes(data)
        return len(data)
    raise SystemExit(f"::error::could not generate image after {MAX_ATTEMPTS} attempts: {last_error}")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--spec", type=Path, required=True, help="AI-written dynamic spec.json")
    parser.add_argument("--out", type=Path, required=True, help="Output directory for shot-*.jpg + images.json")
    parser.add_argument("--model", default="flux", choices=list(MODELS),
                        help="Pollinations model: flux (default, higher quality) or turbo (faster, different capacity pool — try it when flux returns 503)")
    args = parser.parse_args()

    spec = json.loads(args.spec.read_text(encoding="utf-8"))
    character = spec.get("character")
    shots = spec.get("shots")
    if not isinstance(character, str) or not character.strip():
        raise SystemExit("spec has no character description")
    if not isinstance(shots, list) or not shots:
        raise SystemExit("spec has no shots")

    out = args.out
    out.mkdir(parents=True, exist_ok=True)

    manifest = []
    first_request = True
    for i, shot in enumerate(shots):
        image_prompt = shot.get("imagePrompt", "")
        if not isinstance(image_prompt, str) or not image_prompt.strip():
            raise SystemExit(f"shot {i} has no imagePrompt")
        final_prompt = f"{image_prompt.strip()}, {character.strip()}, {STYLE_SUFFIX}"
        seed = 1000 + i
        out_path = out / f"shot-{i:02d}.jpg"
        print(f"shot {i}: generating (model {args.model}, seed {seed}) ...")
        size = fetch_shot(final_prompt, seed, out_path, first_request, args.model)
        first_request = False
        print(f"shot {i}: {size} bytes -> {out_path.name}")
        manifest.append({"shot": i, "file": out_path.name, "prompt": final_prompt, "seed": seed})

    (out / "images.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Generated {len(manifest)} images in {out}")


if __name__ == "__main__":
    main()
