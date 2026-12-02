// Chapter 10: plant transport and water potential, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 0) => (x > 5e-4 ? '+' : '') + f(x, n);

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 3.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plant': return 'xylem: water up   phloem: sucrose to the sinks';
      case 'xylem': return `vessel elements ${M.XYL.elements}   flow: up only`;
      case 'leaf': return `water vapor out: ${M.vaporOut(c)}\npotometer: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ soil ${f(M.PATH[0][1], 1)} → leaf ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa\nair ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `vascular bundles: ${M.STEM.bundles}, in a ring`;
      case 'root': return `${M.rootStep(c)}\nroot pressure ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return 'sieve tube + companion cell';
      case 'flow': return `${M.flowStep(c)}\nΨp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `bath ${f(C)} M (${M.tonicity(C)})   cells ${M.TON.C0} M\nplant cell ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa\nred cell ${f(M.rbcVol(c))} × volume`; }
      case 'potato': return `isotonic at ${f(M.POT_X0)} M sucrose`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
