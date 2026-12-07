# Blender scene test — Adi at the dam

Tes scene beneran setelah pilot kubus+bola: apakah Blender headless di
GitHub Actions sanggup render satu shot animasi yang proper (karakter +
environment + gerakan kamera), dan berapa detik/frame-nya di scene yang
lebih berat.

## Scene

`make_scene.py` membangun scene dari nol (tidak ada `.blend` biner di
repo): 720x1280 vertikal, 24fps, 72 frame (3 detik). Adi, insinyur
berkepala besar gaya flat-cartoon (dibangun dari primitives: kepala
telur, dot eyes, kumis, helm biru, rompi oranye), berdiri di depan
dinding bendungan melengkung, mengangkat lengan kanan menunjuk ke
puncak bendungan sambil kepala mendongak; kamera slow push-in.
Sungai di kaki bendungan, satu punggung ngarai, sun + area light.

## Workflow

`.github/workflows/blender-scene-test.yml` (workflow_dispatch, 2 job
paralel):

| Job | Engine | Render |
|---|---|---|
| cycles | CYCLES CPU, 32 samples, denoise | PNG sequence + mp4 |
| workbench | BLENDER_WORKBENCH | PNG sequence + mp4 |

Tiap job mengukur: waktu download Blender 5.2.4 LTS (cache
`actions/cache`, fallback mirror Nluug), waktu render (detik/frame),
lalu merakit mp4 dengan ffmpeg dan upload artifact (mp4 + PNG +
timing).

## Hasil

(Pilot kubus+bola, 6 Des 2026: Cycles 21,77 dtk/frame, Workbench 0,46
dtk/frame — run 47654352389.)
