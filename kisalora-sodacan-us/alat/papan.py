#!/usr/bin/env python3
"""Lembar storyboard dari papan.json + story.js. Jalankan dari folder proyek:
  python3 alat/papan.py                 render panel lalu susun semua lembar
  python3 alat/papan.py --shot 2A,5C    render ulang panel itu saja
  python3 alat/papan.py --susun         susun ulang tanpa render (kalau hanya teksnya yang berubah)
papan.json:
{"pemeran": [["KAMU", "Kamu", "Kaos garis, kolor, sandal jepit"]],        nama adegan di story.js (lain), nama tokoh, keterangan
 "panel":   [["1A", "\\"Gara-gara kamu,\\"", "GARA-GARA / *KAMU*", "Apa yang terlihat.", "Kamera.", "Bunyi.", 0.6]]}
            id shot, narasi, subtitle, deskripsi, kamera, bunyi, (opsional) letak gambar di dalam shot 0..1, bawaan 0.55
Hasil: hasil/storyboard/<nama>-pemeran.jpg, <nama>-storyboard-1.jpg dst, dan <nama>-storyboard.pdf"""
import html, json, re, subprocess, sys
from pathlib import Path
from PIL import Image
A=sys.argv[1:]; r=subprocess.run(['node','alat/rakit.mjs']); r.returncode and sys.exit(1)
F=json.load(open('film.json',encoding='utf-8')); J=json.load(open('papan.json',encoding='utf-8')); S={s['id']:s for s in F['shot']}; P=J['panel']; C=J.get('pemeran',[]); D=Path('cek/papan').resolve(); D.mkdir(parents=True,exist_ok=True); O=Path('hasil/storyboard'); O.mkdir(parents=True,exist_ok=True)
for p in P:
    if p[0] not in S: sys.exit(f'papan.json: shot {p[0]} tidak ada di story.js')
kurang=[i for i in S if i not in {p[0] for p in P} and not J.get('lewati',[]).count(i)]
if kurang: print('! shot tanpa panel:',' '.join(kurang))
fr={p[0]:round(S[p[0]]['a']+(S[p[0]]['b']-S[p[0]]['a'])*(p[6] if len(p)>6 else .55)) for p in P}
if '--susun' not in A:
    pilih=A[A.index('--shot')+1].upper().split(',') if '--shot' in A else None; L=[str(f) for i,f in fr.items() if not pilih or i in pilih]; N=[c[0] for c in C if not pilih or c[0] in pilih]
    q=['node','alat/render.mjs','--polos','--ke',str(D)]+(['--cek',','.join(L)] if L else [])+(['--adegan',','.join(N)] if N else []); r=subprocess.run(q); r.returncode and sys.exit(1)
e=lambda t:html.escape(t,quote=False); jam=lambda f:f'{int(f/30//60)}:{f/30%60:04.1f}'; kun=lambda t:re.sub(r'\*([^*]+)\*',r'<b>\1</b>',e(t)).replace(' / ','\n'); web=Path('web').resolve().as_uri()
css=f'''@font-face{{font-family:Lilita;src:url({web}/LilitaOne_400Regular.ttf)}}@font-face{{font-family:Fredoka;src:url({web}/Fredoka_600SemiBold.ttf)}}
*{{box-sizing:border-box;margin:0}}body{{font-family:'DejaVu Sans',Verdana,sans-serif;color:#241a2e;width:1620px;background:#fbf6ec}}.s{{width:1620px;padding:44px;background:#fbf6ec}}h1{{font:46px Lilita}}.top{{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:26px;font:25px Fredoka}}
.gr{{display:grid;grid-template-columns:repeat(3,1fr);gap:38px 30px}}.gr.g4{{grid-template-columns:repeat(4,1fr);gap:28px 24px}}.i{{position:relative}}.i img{{width:100%;display:block;border-radius:10px}}.g4 .i img{{aspect-ratio:2/3;object-fit:cover;object-position:50% 40%}}
.sub{{position:absolute;left:0;right:0;top:75%;transform:translateY(-50%);text-align:center;white-space:pre-line;font:47px/1.04 Lilita;color:#fff;-webkit-text-stroke:11px #14101c;paint-order:stroke fill;filter:drop-shadow(0 4px 0 #14101c)}}.sub b{{font-weight:400;color:#ffd92e}}
.h{{display:flex;justify-content:space-between;font:31px Lilita;margin-bottom:8px}}.h span+span{{font:23px Fredoka;align-self:end}}.v{{font:26px/1.25 Fredoka;margin:12px 0 8px}}.d{{font-size:20px;line-height:1.42}}.d b{{color:#5a2fa8}}'''
L=[]
if C: L.append(('pemeran',f'<div class=s><div class=top><h1>Pemeran</h1><span>{e(F["judul"])}</span></div><div class="gr g4">'+''.join(f'<div><div class=i><img src="{(D/(c[0]+".png")).as_uri()}"></div><div class=v>{e(c[1])}</div><div class=d>{e(c[2])}</div></div>' for c in C)+'</div></div>'))
n=-(-len(P)//6)
for k in range(n):
    Q=P[k*6:k*6+6]; b=''
    for p in Q:
        s=S[p[0]]; b+=f'<div><div class=h><span>{p[0]}</span><span>{jam(s["a"])}–{jam(s["b"]+1)}</span></div><div class=i><img src="{(D/f"{fr[p[0]]:04d}.jpg").as_uri()}"><div class=sub>{kun(p[2])}</div></div><div class=v>{e(p[1])}</div><div class=d>{e(p[3])}<br><b>Kamera:</b> {e(p[4])}<br><b>Bunyi:</b> {e(p[5])}</div></div>'
    L.append((f'storyboard-{k+1}',f'<div class=s><div class=top><h1>Storyboard {k+1}/{n}</h1><span>{e(F["judul"])}, {jam(S[Q[0][0]]["a"])}–{jam(S[Q[-1][0]]["b"]+1)}</span></div><div class=gr>{b}</div></div>'))
CR=subprocess.run(['node','alat/render.mjs','--chrome'],capture_output=True,text=True).stdout.strip(); B=[CR,'--headless=new','--no-sandbox','--allow-file-access-from-files','--hide-scrollbars','--virtual-time-budget=15000','--disable-gpu','--disable-component-update','--disable-background-networking','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1']; im=[]
for nm,isi in L:
    h=D/f'{nm}.html'; h.write_text(f'<!doctype html><meta charset=utf8><style>{css}</style><body>{isi}<script>addEventListener("load",()=>document.fonts.ready.then(()=>document.body.dataset.t=document.body.scrollHeight))</script>',encoding='utf-8')
    t=re.search(r'data-t="(\d+)"',subprocess.run(B+['--window-size=1620,3000','--dump-dom',h.as_uri()],capture_output=True,text=True).stdout); png=D/f'{nm}.png'
    subprocess.run(B+[f'--window-size=1620,{t[1] if t else 3000}',f'--screenshot={png}',h.as_uri()],capture_output=True); o=O/f'{F["nama"]}-{nm}.jpg'; g=Image.open(png).convert('RGB'); g.save(o,quality=90); im.append(g); print(o,g.size)
im[0].save(O/f'{F["nama"]}-storyboard.pdf',save_all=True,append_images=im[1:],resolution=150); print(O/f'{F["nama"]}-storyboard.pdf')
