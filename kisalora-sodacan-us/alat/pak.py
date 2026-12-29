#!/usr/bin/env python3
"""Bungkus film jadi ZIP yang dirender satu perintah di laptop. Jalankan dari folder proyek setelah mix.py dan subs.py:
  python3 alat/pak.py            -> hasil/<nama>-render.zip
  python3 alat/pak.py --uji      lalu ekstrak ke folder kosong dan render 40 frame untuk memastikan paketnya jalan
  python3 alat/pak.py --proyek   -> hasil/<nama>-proyek.zip: seluruh proyek, untuk dilanjutkan di chat atau komputer lain"""
import json, os, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
if '--proyek' in sys.argv:
    nama=json.load(open('proyek.json',encoding='utf-8'))['nama']; Z=Path(f'hasil/{nama}-proyek.zip'); Path('hasil').mkdir(exist_ok=True); buang={'cek','hasil','frame','frame-pratinjau','__pycache__','node_modules'}
    with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
        for p in sorted(Path('.').rglob('*')):
            if p.is_file() and not buang&set(p.parts) and not (p.suffix=='.wav' and p.name in('final.wav','mix_raw.wav','music.wav','sfx.wav')): z.write(p,f'{nama}-proyek/{p.as_posix()}')
    print(f'{Z}: {Z.stat().st_size/1e6:.1f} MB. Lanjutkan di tempat lain: ekstrak, lalu node alat/rakit.mjs; suara dibuat ulang dengan audio.py dan alat/mix.py'); sys.exit()
r=subprocess.run(['node','alat/rakit.mjs']); r.returncode and sys.exit(1)
F=json.load(open('film.json',encoding='utf-8')); nama=F['nama']; Z=Path(f'hasil/{nama}-render.zip'); Path('hasil').mkdir(exist_ok=True)
for p,k in(('final.wav','jalankan audio.py lalu alat/mix.py'),('web/subs.json','jalankan alat/subs.py')):
    if not Path(p).exists(): sys.exit(f'{p} belum ada: {k}')
BACA=f"""{F['judul'].upper()}: paket render

Hasilnya satu video, subtitle sudah menempel: hasil/{nama}.mp4

Yang dibutuhkan: Node 18+, ffmpeg, dan Google Chrome. Tidak perlu npm install.
   Mac       brew install node ffmpeg              (butuh Homebrew: https://brew.sh)
   Windows   winget install OpenJS.NodeJS.LTS
             winget install Gyan.FFmpeg            (lalu tutup dan buka lagi Terminal)

1. Ekstrak ZIP ini.
2. Buka Terminal di folder ini.
   Mac       ketik "cd " (pakai spasi), seret folder ini ke jendela Terminal, lalu Enter
   Windows   buka foldernya di Explorer, klik kolom alamat, ketik cmd, lalu Enter
3. Cek dulu versi kecilnya:

   node render.mjs --pratinjau

4. Kalau sudah cocok, render penuh:

   node render.mjs

Pilihan lain:
   node render.mjs --shot 6A,12C   render ulang shot itu saja
   node render.mjs --jendela 2     kurangi Chrome kalau laptop terasa berat (bawaan 3)

Kalau terputus, jalankan lagi perintah yang sama. Frame yang sudah jadi tidak diulang.
Folder "frame" dan "frame-pratinjau" boleh dihapus setelah videonya jadi.
"""
subprocess.run(['ffmpeg','-v','error','-y','-i','final.wav','-c:a','aac','-b:a','256k','audio.m4a'],check=True)
R=f'{nama}-render/'; n=0
with zipfile.ZipFile(Z,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr(R+'BACA-DULU.txt',BACA); z.write('alat/render.mjs',R+'render.mjs'); z.write('film.json',R+'film.json'); z.write('audio.m4a',R+'audio.m4a')
    for p in sorted(Path('web').rglob('*')):
        if p.is_file() and p.suffix in('.js','.html','.json','.ttf','.jpg','.png'): z.write(p,R+str(p.as_posix()))
print(f'{Z}: {Z.stat().st_size/1e6:.1f} MB, {len(zipfile.ZipFile(Z).namelist())} berkas')
if '--uji' in sys.argv:
    t=Path(tempfile.mkdtemp(prefix='uji-paket-')); zipfile.ZipFile(Z).extractall(t); d=t/R; q=subprocess.run(['node','render.mjs','--pratinjau','--rentang','0-39'],cwd=d); m=len(list((d/'frame-pratinjau').glob('*.jpg'))); shutil.rmtree(t,ignore_errors=True)
    print('✓ paket jalan dari folder kosong' if q.returncode==0 and m==40 else f'✗ paket gagal: {m}/40 frame'); sys.exit(q.returncode or m!=40)
