// pemeran.js biogas: api biru kompor + ember di tangan.
export const apiBiru = (p, o = {}) => {
  const k = o.k ?? 1, x = 500, y = 975;
  for (let i = -2; i <= 2; i++) {
    const h = (150 - Math.abs(i) * 26) * k * (1 + 0.08 * Math.sin((o.t || 0) * 13 + i * 2));
    const q = [...curve([x + i * 62 - 34, y], [x + i * 62 - 20, y - h * 0.6], [x + i * 62, y - h], 8),
               ...curve([x + i * 62, y - h], [x + i * 62 + 20, y - h * 0.6], [x + i * 62 + 34, y], 8)];
    p.poly(q, i === 0 ? '#7fd0ff' : '#2f8fff', 7);
  }
  p.ell(x, y - 8, 150, 26, '#bfe9ff', 6);
};
HOOK.emberS = (p, x, y, s, o) => {
  p.stroke(curve([x - 62, y + 66], [x, y - 26], [x + 62, y + 66], 12), 10, '#6a7078');
  const q = [[x - 68, y + 62], [x + 68, y + 62], [x + 52, y + 196], [x - 52, y + 196]];
  p.gradFill(q, '#f2bc3e', mul('#f2bc3e', [0.62, 0.6, 0.72]), DEF_LIGHT);
  p.poly([...ellPts(x, y + 62, 68, 20, 180, 360), [x + 68, y + 74], [x - 68, y + 74]], '#8fbf5a', 8);
  p.poly(q, null, 11);
};
FACE.bangga = { eye: ['happy', 'happy'], brow: [-6, -6], mouth: 'grin' };
