#!/usr/bin/env python3
"""Campur VO utuh + musik + efek -> final.wav. Jalankan dari folder proyek setelah audio.py:  python3 alat/mix.py
Aturan: VO tidak disentuh. Musik -6 dB dan efek -6 dB terhadap VO (diukur hanya saat bersuara). Tanpa ducking atau kompresor;
hanya satu gain untuk seluruh campuran + pembatas puncak, keluar sekitar -14 LUFS."""
import json, subprocess, sys, wave, numpy as np
from pathlib import Path
SR=48000; F=json.load(open('film.json')); B=json.load(open('bagian.json')); N=int(F['total']/30*SR)
VO=next((p for p in('voice.mp3','voice.wav','voice.m4a') if Path(p).exists()),None) or sys.exit('voice.mp3 tidak ada di folder proyek')
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
pad=lambda x:np.pad(x[:N],(0,max(0,N-len(x))))
v0,m,s=[load(p) for p in(VO,'music.wav','sfx.wav')]
if len(v0)>N+SR//30: print(f'! VO {len(v0)/SR:.2f} dtk lebih panjang dari film {N/SR:.2f} dtk, ujungnya akan terpotong. Perbesar TOTAL di story.js')
v,m,s=pad(v0),pad(m),pad(s)
def grms(x,rel=-30):
    n=960; r=np.sqrt((x[:len(x)//n*n].reshape(-1,n)**2).mean(1)); return np.sqrt((r[r>r.max()*10**(rel/20)]**2).mean())
db=lambda a:20*np.log10(a)
cuts=B['batas']; W={float(k):w for k,w in B['bobot'].items()}
for a,b in zip(cuts,cuts[1:]): # samakan keras tiap bagian musik, lalu beri bobot
    i,j=int(a*SR),min(N,int(b*SR))
    if j>i and np.abs(m[i:j]).max()>1e-3: m[i:j]*=.1/grms(m[i:j])*W.get(a,1)
V=grms(v); m*=V*.5/grms(m)
pk=.6*np.abs(v).max(); m=np.where(np.abs(m)>pk*.7,np.sign(m)*(pk*.7+(pk*.3)*np.tanh((np.abs(m)-pk*.7)/(pk*.3))),m); m*=V*.5/grms(m)
s*=V*.5/grms(s); lim=.75*np.abs(v).max(); s=np.sign(s)*np.where(np.abs(s)>lim*.6,lim*.6+lim*.4*np.tanh((np.abs(s)-lim*.6)/(lim*.4)),np.abs(s))
print('musik vs VO %.1f dB | efek vs VO %.1f dB'%(db(grms(m)/V),db(grms(s)/V)))
x=v+m+s
w=wave.open('mix_raw.wav','wb'); w.setnchannels(1); w.setsampwidth(3); w.setframerate(SR); y=(np.clip(x*.5,-1,1)*8388607).astype('<i4'); w.writeframes(y.view(np.uint8).reshape(-1,4)[:,:3].tobytes()); w.close()
o=subprocess.run(['ffmpeg','-i','mix_raw.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; I=float(o.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0]); g=-14-I
subprocess.run(['ffmpeg','-v','error','-y','-i','mix_raw.wav','-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=false,aresample=48000','-ac','2','final.wav'],check=True)
o=subprocess.run(['ffmpeg','-i','final.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; q=o[o.index('Integrated'):]
print('final.wav: %s LUFS, puncak %s dBFS'%(q.split('I:')[1].split('LUFS')[0].strip(),q.split('Peak:')[1].split('dBFS')[0].strip()))
