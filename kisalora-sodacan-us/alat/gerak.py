#!/usr/bin/env python3
"""Cek gerak seluruh film dari render kecil: adakah gambar yang beku atau loncat?
  node alat/render.mjs --cek --ukuran kecil --polos --ke cek/kecil && python3 alat/gerak.py cek/kecil
beku     = dua frame berurutan sama persis (tokoh atau kamera berhenti total): beri gerak hidup
lonjakan = perubahan mendadak di tengah shot: wajar untuk kamera disentak, tulisan muncul, atau lampu menyala; selain itu perbaiki
loop     = beda frame terakhir ke frame pertama dibanding tetangganya; harus kira-kira sama besar"""
import json, sys, cv2, numpy as np
d=sys.argv[1] if len(sys.argv)>1 else 'cek/kecil'; F=json.load(open('film.json')); T=F['total']; cut={s['a']:s['id'] for s in F['shot']}; di=lambda f:next(s['id'] for s in F['shot'] if s['a']<=f<=s['b'])
G=[cv2.imread(f'{d}/{i:04d}.jpg') for i in range(T)]; kurang=[i for i,g in enumerate(G) if g is None]
if kurang: sys.exit(f'{len(kurang)} frame belum dirender, mulai {kurang[0]}')
beda=lambda a,b:float(cv2.blur(cv2.absdiff(a,b).max(2),(21,21)).max()); D=np.array([0]+[beda(G[i-1],G[i]) for i in range(1,T)])
bk=[i for i in range(1,T) if D[i]<.4]; lj=[(i,di(i),round(D[i])) for i in range(3,T-3) if not any(abs(i-c)<2 for c in cut) and D[i]>2.4*max(7,np.median(np.r_[D[i-3:i],D[i+1:i+4]]))]
print('beku    :',bk or 'tidak ada'); print('lonjakan:',' '.join(f'{i}({s}:{v})' for i,s,v in lj) or 'tidak ada'); w=beda(G[-1],G[0]); print(f'loop    : {w:.0f}, tetangganya {D[-1]:.0f} dan {D[1]:.0f}'+('' if w<2.4*max(7,D[-1],D[1]) else '  <- tidak menyambung (biarkan kalau filmnya memang tidak looping)'))
