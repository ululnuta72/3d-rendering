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
is sent as SSML, not plain text: prosody rate −4% plus a 350ms break
after every sentence end, so it sounds less flat and robotic than
the plain-text voice in the first test video. Word timings come from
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
- `scripts/generate_vo.py` — spec → voiceover (edge-tts SSML +
  WordBoundary karaoke timings, or ElevenLabs) + timed spec +
  render matrix + SAS title/caption.
- `config/scheduled-auto.json` — placeholder scheduled config.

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
- Total video length is capped at 120 seconds (the AutoVideo
  composition is registered with 3600 frames); `generate_vo.py`
  fails loudly if the VO runs longer.
