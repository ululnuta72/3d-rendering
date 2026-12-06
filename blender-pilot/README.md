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

## Hasil — run pertama (6 Des 2026, run 47654352389)

Workflow: `.github/workflows/blender-pilot.yml`, commit `23bd95c`.
Runner: `ubuntu-latest` (= ubuntu-26.04, image 20261129.15.1). **Kedua job
sukses**, 48/48 PNG 720x1280 terverifikasi + mp4 2,00 dtk @24fps.

| | Cycles CPU (32 sample + denoise) | Workbench |
|---|---|---|
| Download Blender 5.2.4 LTS (367 MB) | 10 dtk (canonical download.blender.org — jalan dari runner; mirror tidak terpakai) | 11 dtk |
| Render 48 frame | 1045 dtk → **21,77 dtk/frame** | 22 dtk → **0,46 dtk/frame** |
| Total wall-clock job | 18 mnt 14 dtk | 1 mnt 35 dtk |
| mp4 (h264, 720x1280, 24fps, 2,00 dtk, 48 frame) | 156 KB | 130 KB |

Pembanding lokal (VM 1,5 CPU): Cycles ~68–70 dtk/frame, Workbench
~2–10 dtk/frame — runner 4 vCPU ~3x lebih cepat untuk Cycles.

**Verdict:** Blender headless di GH Actions **viable**. Workbench
nyaris gratis (0,46 dtk/frame — cocok buat gaya flat/stylized).
Cycles CPU adalah bottleneck: 21,77 dtk/frame → video 60 dtk (1440
frame) butuh ~8,7 jam single-job; wajib dipecah per chunk paralel
(pola 15–18 job × 120 frame seperti farm Remotion) + sample rendah /
denoise. EEVEE tidak dipakai di pilot ini (butuh GPU/EGL).

Catatan: `download.blender.org` diblokir Cloudflare dari VM lokal
("Your request was blocked") tapi **jalan normal dari runner** —
fallback mirror Nluug ada di workflow untuk jaga-jaga.
