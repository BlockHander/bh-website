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
      case 'plant': return "xilema: el agua sube   floema: sacarosa hacia los sumideros";
      case 'xylem': return `elementos de vaso ${M.XYL.elements}   flujo: solo hacia arriba`;
      case 'leaf': return `sale vapor de agua: ${M.vaporOut(c)}
potómetro: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ suelo ${f(M.PATH[0][1], 1)} → hoja ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
aire ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `haces vasculares: ${M.STEM.bundles}, en anillo`;
      case 'root': return `${M.rootStep(c)}
presión radicular ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "tubo criboso + célula acompañante";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `baño ${f(C)} M (${M.tonicity(C)})   células ${M.TON.C0} M
célula vegetal ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
glóbulo rojo ${f(M.rbcVol(c))} × volumen`; }
      case 'potato': return `isotónico a ${f(M.POT_X0)} M de sacarosa`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
