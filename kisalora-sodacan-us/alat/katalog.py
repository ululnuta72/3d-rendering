#!/usr/bin/env python3
"""Gambar katalog pustaka tokoh proyek ini (termasuk pemeran.js): ekspresi, pose, perlengkapan, gambar lepas.
  python3 alat/katalog.py            -> cek/katalog-ekspresi.jpg, -pose, -perlengkapan-1.., -gambar-1..
Pakai setiap habis menambah ekspresi, pose, atau benda baru di pemeran.js."""
import http.server, json, re, subprocess, sys, threading
from pathlib import Path
from PIL import Image
r=subprocess.run(['node','alat/rakit.mjs']); r.returncode and sys.exit(1)
HAL='''<!doctype html><meta charset=utf8><style>@font-face{font-family:Lilita;src:url(LilitaOne_400Regular.ttf)}@font-face{font-family:Fredoka;src:url(Fredoka_600SemiBold.ttf)}*{margin:0}body{background:#fbf6ec}</style><canvas id=c></canvas><script type=module>
import * as T from './toon.js'; await Promise.all(['Lilita','Fredoka'].map((n)=>document.fonts.load('40px '+n)));
const k=new URLSearchParams(location.search).get('k'), K=T.KATALOG, c=document.getElementById('c'), g=c.getContext('2d');
const O={cloth:'#8a5cf0',pant:'#3d4468',skin:'#d99a6c',hat:'none',h1:'rambut',hb:'rambutB',rb:'B',shoe:'#2b2140',expr:'ramah',wig:'#e2473f',pk:['#ffd23a','#3d8fd0','#e2473f']}, BT={...O,hat:'none',h1:undefined}, sel=[];
// tiap sel: [nama, gambar(pena), jendela x, y, lebar, tinggi di kanvas 1000]
const kep=[290,190,420,400], pen=[180,140,640,860], bad=[250,420,500,440], kaki=[270,640,460,360], tgn=[430,390,430,430];
if(k==='ekspresi')for(const n of Object.keys(K.FACE))if(!n.endsWith('_'))sel.push([n,(p)=>T.man(p,{...O,expr:n}),...kep]);
if(k==='pose'){const blk=['blkB','lutut'];for(const n of Object.keys(K.MP))sel.push([n+(blk.includes(n)?' (belakang)':''),(p)=>T.man(p,{...O,L:n,R:n,...(blk.includes(n)?{back:true}:{})}),120,60,760,930]);}
if(k==='perlengkapan'){const M=window.SLOT;for(const [s,L] of Object.entries(M))for(const n of L){const o=s==='bx'?[{...O,bx:n},bad]:s==='bxB'?[{...O,bx:n,back:true,L:[44,88,-72,128,1],R:[44,88,-72,128,1]},bad]:s==='mid'?[{...O,mid:n},kaki]:s==='h1'||s==='f0'?[{...BT,hat:/^(poni|jambulH|lepek|gepeng|klimis|jambulTipu|clownTop)$/.test(n)?'hair':'none',...(n==='rambut'?{rb:'B'}:{}),[s]:n},kep]:s==='h0'?[{...BT,hat:'hair',h0:n},kep]:s==='hb'?[{...BT,hat:'none',back:true,hb:n,L:[44,88,-72,128,1],R:[44,88,-72,128,1]},kep]:s==='rb'?[{...O,rb:n},kep]:[{...O,L:'down',R:[84,60,96,10],hr:n},tgn];sel.push([(s==='hr'?'hr/hl':s)+': '+n,(p)=>T.man(p,o[0]),...o[1]]);}}
if(k==='gambar'){for(const n of window.GBR){const a2=(T[n].toString().match(/^\\(\\w+, ?(\\w+)/)||[])[1]; sel.push([n,(p)=>T[n](p,window.OPS[n]??(a2==='t'?0.35:a2==='seed'?3:{})),0,0,1000,1000]);}}
const KOL=8, W=200, G=26, DP=1.25, gagal=[], kosong=[], jadi=[];
for(const [n,f,x,y,w,h] of sel){ const sk=W/w, q=document.createElement('canvas'); q.width=W*DP; q.height=Math.ceil(h*sk*DP); const z=q.getContext('2d',{willReadFrequently:true}); z.scale(sk*DP,sk*DP); z.translate(-x,-y); try{f(new T.Pen(z));}catch(e){gagal.push(n+': '+e.message);continue;} if(!z.getImageData(0,0,q.width,q.height).data.some((v,i)=>i%4===3&&v>8)){kosong.push(n);continue;} jadi.push([n,q,h*sk]); }
const R=[]; for(let i=0;i<jadi.length;i+=KOL)R.push(jadi.slice(i,i+KOL)); const tinggi=R.map((r)=>Math.max(...r.map((a)=>a[2]))+44); c.width=(KOL*(W+G)+G)*DP; c.height=(tinggi.reduce((a,b)=>a+b,0)+G)*DP; g.scale(DP,DP); g.fillStyle='#fbf6ec'; g.fillRect(0,0,c.width,c.height); let Y=G;
R.forEach((r,j)=>{r.forEach(([n,q,h],i)=>{const X=G+i*(W+G); g.save(); g.beginPath(); g.roundRect(X,Y,W,h,10); g.clip(); g.fillStyle='#cfe0ea'; g.fillRect(X,Y,W,h); g.drawImage(q,X,Y,W,h); g.restore(); g.fillStyle='#241a2e'; g.font='17px Fredoka'; g.textAlign='center'; g.textBaseline='alphabetic'; g.fillText(n,X+W/2,Y+h+22,W);}); Y+=tinggi[j];});
let y_=G-10; document.body.dataset.r=[0,...tinggi.map((h)=>Math.round((y_+=h)*DP))].join(','); document.body.dataset.t=[c.width,c.height].join('x'); document.body.dataset.g=[...gagal,...(kosong.length?['kosong tanpa opsi: '+kosong.join(' ')]:[])].join('; ');</script>'''
# perlengkapan dikenali dari bentuk fungsinya: (p, x, y, s) tangan, (p, x, hc) kepala, (p, x, o) badan
KAT=json.loads(subprocess.run(['node','--input-type=module','-e',"globalThis.window=globalThis;const T=await import('"+Path('web/toon.js').resolve().as_uri()+"');const K=T.KATALOG,a=(f)=>(f.toString().match(/^\\(?([^)=]*)/)||['',''])[1].replace(/\\s/g,'').split(',').slice(1);console.log(JSON.stringify({hook:Object.entries(K.HOOK).map(([n,f])=>[n,a(f)]),rb:Object.keys(K.RB),fn:Object.entries(T).filter(([,f])=>typeof f==='function').map(([n,f])=>[n,f.toString().slice(0,60)])}))"],capture_output=True,text=True).stdout)
KAKI={'baggy','celanaH','celanaPendek','celanaSD','kolor','sandal','sandalJ','sarung'}; MUKA={'berkaca','headset','makeup','mancur','noda','nodaA','nodaK','semenM','alir'}; BLK={'hbA','hbB','hbM','hbO','hbP','klimisB','rambutB','wigBack','acakB'}; H0={'tudung','wigB'}
S={'rb':KAT['rb'],'h1':[],'h0':[],'hb':[],'f0':[],'bx':[],'mid':[],'hr':[]}
for n,a in KAT['hook']:
    s='hr' if a[1:2]==['y'] else 'f0' if n in MUKA else 'hb' if n in BLK or n.startswith('hb') else 'h0' if n in H0 else 'h1' if a[1:2]==['hc'] else 'mid' if n in KAKI else 'bx'
    if n not in('rambut',): S[s].append(n)
BUKAN=set('Pen ball bill2D blobPts bodyFront bodySide btn2D fkHead fkHeadSide headBlob heroHead heroHeadSide kbHead mix mul shade thickAngle withT yarn2D man townsfolk soldier swingKid fxContact fxShadow fxBlob fxCreak kepalaK pundakK tanganK'.split()); G=[n for n,f in KAT['fn'] if n not in BUKAN]
OPS={'balon':{'t':'BANG?!\nSAYA?','z':120},'bunyiM':{'t':'TIN!','u':.8},'bunyiT':{'t':'TUK!','u':.8},'ucap':{'t':'Halo!'},'bub':{'t':'Halo!'},'teks':{'t':'TEKS'},'naluri':{'k':1.4},'jari':{'c':'#d8403a'},'hihuT':{'u':2},'fxLumpur':{'t':.4},'num':{'t':'99'}}
if Path('katalog.json').exists(): OPS.update(json.load(open('katalog.json')))
W=Path('web').resolve()
class Srv(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=str(W),**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/katalog'): b=HAL.replace('<script type=module>','<script>window.SLOT='+json.dumps(S)+';window.GBR='+json.dumps(G)+';window.OPS='+json.dumps(OPS)+'</script><script type=module>',1).encode(); s.send_response(200); s.send_header('Content-Type','text/html'); s.send_header('Content-Length',str(len(b))); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Srv); threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f'http://127.0.0.1:{srv.server_port}/katalog?k='
CR=subprocess.run(['node','alat/render.mjs','--chrome'],capture_output=True,text=True).stdout.strip(); B=[CR,'--headless=new','--no-sandbox','--hide-scrollbars','--disable-gpu','--disable-component-update','--disable-background-networking','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1','--virtual-time-budget=20000']; Path('cek').mkdir(exist_ok=True)
for k in('ekspresi','pose','perlengkapan','gambar'):
    d=subprocess.run(B+['--dump-dom',U+k],capture_output=True,text=True).stdout; t=re.search(r'data-t="(\d+)x(\d+)"',d); g=re.search(r'data-g="([^"]*)"',d)
    if not t: print('gagal',k); continue
    png=f'cek/katalog-{k}.png'; subprocess.run(B+[f'--window-size={t[1]},{t[2]}',f'--screenshot={Path(png).resolve()}',U+k],capture_output=True); im=Image.open(png).convert('RGB'); Path(png).unlink(); Y=[int(v) for v in re.search(r'data-r="([\d,]+)"',d)[1].split(',')]; bag=[]; a0=0
    for i in range(1,len(Y)): # pecah per 2000 px di batas baris supaya tulisannya tetap terbaca
        if i==len(Y)-1 or Y[i+1]-a0>2000: bag.append((a0,min(Y[i],im.height))); a0=Y[i]
    for i,(y0,y1) in enumerate(bag,1): o=f'cek/katalog-{k}'+(f'-{i}' if len(bag)>1 else '')+'.jpg'; im.crop((0,y0,im.width,y1)).save(o,quality=84); print(o,(im.width,y1-y0))
    if g and g[1]: print('  ',g[1])
