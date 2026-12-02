// Chapter 1 of Materials Science: atoms and crystals, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'fcc': return `copper: FCC, a = ${M.edge('fcc', M.METALS[0][2]).toFixed(4)} nm\n4 atoms per cell, APF ${f(M.APF('fcc'))}`;
      case 'bond': { const r = M.bondR(M.U(s, 'bond')); return `r = ${r.toFixed(3)} nm   E = ${f(M.Epair(r))} eV\n${M.Fpair(r) > 0 ? 'repulsion wins' : 'attraction wins'}`; }
      case 'cells': return `atoms per cell: SC ${M.CELLS.sc.n}, BCC ${M.CELLS.bcc.n}, FCC ${M.CELLS.fcc.n}\nneighbors: ${M.CELLS.sc.cn}, ${M.CELLS.bcc.cn}, ${M.CELLS.fcc.cn}`;
      case 'packing': return `APF: BCC ${f(M.APF('bcc'))}   FCC ${f(M.APF('fcc'))}\na = 4R/√3   a = 2R√2`;
      case 'block': return `ρ = nA/(V_C N_A)\ncopper: ${f(M.density('fcc', M.METALS[0][2], M.METALS[0][3]))} g/cm³ predicted, ${M.METALS[0][4]} measured`;
      case 'stack': { const n = M.stackAt(M.U(s, 'stack')).filter(x => x > 0.99).length; return `layers down: ${n} of 4\nAPF ${f(M.HCP_APF)} both ways`; }
      case 'miller': { const k = M.planeAt(M.U(s, 'miller')).k; return `plane ${M.PLANES[k][0]}\ndirection ${k < 3 ? M.DIRS[k][0] : '[2̄21]'}`; }
      case 'bragg': { const th = M.braggTh(M.U(s, 'bragg')); return `θ = ${th.toFixed(1)}°   2d sin θ = ${M.pathDiff(th).toFixed(2)} λ\n${Math.abs(M.pathDiff(th) - 1) < 0.04 ? 'in phase: a peak' : 'out of phase'}`; }
      case 'grains': return `${M.GRAINS} grains growing from nuclei\nglass: no long-range order`;
    }
    return '';
  },
});
