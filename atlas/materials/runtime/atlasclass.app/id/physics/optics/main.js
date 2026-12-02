// Chapter 2: geometric optics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);
// an image scene's line: s_o, s_i and |M|, then what kind of image
const image = (scene, c) => { const O = M.optic[scene], so = M.soOf(scene, c), si = M.imageAt(O.f, so), fin = Number.isFinite(si) && Math.abs(si) < 1e4;
  return `s_o ${f(so)} cm   s_i ${fin ? `${f(si)} cm` : ' ∞'}   |M| ${fin ? f(Math.abs(si / so), 2) : ' ∞'}
${M.kindOf(O.f, so)}`; };

startBook({
  no: 2, PAGES, PLATES,
  lookKeys: [],
  buildWorld,
  // the still moment: each object held at its third stop, the angles part-way through their sweeps
  state: (c, reduced) => ({ c: reduced ? M.STILL : c }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'refl': { const a = M.reflTheta(c); return `θi ${f(a)}°   θr ${f(a)}°`; }
      case 'plane': { const so = M.planeSo(c); return `s_o ${f(so)} cm   s_i ${f(-so)} cm
|M| ${f(1, 2)}   maya, tegak`; }
      case 'concave': case 'convex': case 'conv': case 'div': return image(page.scene, c);
      case 'snell': { const a = M.snellTheta(c), b = M.snellOut(M.SNELL.n1, M.SNELL.n2, a); return `θ₁ ${f(a)}°   θ₂ ${f(b)}°
n₁ sin θ₁ = n₂ sin θ₂ = ${f(M.SNELL.n1 * M.sind(a), 3)}`; }
      case 'tir': { const a = M.tirTheta(c), b = M.snellOut(M.N_GLASS, M.N_AIR, a); return `θ₁ ${f(a)}°   θc ${f(M.CRIT)}°
${Number.isFinite(b) ? `dibiaskan pada ${f(b).trim()}°` : "dipantulkan sempurna secara internal"}`; }
      default: return '';
    }
  },
});
