// Chapter 6 of Optics: diffraction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const ang = v => (Number.isNaN(v) ? 'none' : `${v.toFixed(1)}°`);

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'huygens': { const a = M.gapOf(t(s, 'huygens')); return `gap ${a.toFixed(1)} λ\nfirst dark at ${M.spreadOf(a).toFixed(1)}°`; }
      case 'single': { const a = M.slitA(t(s, 'single')); return `slit ${a.toFixed(3)} mm\ncentral fringe ${M.centralWidth(a).toFixed(1)} mm wide`; }
      case 'airy': { const k = M.sepOf(t(s, 'airy')); return `separation ${k.toFixed(2)} × 1.22 λ/D\n${k >= 1 ? 'resolved' : 'one blur'}`; }
      case 'grating': { const n = M.gratingLines(t(s, 'grating')); return `${n.toFixed(0)} lines/mm   first order\nblue ${ang(M.orderAngle(1, 450, n))}   green ${ang(M.orderAngle(1, 532, n))}   red ${ang(M.orderAngle(1, 650, n))}`; }
      case 'bragg': { const th = M.braggTheta(t(s, 'bragg')); const p = M.braggPath(th); return `θ ${th.toFixed(1)}°   2d sin θ = ${p.toFixed(2)} λ\n${Math.abs(p - Math.round(p)) < 0.06 ? 'bright reflection' : 'dark'}`; }
    }
    return '';
  },
});
