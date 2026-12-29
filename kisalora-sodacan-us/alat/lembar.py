#!/usr/bin/env python3
"""Susun gambar hasil render jadi satu lembar untuk dilihat sekaligus.
  python3 alat/lembar.py cek/lembar.jpg cek            semua gambar di folder cek
  python3 alat/lembar.py cek/a.jpg cek 0-240 3         frame 0-240, tiap 3 frame
Pilihan: --kolom 6  --lebar 270"""
import re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A=sys.argv[1:]; O={'kolom':6,'lebar':270}
for n in list(O):
    if '--'+n in A: i=A.index('--'+n); O[n]=int(A[i+1]); del A[i:i+2]
if len(A)<2: sys.exit(__doc__)
F=sorted(p for p in Path(A[1]).iterdir() if p.suffix in('.jpg','.png') and p.resolve()!=Path(A[0]).resolve() and not p.stem.startswith('lembar'))
if len(A)>2:
    a,b=map(int,A[2].split('-')); F=[p for p in F if re.fullmatch(r'\d+',p.stem) and a<=int(p.stem)<=b]
if len(A)>3: F=F[::int(A[3])]
if not F: sys.exit('Tidak ada gambar yang cocok')
w,c=O['lebar'],min(O['kolom'],len(F)); im=Image.open(F[0]); h=round(w*im.height/im.width); S=Image.new('RGB',(c*w,-(-len(F)//c)*h))
try: ft=ImageFont.truetype(str(Path(__file__).resolve().parent.parent/'web/Fredoka_600SemiBold.ttf'),max(14,w//14))
except OSError: ft=ImageFont.load_default()
for i,f in enumerate(F):
    q=Image.open(f).convert('RGB').resize((w-3,h-3),Image.LANCZOS); ImageDraw.Draw(q).text((6,3),f.stem,fill='white',stroke_width=2,stroke_fill='black',font=ft); S.paste(q,(i%c*w,i//c*h))
S.save(A[0],quality=88); print(f'{A[0]}: {len(F)} gambar, {S.width}x{S.height}')
