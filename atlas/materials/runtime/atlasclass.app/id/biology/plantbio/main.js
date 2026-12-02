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
      case 'plant': return "xilem: air naik   floem: sukrosa ke penampung";
      case 'xylem': return `elemen pembuluh ${M.XYL.elements}   aliran: hanya ke atas`;
      case 'leaf': return `uap air keluar: ${M.vaporOut(c)}
potometer: ${f(M.POTO_RATE)} µL/menit`;
      case 'coh': return `Ψ tanah ${f(M.PATH[0][1], 1)} → daun ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
udara ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `berkas pembuluh: ${M.STEM.bundles}, dalam cincin`;
      case 'root': return `${M.rootStep(c)}
tekanan akar ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "pembuluh tapis + sel pengiring";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `rendaman ${f(C)} M (${M.tonicity(C)})   sel ${M.TON.C0} M
sel tumbuhan ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
sel darah merah ${f(M.rbcVol(c))} × volume`; }
      case 'potato': return `isotonik pada sukrosa ${f(M.POT_X0)} M`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
