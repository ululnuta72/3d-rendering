#!/usr/bin/env python3
"""Subtitle: subs.txt -> web/subs.json. Jalankan dari folder proyek.
  python3 alat/subs.py           periksa dan pasang
  python3 alat/subs.py --draf    buat subs.txt awal dari suara.json (tandai sendiri kata kuncinya dengan *bintang*)
Satu baris subs.txt:   mulai-selesai | BARIS SATU / BARIS *KATA KUNCI* | y=0.535
Kata di antara bintang jadi kuning. y (opsional) = letak tegak, bawaan 0.75; pindahkan kalau menutupi muka atau lelucon."""
import json, math, re, sys
from itertools import combinations
from pathlib import Path
from PIL import ImageFont
F=ImageFont.truetype('web/LilitaOne_400Regular.ttf',104); lebar=lambda t:F.getlength(t.replace('*',''))
def bagi(kata):
    """pecah satu frasa jadi 1-2 baris seimbang, maks 930 px per baris"""
    t=' '.join(kata)
    if lebar(t)<=640 or len(kata)<2: return t
    k=min(range(1,len(kata)),key=lambda i:max(lebar(' '.join(kata[:i])),lebar(' '.join(kata[i:])))); return ' '.join(kata[:k])+' / '+' '.join(kata[k:])
def potong(q):
    """bagi satu frasa jadi potongan seimbang yang muat dua baris dan tampil cukup lama"""
    n=math.ceil(lebar(' '.join(k['w'].upper() for k in q))/1500); terbaik=None
    for n in range(max(1,n),len(q)+1):
        for t in combinations(range(1,len(q)),n-1):
            c=[q[x:y] for x,y in zip((0,)+t,t+(len(q),))]; w=[lebar(' '.join(k['w'].upper() for k in g)) for g in c]
            nilai=max(w)+sum(900 for g in c if g[-1]['e']-g[0]['s']<.5)+(5000 if max(w)>1560 else 0)
            if terbaik is None or nilai<terbaik[0]: terbaik=(nilai,c)
        if terbaik[0]<5000 or n>4: break
    return terbaik[1]
if '--draf' in sys.argv:
    if Path('subs.txt').exists(): sys.exit('subs.txt sudah ada; hapus atau ganti nama dulu')
    K=json.load(open('suara.json'))['kata']; F_=[[]]
    for k in K:
        q=F_[-1]
        if q and (k['s']-q[-1]['e']>.12 or re.search(r'[,.;:!?]["”]?$',q[-1]['w'])): F_.append([]); q=F_[-1]
        q.append(k)
    G_=[]                                                  # frasa yang terlalu singkat ikut tetangga terdekat
    for q in F_:
        if G_ and (q[-1]['e']-q[0]['s']<.45 or G_[-1][-1]['e']-G_[-1][0]['s']<.45) and q[0]['s']-G_[-1][-1]['e']<.35 and lebar(' '.join(k['w'].upper() for k in G_[-1]+q))<1500: G_[-1]+=q
        else: G_.append(list(q))
    c=[g for q in G_ for g in potong(q)]; o=['# mulai-selesai | BARIS SATU / BARIS *KATA KUNCI* | y=0.75 (opsional)']
    for i,g in enumerate(c):
        akhir=c[i+1][0]['s'] if i+1<len(c) else g[-1]['e']+.3; e=max(g[-1]['e'],min(akhir,g[0]['s']+.5)); o.append(f"{g[0]['s']:.2f}-{e:.2f} | {bagi([re.sub(r'[,.;:\"“”]','',k['w']).upper() for k in g])}")
    Path('subs.txt').write_text('\n'.join(o)+'\n',encoding='utf-8'); print(len(o)-1,'baris draf di subs.txt. Tandai kata kunci, rapikan potongan, lalu jalankan lagi tanpa --draf'); sys.exit()
C=[]; salah=[]
for n,l in enumerate(Path('subs.txt').read_text(encoding='utf-8').splitlines(),1):
    if not l.strip() or l.lstrip().startswith('#'): continue
    p=[x.strip() for x in l.split('|')]; m=re.fullmatch(r'([\d.]+)\s*-\s*([\d.]+)',p[0])
    if not m or len(p)<2: salah.append(f'baris {n}: tidak terbaca: {l}'); continue
    b=[x.strip() for x in p[1].split(' / ')]; c=[float(m[1]),float(m[2]),'\\N'.join(b)]
    if len(p)>2 and p[2].startswith('y='): c.append(float(p[2][2:]))
    if p[1].count('*')%2: salah.append(f'baris {n}: jumlah bintang ganjil')
    if len(b)>2: salah.append(f'baris {n}: lebih dari dua baris')
    if max(map(lebar,b))>1160: salah.append(f'baris {n}: terlalu panjang, hurufnya akan mengecil: {p[1]}')
    if c[1]-c[0]<.45: salah.append(f'baris {n}: tampil hanya {c[1]-c[0]:.2f} dtk, gabungkan dengan tetangganya')
    if C and c[0]<C[-1][1]-1e-9: salah.append(f'baris {n}: mulai sebelum baris sebelumnya selesai')
    C.append(c)
if salah: sys.exit('✗ '+'\n✗ '.join(salah))
json.dump(C,open('web/subs.json','w'),ensure_ascii=False); print(f'✓ {len(C)} baris, sampai detik {C[-1][1]}')
