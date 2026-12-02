// Chapter 3 of Optics: refraction and lenses, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);
const image = (scene, c) => { const O = M.optic[scene], so = M.soOf(scene, c), si = M.imageAt(O.f, so), fin = Number.isFinite(si) && Math.abs(si) < 1e4;
  return `s_o ${f(so)} cm   s_i ${fin ? `${f(si)} cm` : ' ∞'}   M ${fin ? f(M.magOf(O.f, so), 2) : ' ∞'}
${M.kindOf(O.f, so)}`; };

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'surface': { const so = M.surfSo(t(s, 'surface')); return `s_o ${f(so)} cm   s_i ${f(M.surfImage(so))} cm
n₁/s_o + n₂/s_i = ${((M.SURF.n2 - M.SURF.n1) / M.SURF.R).toFixed(3)} /cm`; }
      case 'lensmaker': { const R = M.lmR(t(s, 'lensmaker')), fl = M.lensmaker(M.LM.n, R, -R); return `R ${f(R)} cm   f ${f(fl)} cm
P ${f(M.power(fl), 1)} D`; }
      case 'conv': case 'div': return image(page.scene, t(s, page.scene));
      case 'pair': { const d = M.pairD(t(s, 'pair')), r = M.pairImage(d); return `lensa 2 pada ${f(d)} cm   s_o2 ${f(r.so2)} cm
bayangan akhir pada ${f(r.x2)} cm   M ${f(r.m, 2)}`; }
    }
    return '';
  },
});
