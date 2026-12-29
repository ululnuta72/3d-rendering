// dunia.js sodacan-us: US suburb yard + shed (south wall at z=-9), custom props.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './dunia-alat.js';
export { muatTekstur };
export function bangun(scene) {
  const A = alat(scene);
  const { PI, S, baja, kaca, G, add, bx, cy, sp, prof, gab, pl, papan, lantai, pohon, semak, rumput, jendela, pr, rnd } = A;
  lantai(-40, 40, -60, 30, S('rumput', '#9fbf7a', 1, { ns: 1.2 }), 2.6, -0.03);
  lantai(-3.4, -0.6, -14, 16, S('beton', '#d8d4cc', 0.95, { ns: 1.2 }), 2.4, 0.0);
  lantai(-14, 14, 6.5, 8.1, S('beton', '#e2ded4', 0.95), 2.4, 0.0);
  lantai(-14, 14, 8.1, 13, S('aspal', '#5a5e66', 0.95, { ns: 1.3 }), 2.6, -0.01);
  for (const [x, z, r] of [[-2.2, -5.5, 1.1], [3.6, -6.2, 0.9], [0.4, -3.4, 0.7], [-4.6, -8.6, 1.3], [5.2, -10.5, 1.2], [2.2, 1.5, 0.8]])
    add(cy(r, r * 1.08, 0.05, 22), S('', '#f4f8fc', 0.85), x, 0.02, z);
  { const g = G(-6.4, 0, -13); const wl = S('plester', '#f2e4c8', 0.92, { ns: 0.9 }), gt = S('genteng', '#8a5a4a', 0.9, { ns: 1.2 });
    add(bx(6.4, 3.4, 5, 3), wl, 0, 1.7, -2.5, g);
    add(prof([[-5, 3.4], [0, 3.4], [-2.5, 5.0]], 6.3, 0, [], 3), wl, 0, 0, 0, g);
    for (const s of [-1, 1]) add(bx(7.2, 0.12, 3.1, 1.7), gt, 0, 4.15, -2.5 + s * 1.32, g, [s * 0.55, 0, 0]);
    add(bx(0.5, 1.4, 0.5, 2), S('beton', '#b08a78', 0.9), 1.9, 4.9, -2.6, g);
    jendela(g, -1.7, 1.9, 0.02, 1.3, 1.2); jendela(g, 1.7, 1.9, 0.02, 1.3, 1.2);
    add(bx(1.0, 2.2, 0.08, 1.2), S('kayu', '#3f6f8f', 0.7), 0, 1.1, 0.03, g);
    add(sp(0.04, 10), baja('#e8c050'), 0.36, 1.05, 0.1, g); gab(g); }
  { const g = G(8.6, 0, -16); const wl = S('plester', '#d8e2ea', 0.92, { ns: 0.9 }), gt = S('genteng', '#5a6068', 0.9, { ns: 1.2 });
    add(bx(6, 3.2, 5, 3), wl, 0, 1.6, -2.5, g);
    for (const s of [-1, 1]) add(bx(6.8, 0.12, 3.0, 1.7), gt, 0, 3.95, -2.5 + s * 1.28, g, [s * 0.55, 0, 0]);
    jendela(g, -1.5, 1.8, 0.02, 1.2, 1.1); jendela(g, 1.5, 1.8, 0.02, 1.2, 1.1); gab(g); }
  { const g = G(1.7, 0, -9); const wl = S('kayu', '#b8c8d4', 0.85, { ns: 1.1 }), gt = S('genteng', '#6a4a3a', 0.9, { ns: 1.2 });
    add(bx(4.8, 2.9, 3.2, 3), wl, 0, 1.45, -1.6, g);
    add(prof([[-3.2, 2.9], [0, 2.9], [-1.6, 3.85]], 4.7, 0, [], 3), wl, 0, 0, 0, g);
    for (const s of [-1, 1]) add(bx(5.5, 0.1, 2.05, 1.7), gt, 0, 3.32, -1.6 + s * 0.86, g, [s * 0.52, 0, 0]);
    add(bx(5.5, 0.14, 0.3, 1.4), S('', '#f4f8fc', 0.85), 0, 3.82, -1.6, g);
    for (let i = 0; i < 7; i++) add(bx(4.82, 0.03, 0.02), S('kayu', '#9fb4c4', 0.9), 0, 0.35 + i * 0.4, 0.01, g);
    add(bx(0.98, 2.05, 0.07, 1.2), S('kayu', '#e8eef2', 0.8), -1.55, 1.03, 0.03, g);
    add(bx(0.8, 1.85, 0.05, 1.1), S('kayu', '#7a9ab0', 0.8), -1.55, 1.0, 0.06, g);
    add(sp(0.04, 10), baja('#33383f'), -1.22, 1.0, 0.12, g);
    jendela(g, -0.35, 1.95, 0.02, 0.85, 0.8);
    gab(g); }
  { const fm = S('kayu', '#f2f0e8', 0.85);
    const fence = (x0, z0, x1, z1) => { const g = G(0, 0, 0); const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.24);
      for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n;
        add(bx(0.13, 0.95, 0.03, 1), fm, x, 0.48, z, g, [0, Math.atan2(x1 - x0, z1 - z0) + PI / 2, 0]); }
      gab(g); };
    fence(-7.5, -12.6, 7.5, -12.6); fence(-7.5, -12.6, -7.5, 4); fence(7.5, -12.6, 7.5, 4); }
  { const g = G(-3.1, 0, 5.6); add(bx(0.09, 1.05, 0.09, 1), S('kayu', '#8a6a4c', 0.85), 0, 0.52, 0, g);
    add(bx(0.34, 0.26, 0.55, 1.2, 0.04), baja('#3a4a5a'), 0, 1.16, 0, g);
    add(bx(0.05, 0.3, 0.05, 1), S('', '#d8453a', 0.6), 0.2, 1.3, 0.18, g, [0, 0, -0.5]); gab(g); }
  pohon(-5.2, -6.5, 1.05, 4); pohon(6.4, -8.2, 0.95, 7); pohon(-8.6, -11, 1.25, 2); pohon(9.8, -12, 1.15, 9);
  semak(-3.9, -9.6, 0.9, 3); semak(5.6, -9.8, 0.85, 6); semak(-1.2, -11.8, 1.0, 8);
  { const L = []; for (let i = 0; i < 110; i++) L.push([(rnd(i) - 0.5) * 15, -12 + rnd(i, 2) * 17, 0.12 + rnd(i, 3) * 0.2]); rumput(L); }
  properti(A);
  return A.selesai();
}
function properti(A) {
  const { THREE, PI, S, baja, kaca, add, bx, cy, sp, tor, gab, pl, papan, pr } = A;
  const can = (g, x, y, z, col, r = 0) => { add(cy(0.055, 0.055, 0.16, 14), baja(col), x, y, z, g, r ? [PI / 2, 0, r] : [0, 0, 0]);
    add(cy(0.048, 0.048, 0.012, 14), baja('#d8dde2'), x, y + (r ? 0 : 0.086), z + (r ? 0.086 : 0), g, r ? [PI / 2, 0, 0] : [0, 0, 0]); };
  { const g = pr('binB'); add(bx(0.62, 0.72, 0.48, 1.2, 0.03), S('', '#2f6fb8', 0.55), 0, 0.36, 0, g);
    add(bx(0.66, 0.07, 0.52, 1.2, 0.02), S('', '#265a94', 0.55), 0, 0.74, 0, g);
    add(pl(0.4, 0.3), papan('CANS', 320, 240, '#ffffff', '#2f6fb8', 120), 0, 0.42, 0.245, g);
    const cols = ['#d8453a', '#3f8fd0', '#e8b13a', '#3fae6a', '#c8ccd2'];
    for (let i = 0; i < 14; i++) can(g, -0.22 + (i % 5) * 0.11, 0.82 + Math.floor(i / 5) * 0.05, -0.13 + (i % 3) * 0.12, cols[i % 5], i % 4 === 0 ? 1 : 0);
    gab(g); }
  { const g = pr('pileB'); const cols = ['#d8453a', '#3f8fd0', '#e8b13a', '#3fae6a', '#c8ccd2', '#e8743a'];
    for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.12 + (i % 7) * 0.07;
      can(g, Math.cos(a) * r, 0.06 + Math.floor(i / 8) * 0.11, Math.sin(a) * r * 0.8, cols[i % 6], i % 3 === 0 ? 1 : 0); }
    gab(g); }
  { const g = pr('benchB'); add(bx(1.9, 0.08, 0.75, 1.2, 0.02), S('kayu', '#c99a68', 0.8), 0, 0.82, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.08, 0.82, 0.08, 1), S('kayu', '#a87c50', 0.85), a * 0.85, 0.41, b * 0.3, g);
    add(bx(1.7, 0.05, 0.6, 1.1), S('kayu', '#b88a5c', 0.85), 0, 0.25, 0, g); gab(g); }
  const tubes = (name, col, band) => { const g = pr(name);
    for (let t = 0; t < 5; t++) { const x = -0.56 + t * 0.28;
      add(cy(0.105, 0.105, 1.72, 18), baja(col), x, 0.86, 0, g);
      for (let i = 1; i < 7; i++) add(tor(0.106, 0.012), baja(band), x, i * 0.245, 0, g, [PI / 2, 0, 0]); }
    gab(g); };
  tubes('tubesSilverB', '#c8ccd2', '#9aa0a8');
  tubes('tubesBlackB', '#1c1e24', '#33363e');
  { const g = pr('panelB');
    add(bx(1.62, 2.14, 0.14, 1.2, 0.02), S('kayu', '#6a4a34', 0.8), 0, 1.07, -0.05, g);
    for (let t = 0; t < 5; t++) { const x = -0.56 + t * 0.28;
      add(cy(0.105, 0.105, 1.86, 18), baja('#16181e'), x, 1.07, 0.05, g);
      for (let i = 1; i < 8; i++) add(tor(0.106, 0.012), baja('#2c2f38'), x, 0.18 + i * 0.23, 0.05, g, [PI / 2, 0, 0]); }
    for (const s of [-1, 1]) { add(bx(0.1, 2.14, 0.2, 1.1), S('kayu', '#8a6248', 0.8), s * 0.81, 1.07, 0.02, g);
      add(bx(1.72, 0.1, 0.2, 1.1), S('kayu', '#8a6248', 0.8), 0, 1.07 + s * 1.07, 0.02, g); }
    add(bx(0.5, 0.16, 0.1, 1.1), baja('#454b54'), 0, 0.1, 0.1, g);
    add(bx(0.5, 0.16, 0.1, 1.1), baja('#454b54'), 0, 2.04, 0.1, g);
    gab(g); }
  { const g = pr('glassB'); add(bx(1.56, 2.08, 0.025, 1, 0.005), new THREE.MeshStandardMaterial({ color: '#bfe0f2', transparent: true, opacity: 0.08, roughness: 0.08 }), 0, 1.07, 0, g);
    add(bx(0.16, 2.08, 0.01), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.14, roughness: 0.1 }), -0.4, 1.07, 0.02, g, [0, 0, 0.18]);
    gab(g); }
  { const g = pr('cloudB'); const cm = S('', '#eef2f6', 0.95);
    for (const [x, y, r] of [[0, 0, 0.85], [-0.8, -0.12, 0.6], [0.8, -0.1, 0.65], [-0.35, 0.32, 0.62], [0.42, 0.3, 0.58]])
      add(sp(r, 20), cm, x, y, 0, g);
    gab(g); }
  { const g = pr('sunB'); const sm = new THREE.MeshStandardMaterial({ color: '#ffd23a', emissive: '#ffb52e', emissiveIntensity: 1.6, roughness: 0.4 });
    add(sp(0.55, 24), sm, 0, 0, 0, g);
    for (let i = 0; i < 8; i++) { const a = i * PI / 4;
      add(bx(0.09, 0.42, 0.09, 1), sm, Math.cos(a) * 0.82, Math.sin(a) * 0.82, 0, g, [0, 0, a - PI / 2]); }
    gab(g); }
  { const g = pr('heaterB'); add(bx(0.5, 0.62, 0.34, 1.2, 0.04), baja('#e8e2d6'), 0, 0.36, 0, g);
    for (let i = 0; i < 4; i++) add(bx(0.4, 0.045, 0.02), baja('#d86a3a'), 0, 0.18 + i * 0.13, 0.18, g);
    add(bx(0.56, 0.06, 0.4, 1.1), baja('#454b54'), 0, 0.03, 0, g); gab(g); }
}
