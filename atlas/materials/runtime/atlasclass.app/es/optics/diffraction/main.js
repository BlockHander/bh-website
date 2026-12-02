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
      case 'huygens': { const a = M.gapOf(t(s, 'huygens')); return `abertura ${a.toFixed(1)} λ
primer mínimo en ${M.spreadOf(a).toFixed(1)}°`; }
      case 'single': { const a = M.slitA(t(s, 'single')); return `rendija ${a.toFixed(3)} mm
franja central de ${M.centralWidth(a).toFixed(1)} mm de ancho`; }
      case 'airy': { const k = M.sepOf(t(s, 'airy')); return `separación ${k.toFixed(2)} × 1.22 λ/D
${k >= 1 ? 'resolved' : "una sola mancha"}`; }
      case 'grating': { const n = M.gratingLines(t(s, 'grating')); return `${n.toFixed(0)} líneas/mm   primer orden
azul ${ang(M.orderAngle(1, 450, n))}   verde ${ang(M.orderAngle(1, 532, n))}   rojo ${ang(M.orderAngle(1, 650, n))}`; }
      case 'bragg': { const th = M.braggTheta(t(s, 'bragg')); const p = M.braggPath(th); return `θ ${th.toFixed(1)}°   2d sen θ = ${p.toFixed(2)} λ
${Math.abs(p - Math.round(p)) < 0.06 ? "reflexión brillante" : 'dark'}`; }
    }
    return '';
  },
});
