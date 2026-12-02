// Chapter 1: looking at cells, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the arrow on a red blood cell, the two points at the Rayleigh distance
  state: (clock, reduced) => ({ c: reduced ? 4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'scale': { const t = M.THINGS[M.thingAt(c)]; return `${t.name.replace(/<[^>]+>/g, '')}: ${M.fmtSize(t.size)}
log₁₀ kích thước ${f(Math.log10(t.size), 1)}`; }
      case 'res': { const s = M.sepAt(c); return `khoảng cách ${f(s)} × ${f(M.D_LIMIT * 1e9, 0)} nm = ${f(s * M.D_LIMIT * 1e9, 0)} nm
độ trũng ${f(M.dip(s) * 100, 0)}%   ${s >= 1 ? 'resolved' : "chưa phân giải được"}`; }
      case 'fluor': return `vào ${M.FLUOR.ex} nm, ${f(M.eV(M.FLUOR.ex))} eV
ra ${M.FLUOR.em} nm, ${f(M.eV(M.FLUOR.em))} eV`;
      case 'em': return `${M.EM.kV} kV   λ = ${f(M.L100 * 1e12)} pm
độ phân giải ≈ ${f(M.EM_RES * 1e9, 1)} nm`;
      case 'spin': { const s = M.STEPS[M.stepAt(c)]; return `${s.g.toLocaleString('en-US')} × g, ${s.time}
cặn: ${s.pellet}`; }
    }
    return '';
  },
});
