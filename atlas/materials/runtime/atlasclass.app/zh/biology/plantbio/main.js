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
      case 'plant': return "木质部：水向上   韧皮部：蔗糖运往库";
      case 'xylem': return `导管分子 ${M.XYL.elements}   流动：只向上`;
      case 'leaf': return `水汽散出:${M.vaporOut(c)}
蒸腾计:${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ 土壤 ${f(M.PATH[0][1], 1)} → 叶 ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
空气 ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `维管束:${M.STEM.bundles} 个，排成一圈`;
      case 'root': return `${M.rootStep(c)}
根压 ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "筛管 + 伴胞";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `浴液 ${f(C)} M(${M.tonicity(C)})   细胞 ${M.TON.C0} M
植物细胞 ${M.plantState(c)},Ψp ${f(M.plantPsiP(c), 0)} kPa
红细胞 ${f(M.rbcVol(c))} × 体积`; }
      case 'potato': return `在 ${f(M.POT_X0)} M 蔗糖时为等渗`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
