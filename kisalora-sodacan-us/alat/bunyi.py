"""bunyi.py: semua musik dan efek suara dibuat dari rumus, tanpa sampel. Dipakai audio.py setiap film:

    import sys; sys.path.insert(0,'alat'); import bunyi; bunyi.mulai(57.4); from bunyi import *
    bas(1.9,4.15,[33,40,33,40],.2); P(klik(),12.42,1.0); whip(126/30)
    simpan([0,1.9,4.18,57.4],{0:.9,4.18:.75})

M = lapisan musik, S = lapisan efek, keduanya sepanjang film. Waktu dalam detik."""
import json, wave, numpy as np
SR=48000; DUR=1.; N=SR; rng=np.random.default_rng(11); M=np.zeros(N); S=np.zeros(N)
def mulai(dur,benih=11):
    """Panggil sekali sebelum "from bunyi import *". dur = panjang film dalam detik"""
    global DUR,N,M,S,rng
    DUR=dur; N=int(dur*SR); M=np.zeros(N); S=np.zeros(N); rng=np.random.default_rng(benih)

# ================= ALAT DASAR =================
# T: sumbu waktu d detik
T=lambda d:np.arange(int(d*SR))/SR
# filt: saring: lo = buang bawah, hi = buang atas (Hz)
def filt(x,lo=None,hi=None):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR)
    if hi: X*=1/(1+(f/hi)**4)
    if lo: X*=1-1/(1+(f/lo)**4)
    return np.fft.irfft(X,len(x))
# noise: desis putih d detik
noise=lambda d:rng.standard_normal(int(d*SR))
# place: taruh suara s di lapisan b (M musik, S efek) pada detik t, keras g
def place(b,s,t,g=1.):
    i=int(t*SR); j=min(N,i+len(s))
    if 0<=i<N: b[i:j]+=s[:j-i]*g
# mid: nomor nada MIDI ke Hz (60 = C4, 69 = A4)
mid=lambda m:440*2**((m-69)/12)
# P: taruh efek: P(suara, detik, keras)
P=lambda s,t,g:place(S,s,t,g)
# place_: taruh ke larik sembarang
def place_(b,s,t,g): i=int(t*SR); j=min(len(b),i+len(s)); b[i:j]+=s[:j-i]*g
# cut: musik berhenti mendadak dari a sampai b (sebelum kalimat kejutan)
def cut(a,b,f=.05): i=int(a*SR); n=int(f*SR); M[i-n:i]*=np.linspace(1,0,n); M[i:int(b*SR)]=0

# ================= ALAT MUSIK =================
# pizz: petik pendek, melodi jenaka
def pizz(m,d=.45): t=T(d); f=mid(m); return sum(.55**k*np.sin(2*np.pi*f*(k+1)*t) for k in range(6))*np.exp(-t*11)*np.minimum(1,t/.002)
# bassn: bas petik
def bassn(m,d=.3): t=T(d); f=mid(m); s=sum(np.sin(2*np.pi*f*(2*k+1)*t)/(2*k+1)**1.1 for k in range(6)); return filt(s*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.06),hi=1400)
# tuba: tuba, langkah lucu
def tuba(m,d=.32): t=T(d); f=mid(m)*(1+.02*np.exp(-t*30)); s=sum(np.sin(2*np.pi*f*(k+1)*t)/(k+1)**1.5 for k in range(7)); return filt(s*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.06)*np.exp(-t*2.5),hi=900)
# cel: celesta, denting manis
def cel(m,d=1.): t=T(d); f=mid(m); return (np.sin(2*np.pi*f*t)+.35*np.sin(8*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*4.5)
# piano: piano
def piano(m,d=2.2,v=1.):
    t=T(d); f=mid(m); x=sum(np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t+.3*k)*(1/k**(1.5-.35*v))*np.exp(-t*(1.1+.55*k)*(1+(m-60)/60)) for k in range(1,9))
    return (x*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.12)+.05*filt(noise(d),hi=1800)*np.exp(-t*60))*v
# pad: akor panjang lembut: pad([nada], detik, hi)
def pad(ms,d,hi=900): t=T(d); s=sum(np.sin(2*np.pi*mid(m)*t*(1+e)+k)+.4*np.sin(4*np.pi*mid(m)*t*(1-e)) for k,m in enumerate(ms) for e in(.0015,-.0015)); return filt(s*np.minimum(1,t/min(.8,d/3))*np.minimum(1,(d-t)/min(.8,d/3)),hi=hi)/len(ms)
# brass: tiup logam: brass([nada], detik)
def brass(ms,d): t=T(d); s=sum(np.sin((k+1)*2*np.pi*mid(m)*t+.02*np.sin(2*np.pi*5.5*t))/(k+1)**1.2 for m in ms for k in range(8)); return filt(s*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.08),hi=2400)/len(ms)
# siul: siulan
def siul(m,d=.4,v=1.): # siulan
    t=T(d); f=mid(m)*(1+.012*np.sin(2*np.pi*5.6*t)*np.minimum(1,t/.15)-.05*np.exp(-t*45)); return (np.sin(2*np.pi*np.cumsum(f)/SR)+.05*filt(noise(d),lo=1200,hi=4200))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.07)*v
# kick: bedug kaki drum
def kick(): t=T(.3); return np.sin(2*np.pi*np.cumsum(48+110*np.exp(-t*32))/SR)*np.exp(-t*11)
# snare: snare
def snare(): t=T(.17); return filt(noise(.17),lo=900)*np.exp(-t*26)*.6+np.sin(2*np.pi*195*t)*np.exp(-t*24)*.5
# hat: simbal kecil
def hat(d=.05): t=T(d); return filt(noise(d),lo=6500)*np.exp(-t*70)

# ================= POLA MUSIK (langsung ditaruh ke M) =================
C=[[48,55,60,64,67,72],[45,52,57,60,64,69],[41,48,53,57,60,65],[43,50,55,59,62,67]]
MEL=[72,76,79,76,74,77,81,77,76,79,84,79,83,79,74,71]
# riff jadi: A_ jenaka, B_ curiga, G_ lincah (0 = diam)
A_=[69,0,72,69,0,74,72,0,69,0,67,69,0,64,67,0]; B_=[57,0,60,0,63,62,60,0,57,0,55,57,0,52,55,0]; G_=[57,57,60,57,63,62,60,0,57,57,60,57,55,52,55,0]
# riff: rentetan nada berulang: riff(a, z, jarak, [nada, 0 = diam], keras, geser, alat)
def riff(a,z,b,seq,v=.17,tr=0,ins=pizz,d=.35):
    i=0; t=a
    while t<z-.04:
        m=seq[i%len(seq)]
        if m: place(M,ins(m+tr,d),t,v)
        t+=b; i+=1
# bas: bas berjalan: bas(a, z, [nada], jarak)
def bas(a,z,ms,b,g=.17):
    t=a;k=0
    while t<z-.05: place(M,bassn(ms[k%len(ms)],min(b*.8,.4)),t,g); t+=b; k+=1
# drum: ketukan drum: drum(a, z, jarak)
def drum(a,z,b,g=.10):
    t=a;k=0
    while t<z-.05:
        if k%4==0: place(M,kick(),t,g*1.5)
        if k%4==2: place(M,snare(),t,g*.7)
        place(M,hat(),t,g*.5); t+=b/2; k+=1
# mars: um-pah tuba + snare: mars(a, z, jarak)
def mars(a,z,b,L=(33,40,36,40),g=.24,tr=0): # oom-pah
    k=0; t=a
    while t<z-.05:
        if k%2==0: place(M,tuba(L[(k//2)%len(L)]+tr,b*.9),t,g)
        else: place(M,brass((57+tr,60+tr,64+tr),b*.45),t,g*.42); place(M,snare(),t,g*.3)
        place(M,hat(),t+b/2,g*.18); t+=b; k+=1
# march: mars kampung lengkap dengan melodi: march(a, z, bpm)
def march(a,z,bpm,tr=0,full=1.,mel=True):  # mars kampungan: tuba um-pah, snare, brass
    b=60/bpm; t=a; k=0; ch=[(48,[64,67,72]),(53,[65,69,72]),(48,[64,67,72]),(55,[62,67,71])]
    while t<z-.05:
        r,c=ch[(k//4)%4]; place(M,tuba(r+tr-(12 if k%2==0 else 5)),t,.46)
        for m in c: place(M,pizz(m+tr,.22),t+b/2,.11)
        if k%2==0: place(M,kick(),t,.42*full)
        else: place(M,snare(),t,.24*full)
        for q in(.5,.75): place(M,snare(),t+q*b,.07*full)
        place(M,hat(),t+b/2,.10*full)
        if mel: place(M,pizz(MEL[k%16]+tr,.3),t,.22); (k%4==3) and place(M,pizz(MEL[(k+1)%16]+tr-2,.2),t+b/2,.14)
        if full>.9 and k%8==7: place(M,brass([m+tr for m in c],.2),t,.24)
        t+=b; k+=1
# bossa: bossa santai untuk suasana kantor/lift
def bossa(a,z,g0=1):
    b6=60/132; t=a; k=0; P=[[60,64,67,71],[62,65,69,72],[59,62,65,69],[60,64,67,71]]
    while t<z:
        c=P[(k//4)%4]; 
        if k%2==0: place(M,bassn(c[0]-24+(7 if k%4==2 else 0),b6*.8),t,.36*g0)
        if k%4 in(1,3): [place(M,pizz(m,.3),t+(b6/2 if k%4==1 else 0),.10*g0) for m in c]
        place(M,hat(.04),t,.10*g0); place(M,hat(.03),t+b6/2,.06*g0)
        place(M,cel([79,76,79,83,81,77,74,72,71,74,77,81,79,76,72,67][k%16],.7),t+(b6/2 if k%3==2 else 0),.13*g0)
        t+=b6; k+=1
# edu: piano tenang ala video edukasi: edu(a, z, bpm)
def edu(a,z,bpm=84,tr=0,g=1.,mel=True,k0=0):  # piano tenang ala video edukasi
    b=60/bpm/2; t=a; k=k0
    while t<z-.03:
        c=C[(k//8)%4]; n=[0,2,3,4,5,4,3,2][k%8]; place(M,piano(c[n]+tr,1.8,.75 if k%8 else 1.),t,.20*g)
        if k%8==0: place(M,piano(c[0]-12+tr,3.,.8),t,.22*g)
        if mel and k%4==0: place(M,piano([79,76,77,81,76,72,74,79][(k//4)%8]+tr,2.4,.9),t,.20*g)
        t+=b; k+=1
# warm: edu + akor hangat
def warm(a,z,k0=0,g=1.,pd=1):
    edu(a,z,76,0,g,True,k0)
    if pd: [place(M,pad([m+12 for m in c[:4]],60/76*4+.3,700),a+i*60/76*4,.17*g) for i,c in enumerate(((36,43,48,52),(33,40,45,48),(29,36,41,45),(31,38,43,47))) if a+i*60/76*4<z-1]
# melody: melodi piano: melody([nada], mulai, jarak)
def melody(seq,t0,b,v=.2,tr=0,d=1.6): [place(M,piano(m+tr,d,.9),t0+i*b,v) for i,m in enumerate(seq) if m]
# stab: pukulan akor tiup: stab([(detik, (nada), lama)])
def stab(L,v=.2): [place(M,brass(ms,d),t,v) for t,ms,d in L]
# sting: JRENG tanda kejutan: sting(t, (nada), keras)
def sting(t,ms=(48,55,60,63),v=.2): place(M,brass(ms,.28),t,v); place(M,kick(),t,.2); place(M,snare(),t,.08)

# ================= KAMERA DAN GERAK =================
# whoosh: udara lewat
def whoosh(d,lo=300,hi=2500): n=noise(d); t=T(d); return filt(n,lo=lo,hi=hi)*np.sin(np.pi*t/d)**2
# whip: kamera disentak: whip(t, keras), puncaknya pas di t
def whip(t,g=.42): P(whoosh(.34,350,5200),t-.17,g)
# snap: crash zoom: snap(t, keras)
def snap(t,g=.5): P(whoosh(.2,500,4200),t-.13,g*.62); P(boom(),t+.02,g*.7)
# boom: hentakan rendah
def boom(): t=T(.45); return np.sin(2*np.pi*np.cumsum(46+130*np.exp(-t*26))/SR)*np.exp(-t*9)
# fly: benda terbang mendekat
def fly(d): t=T(d); f=np.interp(t,[0,d],[2300,1150]); return (filt(noise(d),lo=900,hi=5200)*.8+.35*np.sin(2*np.pi*np.cumsum(f)/SR))*(t/d)**2.4
# rewind: putar balik
def rewind(d): t=T(d); f=np.interp(t,[0,d],[700,3200])*(1+.25*np.sin(2*np.pi*38*t)); return (filt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),lo=600,hi=5200)*.6+.5*filt(noise(d),lo=1500,hi=8000)*(np.sin(2*np.pi*27*t)>0))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.04)
# zipp: ritsleting / kabur cepat
def zipp(d=.6): t=T(d); f=70+190*t/d; return filt((np.mod(np.cumsum(f)/SR,1)<.3)*noise(d),900,7000)*np.sin(np.pi*np.minimum(1,t/d+.1))
# skid: sepatu ngerem
def skid(d=.45): t=T(d); return (np.sin(2*np.pi*np.cumsum(1050+160*np.sin(2*np.pi*7*t)-300*t/d)/SR)*.5+filt(noise(d),900,3000)*.6)*np.sin(np.pi*np.minimum(1,t/d+.12))
# roll: roda kursi menggelinding
def roll(d): t=T(d); return filt(noise(d),120,900)*(.6+.4*np.sin(2*np.pi*11*t))*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.1)

# ================= LANGKAH DAN BADAN =================
# step: langkah sepatu: step(lo, hi)
def step(lo=250,hi=1500): return filt(noise(.09),lo=lo,hi=hi)*np.exp(-T(.09)*42)+.5*np.sin(2*np.pi*95*T(.09))*np.exp(-T(.09)*45)
# sandal: langkah sandal jepit
sandal=lambda:filt(noise(.10),lo=350,hi=2600)*np.exp(-T(.1)*38)+.5*np.concatenate([np.zeros(int(.035*SR)),clap(),np.zeros(int(.1*SR)-int(.035*SR)-int(.05*SR))])
# langkah: deretan langkah seirama JL: langkah(a, z, 6.4 * irama, keras, suara)
def langkah(a,z,v,g,fn=step,off=.5):
    k=0
    while True:
        t=a+(k+off)*np.pi/v; k+=1
        if t>z: break
        P(fn(),t,g*rng.uniform(.85,1))
# clap: tepuk sekali
def clap(): t=T(.05); return filt(noise(.05),lo=700,hi=3800)*np.exp(-t*85)
# claps: tepuk seragam banyak orang
def claps(a,z,per,g,many=9): # tepuk seragam
    t=a
    while t<z: [place(S,clap(),t+rng.uniform(-.012,.012),g*rng.uniform(.5,1)) for _ in range(many)]; t+=per
# gasp: kaget menarik napas
def gasp(d=.6): t=T(d); return filt(noise(d),lo=500,hi=2200)*np.minimum(1,t/.18)*np.exp(-np.maximum(0,t-.18)*7)
# hmm: gumam bapak-bapak: hmm(d, nada)
def hmm(d=.55,f=130): t=T(d); g=f*(1+.16*np.sin(np.pi*t/d)); ph=2*np.pi*np.cumsum(g)/SR; return filt(sum(np.sin(ph*k)/k**1.3 for k in range(1,9)),lo=110,hi=620)*np.sin(np.pi*t/d)**.6
# bla: gumaman bicara tanpa kata
def bla(d,p=1.): # pidato teredam
    x=np.zeros(int(d*SR)); t0=0
    while t0<d-.2: L=rng.uniform(.10,.17); t=T(L); f=rng.uniform(120,175)*p; y=filt(sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,10)),lo=250,hi=rng.uniform(600,1100))*np.sin(np.pi*t/L); i=int(t0*SR); x[i:i+len(y)]+=y; t0+=L+rng.uniform(.01,.07)
    return x
# crowd: gumam warga
def crowd(d,hi=900): # gumam warga
    t=T(d); x=sum(filt(noise(d),lo=f*.8,hi=f*1.2)*(.6+.4*np.sin(2*np.pi*rng.uniform(1.5,4)*t+rng.uniform(0,6))) for f in(260,420,640,hi)); return x*np.minimum(1,t/.25)*np.minimum(1,(d-t)/.25)
# ooh: "waaah" ramai
def ooh(d=1.1): # "waaah" ramai
    t=T(d); x=np.zeros(len(t))
    for _ in range(9):
        f=rng.uniform(140,330); g=f*(1+.22*np.sin(np.pi*np.minimum(1,t/d*1.1)))*(1+.008*np.sin(2*np.pi*rng.uniform(4,6)*t)); ph=2*np.pi*np.cumsum(g)/SR; y=sum(np.sin(ph*k)/k**.8 for k in range(1,12)); u=np.minimum(1,t/.35); x+=filt(y,lo=350,hi=700)*(1-.5*u)+filt(y,lo=750,hi=1300)*u
    return x*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.35)/4
# tangis: huaa kartun
def tangis(d=.4,f0=520): # huaa kartun
    t=T(d); f=f0*(1+.28*np.sin(np.pi*np.minimum(1,t/d*1.4))-.2*t/d)*(1+.03*np.sin(2*np.pi*9*t)); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(ph*k)/k**.8 for k in range(1,11)); return (filt(x,lo=600,hi=1200)+.8*filt(x,lo=1100,hi=2600))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.12)
# gemeletuk: gigi gemeretak
def gemeletuk(d,per=.062):
    x=np.zeros(int(d*SR)); t0=0
    while t0<d-.05: place_(x,tok()[:int(.05*SR)]*np.linspace(1,0,int(.05*SR)),t0,rng.uniform(.5,1)); t0+=per*rng.uniform(.9,1.1)
    return x
# snore: ngorok
def snore(d=1.05): t=T(d); bz=(np.mod(np.cumsum(58+30*np.sin(np.pi*t/d))/SR,1)<.3)*1.; return filt(bz*.6+noise(d)*.2,hi=700)*np.sin(np.pi*t/d)**2
# munch: mengunyah
def munch(): t=T(.13); return filt(noise(.13),lo=500,hi=2600)*np.exp(-t*24)*(.6+.4*np.sin(2*np.pi*38*t))
# slurp: menyeruput
def slurp(d=.6): t=T(d); return filt(noise(d),900,3800)*(.4+.6*np.sin(2*np.pi*(17+12*t)*t)**2)*np.sin(np.pi*t/d)
# whisp: bisikan
def whisp(d): t=T(d); return filt(noise(d),2200,6500)*(np.clip(np.sin(2*np.pi*5.3*t)+.5*np.sin(2*np.pi*8.1*t+1),0,None))*np.sin(np.pi*t/d)

# ================= BENDA =================
# klik: klik mengunci, mantap
def klik(): t=T(.3); return .9*filt(noise(.3),lo=1800,hi=7000)*np.exp(-t*140)+np.sin(2*np.pi*1450*t)*np.exp(-t*70)+.8*np.sin(2*np.pi*210*t)*np.exp(-t*30)+.5*np.concatenate([np.zeros(int(.05*SR)),(filt(noise(.25),lo=900,hi=4200)*np.exp(-T(.25)*90))[:len(t)-int(.05*SR)]])
# click: klik kecil
def click(): t=T(.09); return filt(noise(.09),lo=1200)*np.exp(-t*90)+np.sin(2*np.pi*420*t)*np.exp(-t*60)*.6
# tick: jarum jam
def tick(f=2300): t=T(.05); return np.sin(2*np.pi*f*t)*np.exp(-t*110)+filt(noise(.05),lo=3000)*np.exp(-t*160)*.5
# tok: ketuk kayu
def tok(): t=T(.12); return (np.sin(2*np.pi*820*t)+.6*np.sin(2*np.pi*1370*t))*np.exp(-t*48)
# tuk: benda ringan jatuh di kepala
def tuk(): t=T(.22); return np.sin(2*np.pi*np.cumsum(260+240*np.exp(-t*60))/SR)*np.exp(-t*24)+.5*np.sin(2*np.pi*620*t)*np.exp(-t*40)+.3*filt(noise(.22),lo=600,hi=3000)*np.exp(-t*70)
# thunk: benda berat menutup / jatuh
def thunk(): t=T(.3); return np.sin(2*np.pi*np.cumsum(70+90*np.exp(-t*40))/SR)*np.exp(-t*14)+.4*filt(noise(.3),hi=700)*np.exp(-t*30)
# ting: ting! ide, tanda: ting(nada, lama)
def ting(m=96,d=.9): t=T(d); return sum(np.sin(2*np.pi*mid(m)*r*t)*a*np.exp(-t*k) for r,a,k in((1,1,5),(2.76,.5,8),(5.4,.25,14)))
# bell: lonceng
def bell(f=1568,d=1.6): t=T(d); return sum(np.sin(2*np.pi*f*r*t)*np.exp(-t*q)/n for r,q,n in[(1,2.6,1),(2.01,4,2),(2.76,6,3),(5.4,9,5)])
# bel: ding-dong
def bel(): t=T(1.2); return sum(np.sin(2*np.pi*f*np.maximum(0,t-o))*np.exp(-np.maximum(0,t-o)*4.5)*(t>=o) for f,o in((784,0),(622,.32)))
# beep: bip
def beep(f=1900,d=.09): t=T(d); return np.sin(2*np.pi*f*t)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.01)
# buzz: dengung listrik pendek
def buzz(d): t=T(d); return filt((np.mod(100*t,1)<.2)*1.-.2,lo=250,hi=4200)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.01)
# alarm: alarm
def alarm(d): t=T(d); return filt(np.sign(np.sin(2*np.pi*np.where(np.mod(t,.655)<.33,620,490)*t)),hi=1500)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.2)
# besi: besi dipukul
def besi(m=79,d=.9): t=T(d); return sum(np.sin(2*np.pi*mid(m)*r*t)*a*np.exp(-t*k) for r,a,k in((1,1,5),(1.51,.8,6),(2.32,.7,8),(3.9,.5,11),(5.3,.4,15)))
# es: es batu di plastik
def es(): x=np.zeros(int(.4*SR)); [place_(x,ting(rng.uniform(98,106),.2),rng.uniform(0,.12),rng.uniform(.3,.7)) for _ in range(3)]; return x
# paper: kertas
def paper(d=.22): t=T(d); return filt(noise(d),lo=1800,hi=7500)*(.5+.5*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/d)
# creak: engsel/kayu berderit: creak(d, a, b)
def creak(d,a=300,b=520): t=T(d); f=np.interp(t,[0,d],[a,b])*(1+.05*np.sin(2*np.pi*9*t)); return filt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(.5+.5*np.sign(np.sin(2*np.pi*np.cumsum(f/11)/SR))),lo=400,hi=2600)*np.sin(np.pi*t/d)*.5
# krek: patah
def krek(): t=T(.42); x=filt(noise(.42),lo=700,hi=6500)*np.exp(-t*20)+.8*np.sign(np.sin(2*np.pi*np.cumsum(420*np.exp(-t*5)+90)/SR))*np.exp(-t*13)*.6; [place_(x,filt(noise(.03),lo=1500)*np.exp(-T(.03)*120),u,.8) for u in(.05,.09,.14,.2)]; return x
# karet: karet digesek
def karet(d=.3,a=500,b=900): # karet digesek
    t=T(d); f=np.interp(t,[0,d*.6,d],[a,b,a*1.1])*(1+.03*np.sin(2*np.pi*31*t)); ph=2*np.pi*np.cumsum(f)/SR; return filt(sum(np.sin(ph*k)/k for k in range(1,7)),lo=400,hi=4000)*np.sin(np.pi*t/d)**.7*(.7+.3*np.sin(2*np.pi*47*t))
# sekop: sekop menancap
def sekop(): t=T(.3); return filt(noise(.3),lo=900,hi=5200)*np.sin(np.pi*np.minimum(1,t/.24))**1.5*.8+.35*ting(98,.3)*np.exp(-t*9)
# crackle: api / keresek
def crackle(d): t=T(d); x=filt(noise(d),lo=2500,hi=9000)*.35; [place_(x,filt(noise(.012),lo=1500)*np.exp(-T(.012)*260),rng.uniform(0,d-.02),rng.uniform(.4,1.6)) for _ in range(int(d*42))]; return x*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.25)
# coin: koin
coin=lambda m:ting(m,.28)
# zzt: korslet
def zzt(d=.5): t=T(d); g=(np.sin(2*np.pi*13*t+1)>-.2)*(rng.random(len(t)//480+1).repeat(480)[:len(t)]>.25); return filt(np.sign(np.sin(2*np.pi*100*t))*.5+noise(d)*.7,lo=900,hi=8500)*g*np.exp(-t*2.2)
# dengung: dengung rendah
def dengung(d,f=100): t=T(d); return sum(np.sin(2*np.pi*f*k*t)/k for k in(1,2,3))*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.2)
# arrow: anak panah menancap
def arrow(): # tancapan anak panah: "tok" kayu lalu batangnya bergetar
    d=1.1; t=T(d); hit=np.sin(2*np.pi*np.cumsum(150+260*np.exp(-t*70))/SR)*np.exp(-t*22)+.9*filt(noise(d),lo=900,hi=5200)*np.exp(-t*85)+.6*np.sin(2*np.pi*640*t)*np.exp(-t*55)
    fr=np.interp(t,[0,d],[30,22]); buzz=np.abs(np.sin(np.pi*np.cumsum(fr)/SR)); tw=sum(np.sin(2*np.pi*np.cumsum(118*k*(1+.05*np.sin(2*np.pi*np.cumsum(fr)/SR)))/SR)/k**.8 for k in range(1,9))
    return hit*1.5+filt(tw,lo=180,hi=2600)*buzz*np.exp(-t*4.6)*.62*np.minimum(1,t/.006)
# pompa: pompa angin
def pompa(): t=T(.3); return filt(noise(.3),lo=300,hi=2300)*np.sin(np.pi*np.minimum(1,t/.26))**1.4+.25*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.3],[150,250]))/SR)*np.sin(np.pi*t/.3)
# sq: mencit
def sq(d,f=95): t=T(d); return filt((np.mod(np.cumsum(np.full(len(t),f)*(1+.2*np.sin(2*np.pi*3*t)))/SR,1)<.12)*1.,300,3500)*np.sin(np.pi*t/d)
# hidrolik: hidrolik alat berat
def hidrolik(d=.6): t=T(d); return filt(noise(d),lo=700,hi=3600)*.5*np.sin(np.pi*t/d)+.4*np.sin(2*np.pi*np.cumsum(np.interp(t,[0,d],[320,540]))/SR)*np.sin(np.pi*t/d)

# ================= KARTUN =================
# pop: pop! muncul
def pop(f=520): t=T(.1); return np.sin(2*np.pi*np.cumsum(f*(1+1.6*t/.1))/SR)*np.exp(-t*34)
# poof: puf muncul: poof(nada, d)
def poof(f0=170,d=.26): t=T(d); return np.sin(2*np.pi*np.cumsum(f0+f0*1.6*np.minimum(1,t/.05))/SR)*np.exp(-t*17)+.35*filt(noise(d),lo=300,hi=2600)*np.exp(-t*34)
# poofd: puf menghilang
def poofd(f0=420,d=.3): t=T(d); return np.sin(2*np.pi*np.cumsum(f0*np.exp(-t*7)+60)/SR)*np.exp(-t*13)+.35*filt(noise(d),lo=300,hi=2600)*np.exp(-t*30)
# bup: balon mengembang
def bup(big=1.,p=1.): # balon mengembang + "bup" karet
    d=.42+.25*big; t=T(d); f=(120+150*np.minimum(1,t/.09))*p*np.where(t<.09,1,1-.35*np.minimum(1,(t-.09)/d)); s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,t/.008)*np.exp(-t*(7/big)); return np.tanh(1.8*(s+.4*np.sin(4*np.pi*np.cumsum(f)/SR)*np.exp(-t*12)))+.25*filt(noise(d),lo=300,hi=1400)*np.exp(-t*20)
# boing: pegas
def boing(d=.55,f=210): t=T(d); return np.sin(2*np.pi*np.cumsum(f*(1+.9*np.exp(-t*5)+.10*np.sin(2*np.pi*13*t)))/SR)*np.exp(-t*6)
# bub: gelembung kecil
def bub(f): t=T(.09); return np.sin(2*np.pi*np.cumsum(f*(1+3.5*t/.09*.35))/SR)*np.sin(np.pi*t/.09)
# sparkle: kelip-kelip
def sparkle(d): 
    o=np.zeros(int(d*SR)+SR)
    for i in range(int(d*9)): q=bell(rng.choice([2093,2349,2637,3136,3520]),.6)*.25; j=int(rng.uniform(0,d)*SR); o[j:j+len(q)]+=q
    return o
# terompet: terompet tahun baru
def terompet(d=.55): t=T(d); f=np.interp(t,[0,.06,d*.8,d],[330,470,455,380])*(1+.02*np.sin(2*np.pi*24*t)); ph=np.cumsum(f)/SR; return filt(((ph%1)-.5)+.3*np.sign(np.sin(2*np.pi*ph)),lo=350,hi=4200)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.08)
# pfft: angin keluar dari balon
def pfft(d=.6): # angin keluar dari balon
    t=T(d); f=np.interp(t,[0,d],[240,95])*(1+.12*np.sin(2*np.pi*27*t)); ph=np.cumsum(f)/SR; fl=(np.abs(np.sin(np.pi*ph))**.5-.5); return (filt(fl,lo=150,hi=2400)*1.3+.5*filt(noise(d),lo=900,hi=6000))*np.minimum(1,t/.015)*np.minimum(1,(d-t)/.18)

# ================= CAIRAN =================
# drop: tetes
def drop(f=900): d=.16; t=T(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.6*np.minimum(1,t/.05)))/SR)*np.exp(-t*34)
# splat: plok basah: splat(d, lo, hi)
def splat(d=.5,lo=120,hi=2400): t=T(d); return (filt(noise(d),lo=lo,hi=hi)*(.6+.4*np.sin(2*np.pi*23*t))+.9*np.sin(2*np.pi*np.cumsum(150*np.exp(-t*14)+45)/SR))*np.exp(-t*8)
# deras: mengalir deras
def deras(d): t=T(d); return filt(noise(d),lo=250,hi=3600)*(.75+.25*np.sin(2*np.pi*11*t+np.sin(2*np.pi*3*t)))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.35)
# blub: tenggelam
def blub(f=130): t=T(.16); return np.sin(2*np.pi*np.cumsum(f*(1+1.5*(t/.16)**2))/SR)*np.sin(np.pi*t/.16)**1.2

# ================= KENDARAAN DAN KOTA =================
# klak: klakson dua nada
def klak(f1=415,f2=523,d=.22): t=T(d); return filt(sum(np.sign(np.sin(2*np.pi*f*t)) for f in(f1,f2)),lo=280,hi=3000)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.03)
KL=[(415,523),(330,415),(494,622),(262,330),(392,466),(554,698)]
# tin: klakson siap taruh: tin(t, jenis 0-5, lama, keras)
def tin(t,i=0,d=.22,g=.3): P(klak(*KL[i%6],d),t,g)
# honk: klakson satu
def honk(d=.2): t=T(d); return filt(sum(np.sign(np.sin(2*np.pi*f*t)) for f in(415,523)),lo=300,hi=3200)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.03)
# motor: mesin motor: motor(d, putaran awal, akhir)
def motor(d,a,b): t=T(d); f=np.interp(t,[0,d],[a,b]); ph=np.cumsum(f)/SR; return filt((np.exp(-((ph%1)*9))-.11)+.25*noise(d)*np.exp(-((ph%1)*7)),lo=60,hi=1500)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.15)
# diesel: mesin diesel langsam
def diesel(d,f=24): t=T(d); return motor(d,f,f*1.06)*(.8+.2*np.sin(2*np.pi*1.7*t))+.25*filt(noise(d),lo=60,hi=420)
# decit: rem berdecit: decit(d, f0)
def decit(d,f0=1500): # rem
    t=T(d); f=f0*(1+.1*np.sin(2*np.pi*31*t))*np.interp(t,[0,d],[1.15,.8]); return filt(sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)/k for k in(1,2,3))+.8*noise(d),lo=900,hi=5200)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.1)
# desis: rem angin
def desis(d=.6): t=T(d); return filt(noise(d),lo=2200,hi=9000)*np.minimum(1,t/.01)*np.exp(-t*6)
# kota: gemuruh kota jauh
def kota(d): return filt(noise(d),lo=70,hi=420)

# ================= ALAM DAN HEWAN =================
# angin: angin sepi
def angin(d): t=T(d); return filt(noise(d),lo=180,hi=900)*(.55+.45*np.sin(2*np.pi*.45*t+1))*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.4)
# bird: burung: bird(f0)
def bird(f0=3200): d=.16; t=T(d); return np.sin(2*np.pi*np.cumsum(f0+900*np.sin(np.pi*t/d)+200*np.sin(2*np.pi*28*t))/SR)*np.sin(np.pi*t/d)
# cicit: cicit kecil
def cicit(f0=3000,d=.12,up=700): t=T(d); return np.sin(2*np.pi*np.cumsum(f0+up*np.sin(np.pi*t/d))/SR)*np.sin(np.pi*t/d)
# kwak: burung besar
def kwak(d=.42,f0=310): # suara burung besar
    t=T(d); f=f0*(1+.25*np.sin(np.pi*np.minimum(1,t/d*1.3)))*(1+.02*np.sin(2*np.pi*23*t)); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(ph*k)/k**.6 for k in range(1,12)); return filt(x,lo=600,hi=2300)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.12)
# cricket: jangkrik
def cricket(): x=np.zeros(int(.2*SR)); [place_(x,np.sin(2*np.pi*4300*T(.03))*np.hanning(int(.03*SR)),i*.05,1) for i in range(3)]; return x
# lalat: lalat berputar
def lalat(d,p=1.):
    t=T(d); f=(205+34*np.sin(2*np.pi*.9*t)+20*np.sin(2*np.pi*2.3*t+1))*p; ph=np.cumsum(f)/SR; return filt((ph%1)-.5,lo=300,hi=2600)*(.45+.55*np.abs(np.sin(2*np.pi*.63*t+p)))*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.12)
# meow: kucing: meow(d, nada)
def meow(d=.62,p=1.): t=T(d); u=t/d; f=(430+260*np.sin(np.pi*np.minimum(1,u*1.25))-90*u)*p; ph=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*6*t)))/SR; x=sum(np.sin(ph*k)/k**.9 for k in range(1,12)); lo=filt(x,lo=500,hi=1300); hi=filt(x,lo=1500,hi=3300); w=np.sin(np.pi*np.minimum(1,u*1.4)); return (lo*(.5+.5*w)+hi*.8*w)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.18)
# baa: kambing
def baa(): d=.55; t=T(d); f=430-60*t; x=sum(np.sin(2*np.pi*np.cumsum(f)/SR*k)/k**.7 for k in range(1,9))*(.55+.45*np.sin(2*np.pi*13*t)); return filt(x,lo=350,hi=2300)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.12)
# petok: ayam: petok
def petok(): # po-tok
    x=np.zeros(int(.75*SR))
    for a,d,f0,f1 in((0,.09,520,640),(.13,.09,520,660),(.27,.34,560,980)):
        t=T(d); f=np.interp(t,[0,d*.35,d],[f0,f1,f0*.85])*(1+.03*np.sin(2*np.pi*38*t)); ph=2*np.pi*np.cumsum(f)/SR; y=filt(sum(np.sin(ph*k)/k**.7 for k in range(1,9)),lo=700,hi=3400)*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.05); place_(x,y,a,1)
    return x

# ================= AKHIR =================
def ruang(L,musik=.85):
    """Kecilkan efek saat kata penting tertutup: ruang([(mulai, selesai, sisa efek 0..1)]). Musik ikut turun sedikit"""
    for x0,x1,g in L:
        i,j=int(x0*SR),int(x1*SR); n=int(.06*SR); e=np.full(j-i,g); e[:n]=np.linspace(1,g,n); e[-n:]=np.linspace(g,1,n); S[i:j]*=e; e2=np.full(j-i,musik); e2[:n]=np.linspace(1,musik,n); e2[-n:]=np.linspace(musik,1,n); M[i:j]*=e2
def putus(t):
    """Semua efek berhenti serempak di detik t (untuk adegan mendadak sunyi)"""
    i0=int(t*SR); S[i0-240:i0]*=np.linspace(1,0,240); S[i0:]=0
def simpan(batas,bobot):
    """Tulis music.wav, sfx.wav, bagian.json. batas = detik pergantian bagian musik; bobot = {batas: keras relatif}, bawaan 1"""
    for nm,x in(('music',M),('sfx',S)):
        x=x/max(1e-9,np.abs(x).max())*.9; w=wave.open(nm+'.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes()); w.close()
    json.dump({'dur':DUR,'batas':list(batas),'bobot':{str(k):v for k,v in bobot.items()}},open('bagian.json','w')); print('musik + efek siap,',DUR,'dtk')
