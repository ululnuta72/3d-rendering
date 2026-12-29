#!/usr/bin/env python3
"""Thumbnail 1080x1920 dari adegan THUMB + judul. Jalankan dari folder proyek:
  node alat/render.mjs --adegan THUMB --ukuran penuh && python3 alat/thumb.py
Judul diatur di thumb.json:  {"gambar": "cek/THUMB.png", "baris": [["MACET TOTAL", "#ffffff", 190, 556], ["GARA-GARA KAMU", "#ffd92e", 150, 716]], "miring": 2}
baris = [tulisan, warna, ukuran huruf, tinggi y]. Semua yang penting harus di kotak tengah 1080x1080 (y 420-1500): Instagram di laptop memotong atas dan bawahnya.
Hasil: hasil/<nama>-thumbnail.png + cek/thumb-potongan.jpg (tampilan di laptop, grid 4:5 dan 3:4, dan ukuran kecil)."""
import json, sys, cv2, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
J=json.load(open('thumb.json',encoding='utf-8')); nama=json.load(open('proyek.json',encoding='utf-8'))['nama']; W,H=1080,1920; FP='web/LilitaOne_400Regular.ttf'
im=Image.open(J.get('gambar','cek/THUMB.png')).convert('RGB')
if im.size!=(W,H): sys.exit(f'Gambarnya {im.size}, harus 1080x1920. Render dengan --ukuran penuh')
im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(J.get('warna',1.14))).enhance(J.get('kontras',1.05)).convert('RGBA')
def text(im,t,y,col,size,ang,mx=950):
    while ImageFont.truetype(FP,size).getlength(t)>mx: size-=2
    f=ImageFont.truetype(FP,size); a=Image.new('RGBA',(W+300,800),(0,0,0,0)); d=ImageDraw.Draw(a); c=((W+300)//2,400)
    d.text((c[0]+5,c[1]+14),t,font=f,anchor='mm',fill='#14101c',stroke_width=26,stroke_fill='#14101c'); d.text(c,t,font=f,anchor='mm',fill='#14101c',stroke_width=22,stroke_fill='#14101c')
    n=np.array(a); k=cv2.morphologyEx(n[...,3],cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41))); h=(k>200)&(n[...,3]<200); n[h]=(20,16,28,255); a=Image.fromarray(n); ImageDraw.Draw(a).text(c,t,font=f,anchor='mm',fill=col)
    a=a.rotate(ang,Image.BICUBIC); T=Image.new('RGBA',(W,H),(0,0,0,0)); T.paste(a.crop((150,0,150+W,800)),(0,y-400)); return Image.alpha_composite(im,T)
for t,col,size,y in J['baris']:
    if y-size*.62<420 or y+size*.62>1500: print(f'! "{t}" keluar dari kotak aman y 420-1500')
    im=text(im,t,y,col,size,J.get('miring',2))
im=im.convert('RGB'); Path('hasil').mkdir(exist_ok=True); im.save(f'hasil/{nama}-thumbnail.png')
c=Image.new('RGB',(1500,1000),'#fff'); c.paste(im.resize((540,960),Image.LANCZOS),(10,20))
for box,sz,at in(((0,420,1080,1500),(430,430),(570,20)),((0,240,1080,1680),(360,480),(1030,20)),((0,285,1080,1635),(360,450),(570,480)),((0,0,1080,1920),(110,196),(1030,540))): c.paste(im.crop(box).resize(sz,Image.LANCZOS),at)
c.save('cek/thumb-potongan.jpg',quality=88); print(f'hasil/{nama}-thumbnail.png dan cek/thumb-potongan.jpg')
