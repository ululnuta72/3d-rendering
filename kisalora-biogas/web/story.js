// story.js biogas: Pak Darma gali lubang, masak tanpa gas. 13 shot, 40.2 dtk.
import { M, clamp, lerp, ramp, sin, abs, J, mixL, kv, q, E, pop, ring, kick, dip, cam, K, m, Bk, JL, balon, TX, bunga, ikut, potret, film, A, X } from './sutradara.js';
import { SIANG, PAGI, DALAM } from './cahaya.js';

export const TOTAL = 1208;
const ST = [["1A",0],["1B",110],["2A",160],["2B",240],["3A",376],["3B",452],["4A",570],["4B",703],["5A",829],["5B",926],["6A",1039],["6B",1130],["6C",1192]];
const TR = { '1B':['W',1,0], '2A':['W',-1,0], '2B':['Z'], '3A':['W',1,0], '3B':['W',0,-1], '4A':['W',-1,0], '4B':['Z'], '5A':['W',1,0], '5B':['Z'], '6A':['W',-1,0], '6B':['W',0,1], '6C':['W',1,0] };

const DARMA = { cloth:'#1f9d8a', pant:'#6a4a34', skin:'#c98a5e', hat:'cap', cap:'#e8a13a', bx:'mKawung', shoe:'#2b2140', seed:3 };
const IBU   = { cloth:'#d95f8e', pant:'#7a4a6a', skin:'#e2a878', hat:'hijab', scarf:'#f2e3c2', shoe:'#2b2140', seed:5 };
const BAPAK = { cloth:'#f0ead8', pant:'#c98a5e', skin:'#d99a6c', hat:'peci', bx:'singlet', mid:'sarung', stache:'#4a3a30', shoe:'#7a4a2c', seed:2 };
const ANAK  = { cloth:'#f2c53a', pant:'#3b5fae', skin:'#e8b488', hat:'hair', hair:'#2a2230', shoe:'#2b2140', seed:8 };

// halaman kanan gang: lubang di (2.4,-8), kubah di (2.4,-9.6), pipa ke rumah x+
const HAL = { lubangB:{p:[2.4,0.02,-8]}, gundukanB:{p:[3.5,0,-7.2]} };
const KUB = { kubahB:{p:[2.4,0,-9.6]}, gundukanB:{p:[3.5,0,-7.2]} };
const gali = (s, t0) => { const u = 0.5 + 0.5 * sin((s - t0) * 4.4); return { lean: q(6 + 9 * u), cr: q(10 + 16 * u), nd: q(14 + 8 * u), sk: q(-38 + 34 * u) }; };

const S1A = (s) => { const t = 2.55; return {
  cam: K(s, [[-0.4, cam([1.15,1.35,-4.6],[1.9,1.05,-8],42,2)],[t-0.06, cam([1.25,1.3,-5.0],[1.9,1.05,-8],42,3),'halus'],[t+0.12, cam([1.45,1.5,-5.9],[1.85,1.15,-8],41,-2),'snap'],[3.7, cam([1.5,1.52,-6.05],[1.85,1.15,-8],41,0),'lin']]),
  foc:[1.9,1.1,-8], ap:0.0014, shake:kick(s,t,0.01), sh:[2,0,-8], light:PAGI,
  world:{ p:{ ...HAL, ...bunga(0.4,0.35,-5.6,0.2,0.7,'rumputD') } },
  act:[ m({ ...DARMA, expr: s<t?'fokus':'bangga', R:'fwd', L:'fwd', hr:'sekop', isiS:0, ...gali(s,0) }, [1.75,0,-7.55]),
        ...TX('NGACO?!', [2.9,2.35,-8.4], 0.5, '#ffd23a', s-t, 0.7) ] }; };

const N = {
'1A': (f,l,s) => S1A(s),
'1B': (f,l,s) => { const n = clamp(pop(s,4.15,0.2,1.5),0,1.1); return {
  cam: K(s, [[3.7, cam([-0.5,1.3,-4.9],[0.1,1.15,-8.2],42,-2)],[5.5, cam([-0.35,1.34,-5.2],[0.1,1.15,-8.2],42,0),'lin']]),
  foc:[0.1,1.15,-8.2], ap:0.0014, sh:[0,0,-8], light:PAGI,
  world:{ p:HAL },
  act:[ m({ ...IBU, expr:'bingung', L:'hip', R:'down', facing:q(0.7*n), look:q(n), headTilt:q(7*ring(s,4.15,2,3)) }, [-0.35,0,-8.3]),
        m({ ...BAPAK, expr:'kepo', L:'cross', R:'cross', facing:q(0.6*n), look:q(0.9*n) }, [0.55,0,-8.7]),
        m({ ...DARMA, expr:'fokus', R:'fwd', L:'fwd', hr:'sekop', isiS:0, ...gali(s,0) }, [1.75,0,-7.55]),
        ...balon('NGACO\nITU?', [0.05,2.15,-8.3], 0.46, s-4.3, { n:1+Math.floor((s-4.3)/0.2), f:0.8 }) ] }; },
'2A': (f,l,s) => { const z = -14.5 + 1.35*(s-5.5), j = JL(s); return {
  cam: cam([0.75+0.05*sin(s*3.2), 1.1+0.012*abs(sin(s*6.4)), z+4.6], [0.35,1.05,z-1.4], 42, 1.4*sin(s*3.2)),
  foc:[0.3,1,z], ap:0.0014, sh:[0.3,0,z], light:PAGI, world:{ p:{} },
  act:[ m({ ...DARMA, expr:'santai', ...j, R:'down', hr:'sekop', sk:q(18+6*sin(s*6.4)), isiS:0, headTilt:q(4+3*sin(s*3.2)) }, [0.3,0,z]),
        ...(s>6.2?[X('nada',{},[0.85,1.95,z+0.1],0.22*pop(s,6.2,0.3),{px:700,roll:q(0.12*sin(s*6.4),3)})]:[]) ] }; },
'2B': (f,l,s) => { const u = E(s,8.6,11.9); return {
  cam: K(s, [[8.0, cam([-0.9,2.6,-3.4],[1.7,0.7,-8.4],43,2)],[12.6, cam([-1.4,3.6,-2.6],[1.8,0.5,-8.6],43,0),'halus']]),
  foc:[1.9,0.9,-8], ap:0.001, sh:[2,0,-8], light:PAGI,
  world:{ p:{ lubangB:{p:[2.4,0.02,-8], s:q(0.45+0.75*u,3)}, gundukanB:{p:[3.5,0,-7.2], s:q(0.4+0.8*u,3)} } },
  act:[ m({ ...DARMA, expr:'fokus', R:'fwd', L:'fwd', hr:'sekop', sweat:1, ...gali(s,8.2) }, [1.7,0,-7.5]),
        m({ ...ANAK, expr:'kepo', L:'down', R:'point', facing:0.7, look:0.9 }, [0.2,0,-6.9]),
        ...TX('JLEB!', [2.6,1.7,-8.2], 0.42, '#ffd23a', s-9.4, 0.45),
        ...TX('JLEB!', [2.75,1.85,-8.3], 0.42, '#ffffff', s-10.8, 0.45) ] }; },
'3A': (f,l,s) => { const g = sin(s*5.2); return {
  cam: K(s, [[12.6, cam([-0.7,1.35,-5.1],[0.25,1.15,-8.4],42,1)],[15.0, cam([-0.5,1.38,-5.4],[0.25,1.15,-8.4],42,0),'lin']]),
  foc:[0.25,1.15,-8.4], ap:0.0014, sh:[0.5,0,-8], light:SIANG,
  world:{ p:{ lubangB:{p:[2.4,0.02,-8],s:1.2}, gundukanB:{p:[3.5,0,-7.2],s:1.2} } },
  act:[ m({ ...IBU, expr:'bingung', L:'hip', R:'hip', headTilt:q(9*g), facing:0.65, look:0.85 }, [-0.3,0,-8.4]),
        m({ ...BAPAK, expr:'kepo', L:'cross', R:'cross', headTilt:q(9*sin(s*5.2+0.7)), facing:0.6, look:0.8 }, [0.55,0,-8.8]),
        m({ ...ANAK, expr:'nyengir', L:'down', R:'down', headTilt:q(8*sin(s*5.2+1.4)), facing:0.7, look:0.9 }, [1.15,0,-8.1]),
        m({ ...DARMA, expr:'fokus', R:'fwd', L:'fwd', hr:'sekop', sweat:1, ...gali(s,8.2) }, [1.85,0,-7.6]) ] }; },
'3B': (f,l,s) => { const u = E(s,16.9,18.5); return {
  cam: K(s, [[15.1, cam([-0.3,1.7,-4.3],[2.0,0.8,-9.2],43,-1)],[18.9, cam([0.1,1.9,-3.9],[2.2,0.8,-9.4],43,1),'halus']]),
  foc:[2.4,0.8,-9.4], ap:0.0011, sh:[2.4,0,-9], light:SIANG,
  world:{ p:{ ...KUB, pipaB:{p:[2.65,0.88,-9.6], s:q(Math.max(0.02,u),3)} } },
  act:[ m({ ...DARMA, expr: s<16.7?'fokus':'bangga', L:'hip', R:'point', facing:0.5, look:0.7, cr:q(12*dip(s,16.6,7)) }, [1.35,0,-8.6]),
        ...TX('RAPAT!', [2.4,2.15,-9.6], 0.46, '#ffd23a', s-16.55, 0.6) ] }; },
'4A': (f,l,s) => { const u = E(s,20.6,22.6), tuang = E(s,21.6,22.0)*(1-E(s,22.7,23.1)); return {
  cam: K(s, [[19.0, cam([0.5,1.5,-5.6],[1.9,1.0,-9.0],42,2)],[23.6, cam([0.75,1.55,-5.9],[1.9,1.0,-9.0],42,0),'lin']]),
  foc:[1.8,1.0,-9.2], ap:0.0013, sh:[2,0,-9], light:SIANG,
  world:{ p:{ ...KUB, pipaB:{p:[2.65,0.88,-9.6]}, emberB:{p:[3.6,0,-8.9]} } },
  act:[ m({ ...DARMA, expr: s<21.6?'santai':'bangga', R:'fwd', hr:'emberS', L:'down', lean:q(8*tuang), cr:q(10*tuang), facing:0.45, look:0.6 }, [1.55,0,-8.75]),
        m({ ...IBU, expr:'kepo', L:'down', R:'down', facing:0.7, look:0.9 }, [0.15,0,-8.2]),
        ...TX('CEMPLUNG!', [1.7,2.2,-9.3], 0.44, '#8fbf5a', s-21.9, 0.6) ] }; },
'4B': (f,l,s) => { const u = E(s,24.8,27.2); return {
  cam: K(s, [[23.4, cam([0.35,0.9,-5.4],[2.2,0.65,-9.6],44,3)],[27.8, cam([0.6,1.0,-5.8],[2.2,0.7,-9.6],44,1),'halus']]),
  foc:[2.4,0.7,-9.6], ap:0.0012, sh:[2.4,0,-9.6], light:SIANG,
  world:{ p:{ ...KUB, pipaB:{p:[2.65,0.88,-9.6]} } },
  act:[ m({ ...DARMA, expr:'kepo', L:'hip', R:'eye', nd:q(10+6*sin(s*2)), facing:0.5, look:0.7 }, [1.35,0,-8.4]),
        ...TX('BLUB...', [2.35,1.85,-9.6], 0.4, '#7fd0ff', s-25.2, 0.7),
        ...TX('BLUB!', [2.6,2.1,-9.7], 0.46, '#7fd0ff', s-26.3, 0.7),
        ...(u>0.05?[X('nada',{},[2.85,1.5+0.5*u,-9.6],0.3*u,{px:700})]:[]) ] }; },
'5A': (f,l,s) => { const u = E(s,28.0,30.5); return {
  cam: K(s, [[27.6, cam([-0.4,1.6,-5.2],[2.3,0.9,-9.6],42,0)],[30.8, cam([0.5,1.7,-5.6],[2.9,0.9,-9.6],42,1),'halus']]),
  foc:[3.0,0.9,-9.6], ap:0.0011, sh:[2.8,0,-9.6], light:SIANG,
  world:{ p:{ ...KUB, pipaB:{p:[2.65,0.88,-9.6]} } },
  act:[ m({ ...DARMA, expr:'bangga', L:'down', R:'point', facing:0.8, look:0.9, headTilt:q(5*ring(s,29.7,2,3)) }, [1.6,0,-8.7]),
        ...(u>0.03?[X('nada',{},[2.65+2.6*u,1.05,-9.6],0.34,{px:700,roll:q(0.4*u,3)})]:[]),
        ...TX('WUUUS...', [3.7,1.9,-9.6], 0.46, '#7fd0ff', s-29.65, 0.7) ] }; },
'5B': (f,l,s) => { const t = 32.05, api = E(s,t,t+0.18); return {
  cam: K(s, [[30.9, cam([59.2,1.45,2.6],[60.6,1.05,-0.6],42,-1)],[t-0.05, cam([59.35,1.42,2.35],[60.6,1.05,-0.6],42,0),'halus'],[t+0.14, cam([59.7,1.5,1.75],[60.55,1.1,-0.6],41,2),'snap'],[34.8, cam([59.75,1.52,1.65],[60.55,1.1,-0.6],41,0),'lin']]),
  foc:[60.5,1.1,-0.6], ap:0.0013, shake:kick(s,t,0.008), sh:[60.5,0,-0.6], light:DALAM,
  world:{ p:{ komporB:{p:[60.7,0,-0.6]}, tabungB:{p:[61.85,0,0.2]} } },
  act:[ m({ ...DARMA, expr: s<t?'kepo':'bangga', R:'fwd', L:'hip', facing:0.55, look:0.75, cr:q(14*dip(s,t,7)) }, [59.95,0,-0.15]),
        ...(api>0.02?[A('apiBiru',{k:q(api,3),t:q(s,2)},[60.5,0.97,-0.28],{s:0.55,px:900})]:[]),
        ...TX('CETEK!', [60.55,2.15,-0.7], 0.46, '#ffd23a', s-t, 0.55),
        ...(s>33.4?[X('asapB',{},[60.5,1.62+0.12*sin(s*3),-0.6],0.4,{px:700,alpha:0.85})]:[]) ] }; },
'6A': (f,l,s) => { return {
  cam: K(s, [[34.6, cam([58.9,1.5,2.9],[60.9,1.0,-1.2],42,1)],[37.8, cam([59.1,1.55,2.7],[60.9,1.0,-1.2],42,0),'lin']]),
  foc:[60.9,1.0,-1.2], ap:0.0012, sh:[60.9,0,-1.2], light:DALAM,
  world:{ p:{ komporB:{p:[60.7,0,-0.6]}, tabungB:{p:[61.85,0,0.2], r:[0,0.5,0]} } },
  act:[ m({ ...DARMA, expr:'bangga', L:'hip', R:'hip', facing:0.4, look:0.6 }, [60.15,0,-0.3]),
        A('apiBiru',{k:1,t:q(s,2)},[60.5,0.97,-0.28],{s:0.55,px:900}),
        m({ ...IBU, expr:'oh', L:'down', R:'eye', facing:0.7, look:0.9 }, [61.35,0,-0.2]),
        ...TX('NGGANGGUR...', [61.85,1.55,0.15], 0.4, '#ffffff', s-36.2, 0.8) ] }; },
'6B': (f,l,s) => { const t = 38.5; return {
  cam: K(s, [[37.6, cam([0.5,1.5,-4.4],[1.8,1.1,-8.4],42,0)],[t+0.15, cam([0.75,1.58,-5.1],[1.8,1.15,-8.4],41,-2),'snap'],[39.75, cam([0.8,1.6,-5.25],[1.8,1.15,-8.4],41,0),'lin']]),
  foc:[1.85,1.2,-8.2], ap:0.0014, shake:kick(s,t,0.008), sh:[2,0,-8.5], light:SIANG,
  world:{ p:{ ...KUB, pipaB:{p:[2.65,0.88,-9.6]} } },
  act:[ m({ ...DARMA, expr:'bangga', L:'hip', R:'point', facing:0, look:0, headTilt:q(4*ring(s,t,2,3)) }, [1.85,0,-8.2]),
        m({ ...IBU, expr:'nyengir', L:'clap', R:'clap', ck:q(0.5+0.5*sin(s*9)), facing:0.6, look:0.8 }, [0.55,0,-8.6]),
        m({ ...BAPAK, expr:'nyengir', L:'down', R:'up', facing:0.55, look:0.75 }, [3.0,0,-8.9]) ] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([1.05,1.55,-4.7],[1.95,1.35,-8.3],42,-2), foc:[1.9,1.2,-8.2], ap:0.0009, hand:0, sh:[2,0,-8.5], light:SIANG,
    world:{ p:{ ...KUB, pipaB:{p:[2.65,0.88,-9.6]} } },
    act:[ m({ ...DARMA, expr:'bangga', na:1, blink:0, R:'fwd', L:'fwd', hr:'sekop', isiS:0, lean:10, cr:14, nd:16, sk:-20 }, [1.8,0,-7.9]),
          m({ ...IBU, expr:'oh', na:1, blink:0, L:'hip', R:'eye', facing:0.7, look:0.9 }, [0.75,0,-8.5]) ] }),
  DARMA: potret({ ...DARMA, expr:'bangga', R:'fwd', hr:'sekop', isiS:0 }),
  BELAKANG: potret(Bk({ ...DARMA })),
  IBU: potret({ ...IBU, expr:'kepo', L:'hip', R:'down' }),
  BAPAK: potret({ ...BAPAK, expr:'nyengir', L:'cross', R:'cross' }),
  ANAK: potret({ ...ANAK, expr:'kepo', L:'down', R:'point' }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, loop:'6C', lain:LAIN });
