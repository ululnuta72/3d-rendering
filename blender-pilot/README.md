# Blender pilot — headless animation on GitHub Actions

Pilot kecil: apakah Blender headless bisa generate video animasi di
GitHub Actions (runner standar gratis, repo public)? Video generator
built-in Muse diblokir, jadi ini jalur alternatifnya.

## Scene

`make_scene.py` membangun scene dari nol (tidak ada `.blend` biner di
repo): 720x1280 vertikal, 24fps, 48 frame (2 detik) — ground plane,
kubus merah muter 360°, bola biru mantul, sun + area light, kamera
Track-To. Render settings default di script: Cycles CPU 32 sample +
denoising. Workflow menimpa engine dengan `-E` untuk job Workbench.

## Workflow

`.github/workflows/blender-pilot.yml` (workflow_dispatch, 2 job paralel):

| Job | Engine | Render |
|-----|--------|--------|
| cycles | CYCLES CPU, 32 samples, denoise | PNG sequence + mp4 |
| workbench | BLENDER_WORKBENCH | PNG sequence + mp4 |

Tiap job mengukur: waktu download Blender 5.2.4 LTS (cache
`actions/cache`, fallback mirror Nluug kalau download.blender.org
diblokir Cloudflare), waktu render (detik/frame), lalu merakit mp4
dengan ffmpeg dan upload artifact (mp4 + PNG + timing).

## Hasil

(Diisi setelah run pertama — lihat artifact `blender-pilot-cycles` /
`blender-pilot-workbench` dan file `timing-*.txt` di dalamnya.)
