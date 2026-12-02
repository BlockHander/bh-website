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
      case 'plant': return "xilem: air ke atas   floem: sukrosa ke sink";
      case 'xylem': return `unsur salur ${M.XYL.elements}   aliran: ke atas sahaja`;
      case 'leaf': return `wap air keluar: ${M.vaporOut(c)}
potometer: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ tanah ${f(M.PATH[0][1], 1)} → daun ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
udara ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `berkas vaskular: ${M.STEM.bundles}, dalam bentuk cincin`;
      case 'root': return `${M.rootStep(c)}
tekanan akar ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "tiub tapis + sel rakan";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `rendaman ${f(C)} M (${M.tonicity(C)})   sel ${M.TON.C0} M
sel tumbuhan ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
sel darah merah ${f(M.rbcVol(c))} × isi padu`; }
      case 'potato': return `isotonik pada ${f(M.POT_X0)} M sukrosa`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
