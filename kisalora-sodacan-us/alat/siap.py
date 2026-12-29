#!/usr/bin/env python3
"""Cek alat sebelum mulai dan pasang yang bisa dipasang sendiri:  python3 scripts/siap.py
Baris terakhir menyebut tempat kerja: awan (hasil akhir = ZIP render) atau komputer pengguna (render langsung)."""
import importlib, importlib.util, os, platform, shutil, subprocess, sys
from pathlib import Path
S=Path(__file__).resolve().parent; OS=platform.system()
def jalan(*a,t=60):
    try: p=subprocess.run(a,capture_output=True,text=True,timeout=t); return p.returncode,(p.stdout or '').strip()
    except (OSError,subprocess.TimeoutExpired): return 1,''
PASANG={'node':{'Darwin':'brew install node','Windows':'winget install OpenJS.NodeJS.LTS','Linux':'pasang Node.js 18 ke atas dari nodejs.org'},
        'ffmpeg':{'Darwin':'brew install ffmpeg','Windows':'winget install Gyan.FFmpeg','Linux':'sudo apt install ffmpeg'},
        'chrome':{'Darwin':'pasang Google Chrome dari google.com/chrome','Windows':'pasang Google Chrome dari google.com/chrome','Linux':'npx playwright install chromium'}}
kurang=[]
# Python
MODUL={'numpy':'numpy','cv2':'opencv-python-headless','PIL':'pillow'}; belum=lambda:[p for m,p in MODUL.items() if importlib.util.find_spec(m) is None]
if belum():
    pip=[sys.executable,'-m','pip','install','-q',*belum()]
    if jalan(*pip,t=600)[0]: jalan(*pip,'--break-system-packages',t=600)
    importlib.invalidate_caches()
if belum(): kurang.append('modul Python: pip install '+' '.join(belum()))
# Node
r,v=jalan('node','--version'); node=r==0 and int(v.lstrip('v').split('.')[0] or 0)>=18
if not node: kurang.append(f"Node.js 18+{' (sekarang '+v+')' if v else ''}: {PASANG['node'].get(OS,PASANG['node']['Linux'])}")
if not shutil.which('ffmpeg'): kurang.append('ffmpeg: '+PASANG['ffmpeg'].get(OS,PASANG['ffmpeg']['Linux']))
# Chrome: pencariannya sama dengan yang dipakai render.mjs
if node:
    cari=lambda: jalan('node',str(S/'render.mjs'),'--chrome')
    r,c=cari()
    if r and OS=='Linux': jalan('npx','--yes','playwright','install','chromium',t=600); r,c=cari()
    if r: kurang.append('Google Chrome: '+PASANG['chrome'].get(OS,PASANG['chrome']['Linux']))
komputer=OS in('Darwin','Windows') or any(Path('/dev/dri').glob('renderD*')) or shutil.which('nvidia-smi') is not None
for k in kurang: print('✗ '+k)
if not kurang: print('✓ semua alat siap')
print('Tempat kerja: '+('komputer pengguna, render langsung di sini' if komputer else 'awan tanpa GPU, hasil akhir dikirim sebagai ZIP render')); sys.exit(1 if kurang else 0)
