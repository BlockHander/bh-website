// Chapter 2 of Optics: mirrors and reflection, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);
// an image scene's line: s_o, s_i and M, then what kind of image
const image = (scene, c) => { const O = M.optic[scene], so = M.soOf(scene, c), si = M.imageAt(O.f, so), fin = Number.isFinite(si) && Math.abs(si) < 1e4;
  return `s_o ${f(so)} cm   s_i ${fin ? `${f(si)} cm` : ' ∞'}   M ${fin ? f(M.magOf(O.f, so), 2) : ' ∞'}
${M.kindOf(O.f, so)}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'plane': return `berdiri ${M.planeD(t(s, 'plane')).toFixed(0)} cm jauhnya
cermin yang diperlukan ${M.FOOT_HIT}–${M.TOP_HIT} cm: ${M.MIRROR_NEED} cm`;
      case 'caustic': { const h = M.capOf(t(s, 'caustic')); return `sinar tepi pada h ${h.toFixed(1)} cm
memotong pada ${M.crossAt(h).toFixed(2)} cm   F ${M.F.toFixed(2)} cm`; }
      case 'concave': case 'convex': return image(page.scene, t(s, page.scene));
      case 'corner': { const a = M.cornerAngle(t(s, 'corner')); return `α ${a.toFixed(1)}°   ${M.cornerPath(a).hits} pantulan
dibelokkan ${M.turned(a).toFixed(1)}°   360° − 2α = ${M.deviationOf(a).toFixed(1)}°`; }
    }
    return '';
  },
});
