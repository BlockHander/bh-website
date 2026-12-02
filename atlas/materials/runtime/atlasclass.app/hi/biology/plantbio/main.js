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
      case 'plant': return "जाइलम: जल ऊपर   फ्लोएम: सुक्रोज़ सिंक की ओर";
      case 'xylem': return `वाहिका अवयव ${M.XYL.elements}   प्रवाह: केवल ऊपर`;
      case 'leaf': return `जलवाष्प बाहर: ${M.vaporOut(c)}
पोटोमीटर: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ मिट्टी ${f(M.PATH[0][1], 1)} → पत्ती ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
हवा ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `संवहन बंडल: ${M.STEM.bundles}, एक वलय में`;
      case 'root': return `${M.rootStep(c)}
मूल दाब ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "चालनी नलिका + सहचर कोशिका";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `स्नान ${f(C)} M (${M.tonicity(C)})   कोशिकाएँ ${M.TON.C0} M
पादप कोशिका ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
लाल कोशिका ${f(M.rbcVol(c))} × आयतन`; }
      case 'potato': return `${f(M.POT_X0)} M सुक्रोज़ पर समपरासरी`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
