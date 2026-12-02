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
      case 'plant': return "xilema: água para cima   floema: sacarose para os drenos";
      case 'xylem': return `elementos de vaso ${M.XYL.elements}   fluxo: só para cima`;
      case 'leaf': return `vapor de água saindo: ${M.vaporOut(c)}
potômetro: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ solo ${f(M.PATH[0][1], 1)} → folha ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
ar ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `feixes vasculares: ${M.STEM.bundles}, em anel`;
      case 'root': return `${M.rootStep(c)}
pressão radicular ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "tubo crivado + célula companheira";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `banho ${f(C)} M (${M.tonicity(C)})   células ${M.TON.C0} M
célula vegetal ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
hemácia ${f(M.rbcVol(c))} × volume`; }
      case 'potato': return `isotônico em ${f(M.POT_X0)} M de sacarose`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
