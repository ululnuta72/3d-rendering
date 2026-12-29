#!/usr/bin/env python3
"""Dengarkan VO dengan pengenal suara (Whisper small, jalan di komputer sendiri). Untuk mencocokkan waktu dari suara.py.
  python3 alat/dengar.py voice.mp3                    tiap potongan bicara + waktunya
  python3 alat/dengar.py voice.mp3 12.4-13.1 20-21.5  potongan tertentu, untuk mencari batas kata
Pertama kali: memasang sherpa-onnx dan mengunduh model 640 MB dari GitHub ke ~/.cache/animasi-2-5d. Bahasa bawaan id (ubah: --bahasa en).
Kalau unduhan ditolak jaringan, lewati alat ini; suara.py sudah cukup, lalu minta pemilik VO mengecek tabelnya."""
import re, subprocess, sys, tarfile, urllib.request, numpy as np
from pathlib import Path
A=sys.argv[1:]; BHS='id'
if '--bahasa' in A: i=A.index('--bahasa'); BHS=A[i+1]; del A[i:i+2]
if not A: sys.exit(__doc__)
try: import sherpa_onnx
except ImportError:
    subprocess.run([sys.executable,'-m','pip','install','-q','--break-system-packages','sherpa-onnx'],check=True); import sherpa_onnx
D=Path.home()/'.cache/animasi-2-5d'; M=D/'sherpa-onnx-whisper-small'
if not (M/'small-decoder.int8.onnx').exists():
    D.mkdir(parents=True,exist_ok=True); t=D/'m.tar.bz2'; print('Mengunduh model 640 MB…',flush=True)
    try: urllib.request.urlretrieve('https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2',t)
    except Exception as e: sys.exit(f'Model tidak bisa diunduh ({e}). Pakai hasil suara.py saja.')
    with tarfile.open(t) as z:
        for m in z:
            if m.name.endswith(('int8.onnx','tokens.txt')): z.extract(m,D,**({'filter':'data'} if hasattr(tarfile,'data_filter') else {}))
    t.unlink()
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=str(M/'small-encoder.int8.onnx'),decoder=str(M/'small-decoder.int8.onnx'),tokens=str(M/'small-tokens.txt'),language=BHS,num_threads=2)
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',A[0],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
def T(s,e):
    x=np.r_[np.zeros(4000,np.float32),a[int(s*16000):int(e*16000)],np.zeros(10000,np.float32)]; q=r.create_stream(); q.accept_waveform(16000,x); r.decode_stream(q); return q.result.text.strip()
if len(A)>1: L=[tuple(map(float,x.split('-'))) for x in A[1:]]
else:
    o=subprocess.run(['ffmpeg','-i',A[0],'-af','silencedetect=n=-32dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
    S=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; E=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]; DUR=len(a)/16000; L=[]; p=0.
    for s,e in zip(S+[DUR],E+[DUR]):
        if s-p>.15: L.append((max(0,p-.05),min(DUR,s+.08)))
        p=e
for s,e in L: print(f'{s:6.2f}-{e:6.2f}  {T(s,e)}',flush=True)
