// pemeran.js sodacan-us: soda can + spray can + bill in hand, airflow chevrons, heat waves.
export const aliran = (p, o = {}) => {
  const col = o.col || '#ff9a3a', t = o.t || 0, x = 500;
  for (let i = 0; i < 3; i++) {
    const u = (t * 0.55 + i / 3) % 1, y = 880 - u * 640, a = Math.sin(u * Math.PI);
    p.poly([[x - 90, y], [x, y - 74], [x + 90, y], [x + 90, y + 44], [x, y - 28], [x - 90, y + 44]], col, 8);
    if (a < 0.25) p.ell(x, y, 10, 10, col, 0);
  }
};
export const gelombang = (p, o = {}) => {
  const t = o.t || 0;
  for (let i = -1; i <= 1; i++) {
    const x = 500 + i * 170, q = [];
    for (let j = 0; j <= 10; j++) q.push([x + 34 * Math.sin(t * 6 + j * 0.9 + i), 900 - j * 62]);
    p.stroke(q, 17, '#ffb52e'); p.stroke(q, 8, '#ffe9a8');
  }
};
HOOK.canS = (p, x, y, s, o) => {
  p.poly(rrect(x - 44, y - 96, x + 44, y + 62, 14), '#d8453a', 10);
  p.poly([[x - 44, y - 40], [x + 44, y - 40], [x + 44, y + 6], [x - 44, y + 6]], '#ffffff', 0);
  p.ell(x, y - 96, 44, 13, '#d8dde2', 8);
  p.ell(x, y - 96, 15, 6, '#9aa0a8', 5);
};
HOOK.sprayS = (p, x, y, s, o) => withT(p, x, y, -18 * s, 1, 1, () => {
  p.poly(rrect(x - 42, y - 60, x + 42, y + 110, 16), '#23262e', 10);
  p.poly(rrect(x - 30, y - 104, x + 30, y - 58, 8), '#454b54', 9);
  p.poly([[x - 42, y + 6], [x + 42, y + 6], [x + 42, y + 52], [x - 42, y + 52]], '#ffd23a', 0);
  for (let i = 0; i < 5; i++) p.dot(x + 70 + i * 34, y - 96 + (i % 2) * 22 - 11, 9 + i * 3, 'rgba(35,38,46,.75)', 0);
});
HOOK.billS = (p, x, y, s, o) => withT(p, x, y, 8 * s, 1, 1, () => {
  p.poly(rrect(x - 78, y - 104, x + 78, y + 104, 8), '#fffaf0', 10);
  p.poly([[x - 78, y - 104], [x + 78, y - 104], [x + 78, y - 58], [x - 78, y - 58]], '#d8453a', 0);
  for (let i = 0; i < 4; i++) p.stroke([[x - 54, y - 22 + i * 34], [x + 54 - (i % 2) * 30, y - 22 + i * 34]], 9, '#b9c2d6');
  txt(p, '$', x + 34, y + 78, 64, '#d8453a', 0, 0);
});
FACE.bangga = { eye: ['happy', 'happy'], brow: [-6, -6], mouth: 'grin' };
