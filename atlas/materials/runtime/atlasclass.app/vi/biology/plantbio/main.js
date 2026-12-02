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
      case 'plant': return "mạch gỗ: nước đi lên   mạch rây: sucrose đến nơi sử dụng";
      case 'xylem': return `các thành phần mạch ${M.XYL.elements}   dòng chảy: chỉ đi lên`;
      case 'leaf': return `hơi nước thoát ra: ${M.vaporOut(c)}
đo thoát hơi nước: ${f(M.POTO_RATE)} µL/min`;
      case 'coh': return `Ψ đất ${f(M.PATH[0][1], 1)} → lá ${f(M.PATH[M.PATH.length - 1][1], 1)} MPa
không khí ${f(M.PSI_AIR, 0)} MPa`;
      case 'stem': return `bó mạch: ${M.STEM.bundles}, xếp thành vòng`;
      case 'root': return `${M.rootStep(c)}
áp suất rễ ≈ ${M.ROOT.pressure} MPa`;
      case 'phloem': return "ống rây + tế bào kèm";
      case 'flow': return `${M.flowStep(c)}
Ψp ${sg(M.SRC.psiP, 1)} → ${sg(M.SNK.psiP, 1)} MPa`;
      case 'ton': { const C = M.bathC(c); return `dung dịch ${f(C)} M (${M.tonicity(C)})   tế bào ${M.TON.C0} M
tế bào thực vật ${M.plantState(c)}, Ψp ${f(M.plantPsiP(c), 0)} kPa
hồng cầu ${f(M.rbcVol(c))} × thể tích`; }
      case 'potato': return `đẳng trương ở ${f(M.POT_X0)} M sucrose`;
      case 'osm': return `Ψs ${f(M.OSM_PSIS, 0)}   Ψp ${sg(M.osmPsiP(c))}   Ψ ${sg(M.osmPsi(c))} kPa`;
      default: return '';
    }
  },
});
