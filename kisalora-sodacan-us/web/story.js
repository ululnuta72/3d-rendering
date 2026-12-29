// story.js sodacan-us: Mike heats his shed with soda cans. 12 shot, 31.5 dtk.
import { M, clamp, lerp, ramp, sin, abs, J, mixL, kv, q, E, pop, ring, kick, dip, cam, K, m, Bk, JL, balon, TX, bunga, ikut, potret, film, A, X } from './sutradara.js';
import { SIANG, PAGI, DALAM } from './cahaya.js';

export const TOTAL = 947;
const ST = [["1A",0],["1B",96],["2A",176],["2B",256],["3A",326],["3B",387],["4A",491],["4B",595],["5A",644],["5B",731],["6A",807],["6B",877]];
const TR = { '1B':['W',1,0], '2A':['W',-1,0], '2B':['Z'], '3A':['W',1,0], '3B':['W',0,-1], '4A':['W',-1,0], '4B':['Z'], '5A':['W',1,0], '5B':['W',0,1], '6A':['W',-1,0], '6B':['Z'] };

const MIKE = { cloth:'#c0392b', pant:'#3b5fae', skin:'#e8b488', hat:'cap', cap:'#2b3a67', shoe:'#2b2140', seed:4 };
const SARA = { cloth:'#2f8f7a', pant:'#5a4a6a', skin:'#f0c8a0', hat:'hair', hair:'#e8c860', shoe:'#2b2140', seed:7 };
const PANEL = { panelB:{p:[3.0,0.3,-8.85]}, glassB:{p:[3.0,0.3,-8.68]} };
const shiver = (s) => ({ headTilt:q(3*sin(s*22)), lean:q(4+2*sin(s*22)) });

const S1A = (s) => { const t = 2.3; return {
  cam: K(s, [[0, cam([-0.76,1.87,-0.83],[2.2,1.25,-8.6],50,2)],[t-0.06, cam([-0.48,1.83,-1.57],[2.2,1.25,-8.6],50,3),'halus'],[t+0.12, cam([-0.20,1.99,-2.87],[2.3,1.3,-8.6],49,-2),'snap'],[3.2, cam([-0.10,2.01,-3.14],[2.3,1.3,-8.6],49,0),'lin']]),
  foc:[2.4,1.3,-8.7], ap:0.0013, shake:kick(s,t,0.01), sh:[2.4,0,-8.6], light:SIANG,
  world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]} } },
  act:[ m({ ...MIKE, expr: s<t?'fokus':'bangga', L:'hip', R:'point', facing:0.55, look:0.75, cr:q(12*dip(s,t,7)) }, [1.55,0,-7.7]),
        A('gelombang',{t:q(s,2)},[3.0,1.5,-8.45],{s:0.5,px:800}),
        ...TX('120°F!', [2.72,2.72,-8.15], 0.73, '#ffd23a', s-t, 0.8) ] }; };

const N = {
'1A': (f,l,s) => S1A(s),
'1B': (f,l,s) => { const n = clamp(pop(s,3.6,0.2,1.5),0,1.1); return {
  cam: K(s, [[3.2, cam([-0.92,1.77,-0.80],[0.75,1.15,-8.2],50,-2)],[5.9, cam([-0.64,1.82,-1.54],[0.75,1.15,-8.2],50,0),'lin']]),
  foc:[0.4,1.15,-8.2], ap:0.0014, sh:[0.4,0,-8], light:SIANG,
  world:{ p:{ ...PANEL } },
  act:[ m({ ...SARA, expr:'bingung', L:'hip', R:'down', facing:q(0.65*n), look:q(n), headTilt:q(7*ring(s,3.6,2,3)) }, [0.2,0,-8.15]),
        m({ ...MIKE, expr:'bangga', L:'hip', R:'fwd', hr:'canS', facing:0.3, look:0.4 }, [1.18,0,-7.8]),
        ...balon('FAKE,\nRIGHT?', [0.25,2.2,-8.2], 0.62, s-3.75, { n:1+Math.floor((s-3.75)/0.2), f:0.8 }) ] }; },
'2A': (f,l,s) => { return {
  cam: K(s, [[5.9, cam([-1.52,1.85,-1.45],[0.7,1.1,-8.3],50,1)],[8.5, cam([-1.24,1.91,-2.19],[0.7,1.1,-8.3],50,0),'lin']]),
  foc:[0.7,1.1,-8.3], ap:0.0014, sh:[0.7,0,-8.2], light:PAGI,
  world:{ p:{ heaterB:{p:[1.75,0,-8.35]} } },
  act:[ m({ ...MIKE, expr:'bingung', L:'cross', R:'cross', ...shiver(s) }, [0.45,0,-8.2]),
        ...(s>6.4?[X('asapB',{},[0.72,1.62+0.1*sin(s*4),-8.1],0.3,{px:700,alpha:0.8})]:[]),
        ...TX('BRRR!', [0.5,2.35,-7.75], 0.64, '#7fd0ff', s-6.2, 0.6),
        ...TX('$$$', [1.8,1.45,-7.80], 0.62, '#d8453a', s-7.4, 0.7) ] }; },
'2B': (f,l,s) => { const u = E(s,9.2,10.5); return {
  cam: K(s, [[8.5, cam([-2.55,3.35,-0.20],[0.6,0.7,-7.6],50,2)],[10.9, cam([-3.37,4.46,1.08],[0.7,0.6,-7.8],50,0),'halus']]),
  foc:[0.5,0.8,-7.6], ap:0.001, sh:[0.5,0,-7.6], light:PAGI,
  world:{ p:{ binB:{p:[-0.75,0,-7.5]}, pileB:{p:[0.95,0,-7.0], s:q(0.35+0.85*u,3)} } },
  act:[ m({ ...MIKE, expr:'fokus', R:'fwd', hr:'canS', L:'down', lean:q(9*dip(s,9.6,5)), facing:0.5, look:0.7 }, [0.15,0,-7.35]),
        m({ ...SARA, expr:'kepo', L:'down', R:'point', facing:0.65, look:0.85 }, [1.85,0,-7.7]),
        ...TX('200 CANS!', [0.9,2.1,-6.85], 0.64, '#ffd23a', s-9.9, 0.7) ] }; },
'3A': (f,l,s) => { const u = E(s,11.2,12.6); return {
  cam: K(s, [[10.9, cam([-1.49,2.11,-0.67],[0.45,1.15,-7.7],50,1)],[12.9, cam([-1.22,2.16,-1.41],[0.45,1.15,-7.7],50,0),'lin']]),
  foc:[0.5,1.2,-7.7], ap:0.0013, sh:[0.4,0,-7.6], light:SIANG,
  world:{ p:{ benchB:{p:[0.35,0,-7.75]}, tubesSilverB:{p:[0.35,0.86,-7.8], s:q(0.25+0.75*u,3)}, binB:{p:[-1.15,0,-7.3]} } },
  act:[ m({ ...MIKE, expr:'fokus', R:'fwd', hr:'canS', L:'fwd', lean:q(7+4*sin(s*5)), cr:q(10+6*sin(s*5)), facing:0.45, look:0.65 }, [-0.12,0,-7.15]),
        ...TX('STACK!', [0.45,2.72,-7.25], 0.62, '#ffffff', s-11.9, 0.55) ] }; },
'3B': (f,l,s) => { const u = E(s,13.6,14.6); return {
  cam: K(s, [[12.9, cam([3.46,2.00,-0.40],[0.5,1.25,-7.8],50,-1)],[16.3, cam([3.18,2.07,-1.14],[0.5,1.25,-7.8],50,0),'lin']]),
  foc:[0.45,1.3,-7.8], ap:0.0013, sh:[0.4,0,-7.7], light:SIANG,
  world:{ p:{ benchB:{p:[0.35,0,-7.75]}, ...(u<0.5?{tubesSilverB:{p:[0.35,0.86,-7.8]}}:{tubesBlackB:{p:[0.35,0.86,-7.8]}}) } },
  act:[ m({ ...MIKE, expr: s<14.6?'fokus':'bangga', R:'fwd', hr:'sprayS', L:'hip', cr:q(8*sin(s*3.4)), facing:-0.35, look:-0.2 }, [1.18,0,-7.2]),
        ...TX('MATTE BLACK!', [0.4,2.72,-7.25], 0.67, '#ffd23a', s-14.5, 0.7),
        ...(s>15.0?[X('nada',{},[-0.15,2.2+0.15*sin(s*3),-7.8],0.3,{px:700})]:[]) ] }; },
'4A': (f,l,s) => { const u = E(s,17.2,18.8); return {
  cam: K(s, [[16.4, cam([-1.67,2.06,-0.56],[2.4,1.3,-8.7],50,1)],[19.8, cam([-1.29,2.12,-1.67],[2.5,1.3,-8.7],50,0),'halus']]),
  foc:[2.7,1.35,-8.8], ap:0.0012, sh:[2.7,0,-8.7], light:SIANG,
  world:{ p:{ panelB:{p:[3.0,0.3,-8.85]}, glassB:{p:[3.0+2.6*(1-u),0.3,-8.68]}, sunB:{p:[5.6,4.6,-11]} } },
  act:[ m({ ...MIKE, expr:'fokus', L:'fwd', R:'fwd', lean:q(6*dip(s,18.6,6)), facing:0.6, look:0.8 }, [1.7,0,-7.9]),
        ...TX('SEALED!', [3.0,2.72,-8.15], 0.64, '#ffffff', s-18.8, 0.6) ] }; },
'4B': (f,l,s) => { return {
  cam: K(s, [[19.8, cam([-0.55,1.50,-0.38],[2.6,1.15,-8.7],50,2)],[21.5, cam([-0.27,1.55,-1.11],[2.6,1.2,-8.7],50,0),'lin']]),
  foc:[3.0,1.2,-8.8], ap:0.0013, sh:[3.0,0,-8.7], light:SIANG,
  world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]} } },
  act:[ m({ ...MIKE, expr:'kepo', L:'hip', R:'point', facing:0.65, look:0.85, nd:q(12+5*sin(s*3)) }, [1.8,0,-7.9]),
        A('aliran',{col:'#5ab0ff',t:q(s,2)},[3.0,0.85,-8.45],{s:0.42,px:800}),
        ...TX('COLD IN', [3.0,0.32,-7.95], 0.59, '#7fd0ff', s-20.3, 0.7) ] }; },
'5A': (f,l,s) => { const t = 23.4; return {
  cam: K(s, [[21.5, cam([-0.79,1.89,0.18],[2.45,1.4,-8.7],50,0)],[t-0.05, cam([-0.60,1.91,-0.38],[2.45,1.4,-8.7],50,1),'halus'],[t+0.14, cam([-0.37,2.00,-1.49],[2.5,1.45,-8.7],49,-2),'snap'],[24.4, cam([-0.28,2.03,-1.76],[2.5,1.45,-8.7],49,0),'lin']]),
  foc:[2.9,1.45,-8.8], ap:0.0013, shake:kick(s,t,0.009), sh:[2.9,0,-8.7], light:SIANG,
  world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]} } },
  act:[ m({ ...MIKE, expr: s<t?'kepo':'bangga', L:'hip', R:'up', facing:0.55, look:0.75, headTilt:q(5*ring(s,t,2,3)) }, [1.75,0,-7.85]),
        m({ ...SARA, expr: s<t?'kepo':'oh', L:'down', R:'eye', facing:0.7, look:0.9 }, [0.8,0,-8.05]),
        A('aliran',{col:'#ff9a3a',t:q(s,2)},[3.0,1.65,-8.45],{s:0.46,px:800}),
        ...TX('120°F!', [2.72,2.72,-8.15], 0.76, '#ffd23a', s-t, 0.85) ] }; },
'5B': (f,l,s) => { const u = E(s,25.2,26.4); return {
  cam: K(s, [[24.4, cam([-1.47,2.32,0.27],[2.6,1.7,-8.8],50,1)],[26.9, cam([-1.10,2.44,-0.66],[2.6,1.75,-8.8],50,0),'lin']]),
  foc:[3.2,2.0,-9.2], ap:0.0011, sh:[3.0,0,-8.7], light:PAGI,
  world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]}, cloudB:{p:[8.6-3.1*u,4.55,-10.6], s:1.25} } },
  act:[ m({ ...MIKE, expr:'bingung', L:'hip', R:'point', facing:0.6, look:0.9, headTilt:q(6*sin(s*2.6)) }, [1.6,0,-7.9]),
        m({ ...SARA, expr:'bingung', L:'hip', R:'hip', facing:0.65, look:0.85 }, [0.6,0,-8.1]),
        ...TX('NO SUN,\nNO HEAT', [1.9,2.72,-8.05], 0.64, '#ffffff', s-25.6, 0.8) ] }; },
'6A': (f,l,s) => { return {
  cam: K(s, [[26.9, cam([-1.92,1.89,-1.18],[1.6,1.2,-8.4],50,-1)],[29.2, cam([-1.64,1.96,-1.92],[1.6,1.2,-8.4],50,0),'lin']]),
  foc:[1.8,1.25,-8.5], ap:0.0013, sh:[1.8,0,-8.5], light:SIANG,
  world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]}, heaterB:{p:[4.35,0,-8.2], r:[0,0.6,0]} } },
  act:[ m({ ...MIKE, expr:'bangga', L:'hip', R:'hip', facing:0.35, look:0.5 }, [1.62,0,-7.95]),
        m({ ...SARA, expr:'nyengir', L:'clap', R:'clap', ck:q(0.5+0.5*sin(s*9)), facing:0.6, look:0.8 }, [0.92,0,-8.2]),
        A('gelombang',{t:q(s,2)},[3.0,1.5,-8.45],{s:0.46,px:800}),
        ...TX('WARM!', [3.0,2.72,-8.15], 0.67, '#ffd23a', s-27.6, 0.7) ] }; },
'6B': (f,l,s) => { const t = 29.6; return {
  cam: K(s, [[29.2, cam([-0.69,1.96,-1.00],[1.9,1.2,-8.4],50,0)],[t+0.15, cam([-0.23,2.05,-2.29],[1.9,1.25,-8.4],49,-2),'snap'],[31.54, cam([-0.04,2.07,-2.66],[1.9,1.25,-8.4],49,0),'lin']]),
  foc:[1.95,1.3,-8.3], ap:0.0014, shake:kick(s,t,0.008), sh:[2,0,-8.5], light:SIANG,
  world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]} } },
  act:[ m({ ...MIKE, expr:'bangga', L:'hip', R:'point', facing:0, look:0, headTilt:q(4*ring(s,t,2,3)) }, [1.9,0,-8.15]),
        m({ ...SARA, expr:'nyengir', L:'down', R:'up', facing:0.55, look:0.75 }, [1.3,0,-8.7]),
        A('gelombang',{t:q(s,2)},[3.0,1.5,-8.45],{s:0.42,px:800}) ] }; },
};
const LAIN = {
  THUMB: () => ({ cam: cam([-0.66,1.97,-1.20],[2.3,1.35,-8.6],50,-2), foc:[2.4,1.3,-8.7], ap:0.0009, hand:0, sh:[2.4,0,-8.6], light:SIANG,
    world:{ p:{ ...PANEL, sunB:{p:[5.6,4.6,-11]} } },
    act:[ m({ ...MIKE, expr:'bangga', na:1, blink:0, L:'hip', R:'point', facing:0.55, look:0.75 }, [1.55,0,-7.7]),
          m({ ...SARA, expr:'oh', na:1, blink:0, L:'hip', R:'eye', facing:0.7, look:0.9 }, [0.55,0,-8.1]),
          A('gelombang',{t:1.2},[3.0,1.5,-8.45],{s:0.5,px:800}) ] }),
  MIKE: potret({ ...MIKE, expr:'bangga', R:'fwd', hr:'canS' }),
  SARA: potret({ ...SARA, expr:'kepo', L:'hip', R:'down' }),
};
export const { SHOTS, shotAt, camAt, dofAt, lightFor, actorsAt, worldAt } = film({ TOTAL, ST, TR, N, lain:LAIN });
