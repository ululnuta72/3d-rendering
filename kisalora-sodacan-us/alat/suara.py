#!/usr/bin/env python3
"""Waktu tiap kata dari VO + naskah, tanpa pengenal suara. Jalankan dari folder proyek:
  python3 alat/suara.py voice.mp3 naskah.txt        -> suara.json + tabel frasa
Caranya: cari jeda dan lembah energi di suara, lalu pasangkan kata-kata naskah ke situ (lama kata sebanding jumlah suku kata).
Naskah harus sama kata demi kata dengan VO. Tanda (dalam kurung) = jeda panjang tanpa suara. Angka tulis dengan huruf.
Diuji pada enam film: selisih khas 0,05-0,1 dtk, sesekali sampai 0,6 dtk di kata yang ditarik panjang.
Karena itu cocokkan frasa penting dengan alat/dengar.py (pengenal suara) atau minta pemilik VO mengecek tabelnya."""
import json, re, subprocess, sys, numpy as np
from pathlib import Path
if len(sys.argv)<3: sys.exit(__doc__)
SR=16000; a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32); DUR=len(a)/SR
teks=Path(sys.argv[2]).read_text(encoding='utf-8'); teks='\n'.join(l for l in teks.splitlines() if not l.startswith('#'))
# ---------- energi per 10 ms, jeda, lembah ----------
h=160; n=len(a)//h; p=np.pad(a,(240,400)); E=np.array([np.sqrt((p[i*h:i*h+640]**2).mean()) for i in range(n)]); D=20*np.log10(np.convolve(E,np.ones(3)/3,'same')+1e-5)
atas=np.percentile(D,92); amb=max(atas-34,np.percentile(D,4)+5); amb=min(amb,atas-20); diam=D<amb; J=[]; i=0
while i<n:
    if diam[i]:
        j=i
        while j<n and diam[j]: j+=1
        if (j-i>=9) or i==0 or j==n: J.append((i/100,j/100))
        i=j
    else: i+=1
if not J or J[0][0]>0: J.insert(0,(0.,0.))
if J[-1][1]<n/100-.01: J.append((n/100,n/100))
T=[] # simpul: (akhir kata sebelumnya, awal kata berikutnya, dalam)
for x,y in J: T.append((x,y,99.))
dl=lambda t:any(x-.03<=t<=y+.03 for x,y in J)
for i in range(5,n-5):
    if D[i]==D[i-4:i+5].min() and not dl(i/100): T.append((i/100,i/100,min(D[max(0,i-16):i].max(),D[i+1:i+17].max())-D[i]))
T.sort(); A=np.array([t[0] for t in T]); B=np.array([t[1] for t in T]); G=np.array([t[2] for t in T]); K=len(T)
sen=np.array([(y-x) if g==99 else 0 for x,y,g in T]); kum=np.r_[0,np.cumsum(sen)]
# ---------- kata ----------
def suku(w):
    w=re.sub(r'[^a-z0-9]','',w.lower())
    if w.isdigit(): return 2*len(w)
    if w and not re.search('[aeiou]',w): return max(1,len(w)) # singkatan dieja
    return max(1,len(re.findall('[aeiouy]' if w[:1]!='y' else '[aeiou]',re.sub('(ai|au|oi|ei)$','a',w))))
W=[]
for k in re.findall(r'\([^)]*\)|\S+',teks):
    if k.startswith('('): 
        if W: W[-1]['jeda']=2
        continue
    if not re.search(r'\w',k): continue
    W.append({'w':k,'n':sum(suku(x) for x in k.split('-')),'h':len(re.sub(r'\W','',k)),'jeda':0})
for k in W:
    if not k['jeda']: k['jeda']=1 if re.search(r'[.!?…]["”’]?$',k['w']) else .5 if re.search(r'[,;:]["”’]?$',k['w']) else 0
bicara=sum(b-a_ for a_,b in zip(B,np.r_[A[1:],A[-1]]) if b>a_)
ada=(sen>0).astype(int); hit=np.r_[0,np.cumsum(ada)]
def susun(r):
    """DP: kata ke-k berakhir di simpul j. Bobotnya disetel dari enam film yang waktunya sudah dicek dengan telinga"""
    INF=1e9; C=np.full((len(W)+1,K),INF); P=np.zeros((len(W)+1,K),int); C[0,0]=0
    for k,w in enumerate(W,1):
        e=w['n']*r+.03+.012*max(0,w['h']-2.3*w['n'])
        for j in ([K-1] if k==len(W) else range(1,K)):
            i=np.arange(max(0,np.searchsorted(B,A[j]-3.6*e-.8)),j)
            if not len(i): continue
            d=A[j]-B[i]; ja=kum[j]-kum[i+1]; nj=hit[j]-hit[i+1]; d2=d-ja; z=np.abs(d2-e)/(.324*e+.056)
            c=np.where(z<1,z**2,1+.83*(z-1))+7.9*nj+3.98*ja; c=np.where(d2<.05,INF,c)+C[k-1,i]; g=sen[j]
            if g>0: b=0 if w['jeda']>=.5 else .48+2.59*min(1,g/.3) # jeda di tengah frasa jarang
            else: b=1.51*max(0,1-G[j]/14)+{1:3.88,2:9,.5:.83}.get(w['jeda'],0) # akhir kalimat tanpa jeda juga jarang
            if w['jeda']==2 and 0<g<.5: b+=4
            if w['jeda']==1 and 0<g<.15: b+=.6
            q=int(c.argmin()); C[k,j]=c[q]+b; P[k,j]=i[q]
    j=K-1; o=[]
    if C[-1,j]>=INF: return None,INF
    for k in range(len(W),0,-1): i=P[k,j]; o.append((B[i],A[j])); j=i
    return o[::-1],C[-1,K-1]
tot=sum(w['n'] for w in W); r=bicara/tot*.88; best=(None,1e18)
for r_ in (r*.94,r*1.04):
    o,c=susun(r_)
    if c<best[1]: best=(o,c)
if best[0] is None: sys.exit('Tidak cocok: jumlah kata naskah terlalu jauh dari lamanya VO. Pastikan naskahnya sama persis dengan yang dibacakan.')
for w,(s,e) in zip(W,best[0]): w['s']=round(float(s),2); w['e']=round(float(e),2)
F=[]; q=[]
for w in W:
    q.append(w)
    if w['jeda']: F.append({'t':' '.join(x['w'] for x in q),'s':q[0]['s'],'e':q[-1]['e']}); q=[]
if q: F.append({'t':' '.join(x['w'] for x in q),'s':q[0]['s'],'e':q[-1]['e']})
json.dump({'dur':round(DUR,3),'frame':int(np.ceil(DUR*30)),'jeda':[[round(float(x),2),round(float(y),2)] for x,y in J if y-x>=.09],'frasa':F,'kata':[{k:w[k] for k in('w','s','e')} for w in W]},open('suara.json','w'),ensure_ascii=False)
if '--diam' not in sys.argv:
    print(f'VO {DUR:.2f} dtk = {int(np.ceil(DUR*30))} frame, {len(W)} kata, {len(W)/DUR:.2f} kata/dtk, kecocokan {best[1]/len(W):.2f} (di bawah 0,8 wajar)')
    for f in F: print(f"{f['s']:6.2f}-{f['e']:6.2f}  f{round(f['s']*30):4d}-{round(f['e']*30):4d}  {f['t']}")
