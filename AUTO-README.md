# AutoVideo — automated Remotion video pipeline

Video output looks like this repo (Remotion vertical videos, the same
visual language as Video33 "Penumpang Terakhir": bean-head SVG
characters, Poppins ExtraBold karaoke text, beat word, date label,
vignette, locked-off camera + push-ins) — but the whole flow is
automated like ululnuta72/bm: give a brief, the AI writes the video
definition, edge-tts generates the voiceover, GitHub Actions renders
it, and the finished mp4 is posted to SAS (Social AI Scheduler).

## How a run works

1. **Plan** (`plan` job): `scripts/generate_spec.py` asks an
   OpenAI-compatible chat API to turn the brief into a JSON spec
   (narration lines + one shot per line, picking only from the
   template's fixed vocabulary: 4 scenes, 3 characters, expressions,
   poses, motion, vehicle, locked/push-in camera). The AI matches
   scene, motion, and vehicle to the narration — a line about riding
   a motorbike gets a motorbike shot, not a standing character.
   The AI never writes React code.
   Then `scripts/generate_vo.py` synthesizes the voiceover, one mp3
   per line, measures each line's real duration, and computes shot
   start/end frames at 30 fps — this is what keeps the cuts and
   karaoke in sync with the voice. With edge-tts it also captures
   word timings (WordBoundary events) for true word-by-word karaoke.
   If the total VO duration misses the target by more than 10% (or
   3s), the AI revises the narration and the VO is regenerated
   (max 2 attempts).
2. **Render** (`render` job): the timed spec replaces
   `src/videos/auto/spec.ts`, then the render farm (same pattern as
   `render-v33`) renders 120-frame chunks in parallel on
   ubuntu-latest and verifies each chunk with ffprobe.
3. **Publish** (`publish` job): chunks are concatenated, the
   voiceover is muxed in, the final `auto-final.mp4` is uploaded to
   a GitHub Release (`auto-<run_id>`) and as an artifact. If the run
   is scheduled or `publish` was checked, the video is then posted
   to SAS.

## Run it manually

Actions tab → "Auto video (brief -> AI spec -> VO -> render -> SAS)"
→ Run workflow. Fill in the brief; the rest has defaults (language
id, 60 seconds, niche AUTO, voice id-ID-ArdiNeural, voice engine
edge-tts). Leave `publish` unchecked to render without posting — the
finished mp4 is in the `auto-final` artifact and the release.

## Secrets (GitHub → Settings → Secrets and variables → Actions)

- `OPENAI_API_KEY` — API key for the OpenAI-compatible chat API used
  to write the spec. Optional Actions variables: `OPENAI_BASE_URL`
  (default `https://ollama.com/v1`), `OPENAI_MODEL` (default
  `gemma4:cloud`).
- `SCHEDULER_API_BASE_URL` — SAS base URL, e.g. `https://sas.example.com`.
- `SCHEDULER_API_KEY` — SAS API key.
- `SCHEDULER_PLATFORM` — `FACEBOOK`, `INSTAGRAM`, or `YOUTUBE`.
- `SCHEDULER_ACCOUNT_ID` — destination account ID in SAS.
- `ELEVENLABS_API_KEY` — only needed when the workflow runs with
  voice engine `elevenlabs` (see below).
- `ELEVENLABS_VOICE_ID` — only needed with `elevenlabs`: the voice
  ID from the ElevenLabs voice library.

Never put any of these in a file or in chat — secrets only.

## Voiceover: edge-tts (free default) or ElevenLabs

Default engine is **edge-tts** (free, no key needed). The narration
is sent as plain text with prosody rate −4% (slightly slower, so it
sounds less flat and robotic than the plain-text voice in the first
test video). Hand-built SSML must never be passed to edge-tts — the
library escapes it and reads the markup aloud as narration (that
bug cost a whole test run). Word timings come from
edge-tts WordBoundary events, so the karaoke highlights each word
exactly when it is spoken. Edge-tts only has two Indonesian voices
(id-ID-ArdiNeural, id-ID-GadisNeural) — there is no better free
voice to switch to.

**ElevenLabs** sounds more natural, but it is a paid API. To use it:

1. Create an account at elevenlabs.io and get an API key.
2. Pick a voice in the ElevenLabs voice library (Voices page) and
   copy its voice ID.
3. Add `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` as GitHub
   Secrets (same place as the other secrets above).
4. Run the workflow with `voice_engine` set to `elevenlabs`.

Notes: ElevenLabs' text-to-speech endpoint gives no word timings,
so karaoke falls back to splitting the line's words evenly across
its duration (less precise than edge-tts). The `voice` workflow
input (an edge-tts voice name) is ignored when elevenlabs is
selected — the voice comes from `ELEVENLABS_VOICE_ID` instead. The
model used is `eleven_multilingual_v2`. Usage is billed by
ElevenLabs; the workflow fails loudly with a clear message if the
key or the voice ID is missing.

## DynamicVideo — AI images per shot

Same automation as AutoVideo, but every shot's visual is an
AI-generated image instead of the fixed template library — so any
story can be told, not only the ones the template has assets for.

## How a dynamic run works

1. **Spec** (`spec` job): `scripts/generate_dynamic_spec.py` asks
   the chat API to turn the brief into a JSON spec: narration lines
   plus one shot per line, where each shot carries an `imagePrompt`
   (a complete visual description: setting, action, mood, framing,
   in English) and a `camera` (zoom-in / zoom-out / pan-left /
   pan-right / static). The spec also has ONE `character` field: a
   one-paragraph protagonist description, written once and repeated
   verbatim in every image prompt.
2. **Voiceover + images, in parallel** (`voiceover` and `images`
   jobs, both need only `spec`): the voiceover job runs
   `scripts/generate_vo.py` exactly like AutoVideo (same VO engines,
   same word-boundary karaoke timings), passing
   `--type-header-file src/videos/dynamic/types.ts` so the timed
   spec is typed for the dynamic pipeline. The images job runs
   `scripts/generate_images.py`, which downloads one image per shot
   from Pollinations.ai and writes `images.json` (shot, file,
   prompt, seed).
3. **Render** (`render` job): the timed spec replaces
   `src/videos/dynamic/spec.ts` and the shot images are copied to
   `public/dynamic/`, then the render farm renders 120-frame chunks
   of the `DynamicVideo` composition — one generated image per shot,
   full-screen, with a Ken Burns camera move — and verifies each
   chunk with ffprobe.
4. **Publish** (`publish` job): same as AutoVideo — chunks are
   concatenated, the voiceover is muxed in, the final
   `dynamic-final.mp4` is uploaded to a GitHub Release
   (`dynamic-<run_id>`) and as an artifact, and posted to SAS when
   scheduled or `publish` is checked.

The plan stage is parallel on purpose: voiceover and images do not
depend on each other, so they run at the same time and the run is
faster. Image generation itself stays sequential inside the `images`
job — Pollinations' anonymous tier allows 1 request per 45 seconds
per IP, so the script sleeps 46s between requests (about 8 minutes
for 10 images) and retries 402/503 up to 5 times with a 60s wait.
Do NOT parallelize the image requests.

When Pollinations is too slow or saturated, use `assets_source:
repo` instead: Muse writes the spec (`config/dynamic-spec.json`)
and generates the images (`public/dynamic/shot-*.jpg`) and commits
both to the repo, then the run is dispatched with `assets_source`
set to `repo` — the spec and images jobs are skipped and render
reads the images from the checkout. Muse-generated images have one
big advantage over Pollinations: the first shot is used as a
character reference for the rest, so the protagonist stays
consistent across shots.

## Images: Pollinations.ai (free, no key)

- No API key, no signup. Endpoint:
  `GET https://image.pollinations.ai/prompt/{prompt}?width=1080&height=1920&model=flux&seed={seed}`.
- Anonymous tier: 1 request per 45 seconds per IP (the script
  sleeps 46s). A free API key (POLLINATIONS_API_KEY secret) raises
  the 402 rate limit, but it does NOT fix HTTP 503 capacity errors
  (proven 30 Nov 2026: run 46382720802 still hit 5x 503 with the
  key set). If flux is saturated, try `model: turbo` — a different
  model may run on a different capacity pool (proven 30 Nov 2026:
  turbo generated all images in run 46385302363 despite several
  503s, retried through). Do NOT pass `private=true`: it needs a
  registered account and returns HTTP 402 for anonymous requests
  (proven 30 Nov 2026). Anonymous-tier images appear in
  Pollinations' public feed and may still carry a small
  Pollinations logo.
- A fixed style suffix is appended to every prompt (rich-color
  cartoon illustration, bold outlines, vibrant colors, vertical
  9:16, no text, no watermark), keeping the look close to the
  AutoVideo template.
- Each image is validated as a real JPEG (magic bytes + size) and
  retried up to 5 times with a 60s wait; the job fails loudly if
  any image cannot be produced — no placeholder images.

## Character consistency — the honest caveat

Per-shot generation has no memory: the same protagonist will look
slightly different from shot to shot (face, outfit details drift).
The `character` field — the same description repeated verbatim in
every prompt — is the only mitigation this pipeline has, and it
reduces the drift but does not eliminate it. If a video needs a
perfectly consistent character, use the AutoVideo template instead.

## Run it manually / enable the schedule

Actions tab → "Dynamic video (brief -> AI spec -> VO -> AI images
-> render -> SAS)" → Run workflow. Same inputs as AutoVideo
(brief, language id, 60 seconds, niche DYNAMIC, voice
id-ID-ArdiNeural, voice engine edge-tts). Leave `publish`
unchecked to render without posting.

To schedule it: pick the niche, replace the placeholder brief in
`config/scheduled-dynamic.json`, and uncomment the `schedule:`
block at the top of `.github/workflows/dynamic-video.yml`. The
AutoVideo pipeline is untouched by all of this.

## Enable the schedule

1. Pick the niche and replace the placeholder brief in
   `config/scheduled-auto.json` (niche label, voice, target
   duration, and a brief that tells the AI to vary topics per run).
2. Uncomment the `schedule:` block at the top of
   `.github/workflows/auto-video.yml` (currently 00:07 and 12:07 WIB,
   same as bm). The schedule only runs from the default branch.
3. Make sure the SAS secrets are set — scheduled runs post
   automatically, with no human review.

## Files

- `src/videos/auto/` — the template: `AutoVideo.tsx` (composition,
  incl. per-shot motion and the motorbike rider), `spec.ts` (types +
  a small sample spec, incl. motion, vehicle, and karaoke word
  timings), `characters.tsx` (parameterized bean-head characters:
  host, guest, elder — plus `Motorbike` and `Rider`), `scenes.tsx`
  (4 reusable 2D backgrounds, with a `moving` mode that scrolls the
  road and drifts the clouds), `karaoke.tsx` (word-by-word karaoke
  text, beat word, date label, vignette).
- `scripts/auto.schema.json` — JSON Schema for the AI-written spec.
- `scripts/generate_spec.py` — brief → spec (adapted from bm's
  `generate_job.py`: same ask_model, schema validation, CTA append,
  revise-for-duration).
- `scripts/generate_vo.py` — spec → voiceover (edge-tts plain text
  + rate −4% + WordBoundary karaoke timings, or ElevenLabs) + timed
  spec + render matrix + SAS title/caption. Accepts
  `--type-header-file` / `--timed-spec-type` so the DynamicVideo
  pipeline can reuse it with its own types.
- `config/scheduled-auto.json` — placeholder scheduled config.
- `src/videos/dynamic/` — the dynamic pipeline: `DynamicVideo.tsx`
  (composition: one AI image per shot + Ken Burns camera + karaoke),
  `types.ts` (the types, single source of truth), `spec.ts` (sample
  spec; the images are `staticFile("dynamic/shot-NN.jpg")` and do
  not exist locally).
- `scripts/dynamic.schema.json` — JSON Schema for the AI-written
  dynamic spec.
- `scripts/generate_dynamic_spec.py` — brief → dynamic spec
  (narration + imagePrompt per shot + one `character` description).
- `scripts/generate_images.py` — spec → one Pollinations image per
  shot (16s between requests, JPEG validation, manifest
  `images.json`).
- `.github/workflows/dynamic-video.yml` — the dynamic workflow:
  `spec` → `voiceover` + `images` in parallel → render →
  publish + SAS.
- `config/scheduled-dynamic.json` — placeholder scheduled config
  for the dynamic pipeline.

## Known limits

- Template visuals are reusable by design, so videos in one niche
  look similar (same 3 characters, same 4 scenes). New characters
  or scenes need new template code — the AI cannot invent them.
- The AI can get facts wrong; there is no fact-checking step. Keep
  briefs on topics where a mistake is cheap, and review the first
  few runs before enabling the schedule.
- The first run is a shakedown: nothing in this pipeline could be
  compile-tested locally (the repo content cannot be executed here),
  so expect a fix cycle — check the plan job's spec.json and the
  render logs first if a run fails.
- Total video length is capped at 120 seconds (the AutoVideo and
  DynamicVideo compositions are registered with 3600 frames);
  `generate_vo.py` fails loudly if the VO runs longer.
- DynamicVideo: the protagonist's face/outfit drifts between shots
  (see the character-consistency caveat above); image generation is
  the slowest step (~16s per shot, so a 60s video spends ~3 minutes
  on images); Pollinations is a free third-party service — its
  availability, rate limits, and logo policy may change, and the
  images step fails loudly if it cannot deliver.
