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
      case 'plant': return "木質部：水向上   韌皮部：蔗糖運往庫";
      case 'xylem': return `導管分子 ${M.XYL.elements}   流動：只向上`;
      case 'leaf': return `水汽散出：${M.vaporOut(c)}
蒸騰計：${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ 土壤 ${f(M.PATH[0][1], 1)} → 葉 ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
空氣 ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `維管束：${M.STEM.bundles} 個，排成一圈`;
      case 'root': return `${M.rootStep(c)}
根壓 ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "篩管 + 伴胞";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `浴液 ${f(C)} M(${M.tonicity(C)})   細胞 ${M.TON.C0} M
植物細胞 ${M.plantState(c)}，Ψp ${f(M.plantPsiP(c), 0)} kPa
紅細胞 ${f(M.rbcVol(c))} × 體積`; }
      case 'potato': return `在 ${f(M.POT_X0)} M 蔗糖時為等滲`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
