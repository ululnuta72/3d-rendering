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
   poses, locked/push-in camera). The AI never writes React code.
   Then `scripts/generate_vo.py` synthesizes the voiceover with
   edge-tts, one mp3 per line, measures each line's real duration,
   and computes shot start/end frames at 30 fps — this is what keeps
   the cuts and karaoke in sync with the voice. If the total VO
   duration misses the target by more than 10% (or 3s), the AI
   revises the narration and the VO is regenerated (max 2 attempts).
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
id, 60 seconds, niche AUTO, voice id-ID-ArdiNeural). Leave `publish`
unchecked to render without posting — the finished mp4 is in the
`auto-final` artifact and the release.

## Secrets (GitHub → Settings → Secrets and variables → Actions)

- `OPENAI_API_KEY` — API key for the OpenAI-compatible chat API used
  to write the spec. Optional Actions variables: `OPENAI_BASE_URL`
  (default `https://ollama.com/v1`), `OPENAI_MODEL` (default
  `gemma4:cloud`).
- `SCHEDULER_API_BASE_URL` — SAS base URL, e.g. `https://sas.example.com`.
- `SCHEDULER_API_KEY` — SAS API key.
- `SCHEDULER_PLATFORM` — `FACEBOOK`, `INSTAGRAM`, or `YOUTUBE`.
- `SCHEDULER_ACCOUNT_ID` — destination account ID in SAS.

Never put any of these in a file or in chat — secrets only.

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

- `src/videos/auto/` — the template: `AutoVideo.tsx` (composition),
  `spec.ts` (types + a small sample spec), `characters.tsx`
  (parameterized bean-head characters: host, guest, elder),
  `scenes.tsx` (4 reusable 2D backgrounds), `karaoke.tsx`
  (karaoke text, beat word, date label, vignette).
- `scripts/auto.schema.json` — JSON Schema for the AI-written spec.
- `scripts/generate_spec.py` — brief → spec (adapted from bm's
  `generate_job.py`: same ask_model, schema validation, CTA append,
  revise-for-duration).
- `scripts/generate_vo.py` — spec → edge-tts VO + timed spec +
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
