"""Asal semua tekstur film: dibuat dari rumus, bisa diulang tanpa sambungan, warna (nama.jpg) + normal map (nama_n.jpg), 1024 px.
  python3 alat/tekstur.py FOLDER     (butuh numpy, scipy, opencv)
Untuk tekstur baru: salin satu blok, ubah, simpan dengan save('nama', warna, tinggi, kuatNormal), taruh hasilnya di web/tex/,
lalu tambahkan 'nama' ke daftar N di web/dunia-alat.js milik proyek. Tekstur asli di web/tex jangan ditimpa."""
import sys, numpy as np, cv2
from pathlib import Path
if len(sys.argv)<2: sys.exit(__doc__)
OUT=Path(sys.argv[1]); OUT.mkdir(parents=True,exist_ok=True)
from scipy.spatial import cKDTree
from scipy.fft import irfft2,rfft2
N=1024; rs=np.random.RandomState(7); Y,X=np.mgrid[0:N,0:N].astype(np.float32); G=np.stack([X.ravel(),Y.ravel()],1)/N
fx=np.fft.rfftfreq(N)*N; fy=np.fft.fftfreq(N)*N; FR=np.hypot(fx[None,:],fy[:,None]); FR[0,0]=1
def fbm(b=2.,lo=1,hi=512,sx=1,sy=1):
    f=np.hypot(fx[None,:]*sx,fy[:,None]*sy); f[0,0]=1; s=(f**(-b/2))*((f>=lo)&(f<=hi)); x=irfft2(rfft2(rs.randn(N,N))*s,s=(N,N)); x-=x.mean(); return (x/x.std()).astype(np.float32)
u=lambda x:np.clip(x,0,1)
def vor(n,k=2,jit=True):
    if jit: p=rs.rand(n,2)
    d,i=cKDTree(p,boxsize=1).query(G,k=k,workers=-1); return (d.reshape(N,N,k)*N).astype(np.float32),i.reshape(N,N,k)
def nrm(h,s):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s; n=np.stack([-dx,dy,np.ones_like(h)],2); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
def save(nm,c,h,s,q=90):
    c=np.repeat(c[...,None],3,2) if c.ndim==2 else c
    cv2.imwrite(str(OUT/f'{nm}.jpg'),(u(c)[...,::-1]*255).astype(np.uint8),[1,q]); cv2.imwrite(str(OUT/f'{nm}_n.jpg'),(nrm(h,s)[...,::-1]*255).astype(np.uint8),[1,q])
rgb=lambda *a:np.array(a,np.float32)/255
mixc=lambda a,b,t:a*(1-t[...,None])+b*t[...,None]
# aspal
d,i=vor(9000); r=rs.rand(9000).astype(np.float32); st=u(1-d[...,0]/7.5)**.6; edge=u((d[...,1]-d[...,0])/3.2); tone=.21+.24*r[i[...,0]]**1.6; a=.20+(tone*1.12-.20)*edge*st**.5+.018*fbm(1.2,20)
a*=1+.09*fbm(2.4,1,14); c=mixc(a[...,None]*rgb(255,250,244),a[...,None]*rgb(255,232,205),u(.35+.35*fbm(2.2,1,10)))
rd=np.abs(fbm(2.9,2,60)+.35*fbm(2.,8,120)); ck=u(1-rd/.022)*u(fbm(3,1,5)*1.3); c=c*(1-.62*ck[...,None]); ol=u(fbm(3,1,6)-1.25); c=c*(1-.35*ol[...,None]); save('aspal',c,edge*st*(.4+.6*r[i[...,0]])*2.2-ck*3,.8)
# tanah berkerikil
d,i=vor(14000); r=rs.rand(14000).astype(np.float32); g=u(1-d[...,0]/6.5); d2,i2=vor(520); r2=rs.rand(520,3).astype(np.float32); rad=5+15*r2[:,0]**2.6; q=d2[...,0]/rad[i2[...,0]]; pb=(q<1)&(r2[i2[...,0],1]>.55); dm=np.sqrt(u(1-q*q))*pb
cl=fbm(2.3,2,40); b=mixc(np.ones((N,N,1),np.float32)*rgb(84,58,42),rgb(128,92,66),u(.45+.28*cl)); b=b*(.66+.5*g[...,None]*(.45+.8*r[i[...,0]][...,None]))*(1+.10*fbm(1.4,10)[...,None])
pc=np.stack([rgb(150,116,88),rgb(136,86,62),rgb(140,128,116),rgb(168,138,108)])[(r2[:,2]*3.99).astype(int)][i2[...,0]]*(.72+.42*r2[i2[...,0],0][...,None]); sh=u(1-q)*pb; c=np.where(pb[...,None],pc*(.55+.55*dm[...,None])*(1+.07*fbm(1,30)[...,None]),b); hal=((q>=1)&(q<1.35)&(r2[i2[...,0],1]>.55)); c=np.where(hal[...,None],c*.62,c)
save('tanah',c,dm*5.5+g*1.5*(~pb)+cl*1.6,.75)
# paving conblock susun bata
bw,bh=128,64; ro=(Y//bh).astype(int); xo=(X+(ro%2)*bw/2)%N; co=(xo//bw).astype(int); ux=xo%bw; uy=Y%bh; e=np.minimum(np.minimum(ux,bw-1-ux),np.minimum(uy,bh-1-uy)); id_=(ro*37+co*101)%997; rv=rs.rand(997).astype(np.float32)[id_]; rv2=rs.rand(997).astype(np.float32)[(id_*7)%997]
f=u(e/6); base=mixc(np.ones((N,N,1),np.float32)*rgb(168,150,138),rgb(196,140,116),rv2**1.5*.9)*(.78+.34*rv[...,None])*(1+.07*fbm(1.1,30)[...,None])*(1+.07*fbm(2.4,1,10)[...,None]); mos=u(.6+.6*fbm(2.4,2,20)); gap=mixc(np.ones((N,N,1),np.float32)*rgb(70,60,52),rgb(92,94,66),mos)
c=gap*(1-u((e-2)/3)[...,None])+base*u((e-2)/3)[...,None]*(.75+.25*f[...,None]); save('paving',c,u((e-1.5)/7)**.6*5+.25*fbm(1.2,30)+rv*1.2,.7)
# plester kusam (netral, dikali warna cat)
v=.93+.035*fbm(2.2,1,40)+.02*fbm(.8,40); dr=u(fbm(2.4,2,200,1,9)*.5-.05)*u(.55+.5*fbm(2.6,1,6)); v=v*(1-.30*dr); c=v[...,None]*rgb(255,252,246); c=mixc(c,rgb(150,128,100),u(dr*.35)); fk=u(1-np.abs(fbm(2.8,2,70))/.012)*u(fbm(3,1,4)-.5); c*=1-.4*fk[...,None]; save('plester',c,.5*fbm(1.4,12)+.9*fbm(2.4,2,30)-fk*2,.55)
# beton
v=.60+.045*fbm(2.1,1,60)+.03*fbm(.7,60); d,_=vor(900,1); po=u(1-d[...,0]/3.2); v*=1-.5*po; c=v[...,None]*rgb(255,250,240); save('beton',c,.6*fbm(1.5,14)-po*3,.55)
# genteng
tw,th=64,96; r0=(Y//th).astype(int); xs=(X+(r0%2)*0)%N; tx=(xs//tw).astype(int); uxx=(xs%tw)/tw; uyy=(Y%th)/th; wv=np.sin(uxx*2*np.pi-.6); lay=uyy; rv=rs.rand(997).astype(np.float32)[(r0*53+tx*17)%997]; c=mixc(np.ones((N,N,1),np.float32)*rgb(178,84,52),rgb(214,120,74),rv)*(1+.08*fbm(1.2,20)[...,None])*(.82+.2*wv[...,None]); c=mixc(c,rgb(70,58,48),u(.32*u(fbm(2.4,2,24)-.2)+u((.10-lay)/.10)*.75)); save('genteng',c,wv*5+lay*9,.5)
# seng gelombang (netral)
wv=np.sin(X/N*2*np.pi*16); v=.86+.07*wv+.03*fbm(1.6,6); kr=u(fbm(2.2,2,90,1,2.6)*.6-.62); c=mixc(v[...,None]*rgb(255,255,255),rgb(136,74,40)*(1+.2*fbm(1,20)[...,None]),kr); sb=(np.abs((Y%512)-6)<4); c=np.where(sb[...,None],c*.55,c); save('seng',c,wv*5+kr*.6*fbm(1,20),.6)
# kayu papan
pw=128; k=(X//pw).astype(int); ue=np.minimum(X%pw,pw-1-X%pw); rv=rs.rand(8).astype(np.float32)[k]; gr=fbm(1.8,3,400,.6,16); rg=np.sin((X+gr*9)*.32+rv*40); c=mixc(np.ones((N,N,1),np.float32)*rgb(146,96,58),rgb(188,136,88),u(.5+.25*rg+.12*gr))*(.8+.35*rv[...,None]); c*=(.35+.65*u(ue/4))[...,None]; save('kayu',c,u(ue/5)*4+gr*.7+rg*.3,.6)
# rumput pendek
g=fbm(1.0,30,400,1.6,.7); c=mixc(np.ones((N,N,1),np.float32)*rgb(66,88,42),rgb(120,142,72),u(.5+.24*g+.16*fbm(2.3,2,20))); c=mixc(c,rgb(120,92,58),u(fbm(2.5,1,12)-1.0)); save('rumput',c,g*2,.6)
# kulit batang
g=fbm(1.9,3,300,.45,3.2); rg=u(1-np.abs(g)/.5); c=mixc(np.ones((N,N,1),np.float32)*rgb(96,74,56),rgb(152,126,100),u(.45+.3*g)); c*=(1-.45*rg)[...,None]; save('kulit',c,-rg*5,.6)
# awan: keabuan dipakai shader langit
a=fbm(2.7,1,200); b=fbm(2.2,3,400); cv2.imwrite(str(OUT/'awan.jpg'),(u(.5+.2*a+.04*b)*255).astype(np.uint8),[1,92])
print('selesai:',OUT)
