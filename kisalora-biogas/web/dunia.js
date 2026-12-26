// dunia.js biogas: gang kampung + ruangan dapur (x=60), properti khusus cerita.
import * as THREE from './lib/three.module.js';
import { alat, muatTekstur } from './dunia-alat.js';
import { kampung, ruangan } from './dunia-set.js';
export { muatTekstur };
export function bangun(scene) {
  const A = alat(scene);
  kampung(A, { jalan: 'tanah' }); ruangan(A, { x: 60, cat: '#f2e3c2' });
  properti(A);
  return A.selesai();
}
function properti(A) {
  const { S, baja, add, bx, cy, sp, tor, gab, pr, gunduk } = A;
  // lubang galian: cakram gelap + bibir tanah
  { const g = pr('lubangB');
    add(cy(0.85, 0.7, 0.1, 28), S('tanah', '#4a3423', 1), 0, 0.02, 0, g);
    add(tor(0.85, 0.13), S('tanah', '#8a6544', 1), 0, 0.05, 0, g, [Math.PI / 2, 0, 0]);
    gab(g); }
  { const g = pr('gundukanB'); gunduk(0, 0, 0.8, 0.5, 1.1, 4, g); gab(g); }
  // kubah digester beton + pipa masuk + tutup
  { const g = pr('kubahB');
    add(sp(0.95), S('beton', '#d9d2c2', 0.9), 0, -0.25, 0, g);
    add(cy(1.0, 1.05, 0.22, 28), S('beton', '#c4bba6', 0.95), 0, 0.1, 0, g);
    add(cy(0.16, 0.2, 0.55, 16), S('beton', '#cfc6b0', 0.9), -0.95, 0.28, 0.35, g, [0, 0, 0.5]);
    add(cy(0.2, 0.2, 0.07, 16), baja('#5a6068'), -1.08, 0.55, 0.35, g, [0, 0, 0.5]);
    add(cy(0.045, 0.045, 0.5, 10), baja('#3f7fbf'), 0.25, 0.85, 0, g);
    gab(g); }
  // pipa gas biru memanjang x (skala x dianimasikan dari story)
  { const g = pr('pipaB');
    add(cy(0.04, 0.04, 3.4, 10), baja('#3f7fbf'), 1.7, 0, 0, g, [0, 0, Math.PI / 2]);
    gab(g); }
  // meja dapur + kompor + panci
  { const g = pr('komporB');
    add(bx(1.5, 0.08, 0.7, 1.2, 0.02), S('kayu', '#c99a68', 0.8), 0, 0.78, 0, g);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(bx(0.07, 0.78, 0.07, 1), S('kayu', '#a87c50', 0.85), a * 0.66, 0.39, b * 0.28, g);
    add(bx(0.62, 0.14, 0.5, 1, 0.02), baja('#454b54'), -0.2, 0.89, 0, g);
    add(cy(0.16, 0.18, 0.05, 20), baja('#22262c'), -0.2, 0.98, 0, g);
    add(cy(0.24, 0.2, 0.26, 24), baja('#c8ccd2'), -0.2, 1.14, 0, g);
    add(cy(0.25, 0.25, 0.04, 24), baja('#9aa0a8'), -0.2, 1.29, 0, g);
    add(sp(0.045), baja('#33383f'), -0.2, 1.35, 0, g);
    add(cy(0.035, 0.035, 0.9, 8), baja('#3f7fbf'), 0.55, 0.45, -0.2, g);
    gab(g); }
  // tabung gas melon hijau
  { const g = pr('tabungB');
    add(cy(0.17, 0.19, 0.52, 20), S('', '#3fae4a', 0.45), 0, 0.3, 0, g);
    add(sp(0.17), S('', '#3fae4a', 0.45), 0, 0.56, 0, g);
    add(cy(0.05, 0.05, 0.1, 10), baja('#8d949e'), 0, 0.74, 0, g);
    gab(g); }
  // ember sampah dapur
  { const g = pr('emberB');
    add(cy(0.24, 0.18, 0.36, 18), S('', '#e8b13a', 0.6), 0, 0.18, 0, g);
    add(cy(0.22, 0.22, 0.05, 18), S('tanah', '#7a9a4a', 1), 0, 0.37, 0, g);
    gab(g); }
}
