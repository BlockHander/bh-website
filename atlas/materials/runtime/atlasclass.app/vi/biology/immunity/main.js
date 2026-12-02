// Chapter 11: defense against disease, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 5.0 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "các kháng thể gắn vào kháng nguyên";
      case 'path': return `một vi khuẩn → 2^${M.FISSION_N} trong ${M.FISSION.hours} giờ`;
      case 'barrier': return "lông chuyển đẩy chất nhầy về phía họng";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "bẩm sinh: thực bào   thích nghi: tế bào lympho";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} chuỗi nặng + ${M.AB.light} chuỗi nhẹ   ${M.AB.sites} vị trí gắn`;
      case 'clone': { const g = M.cloneGen(c); return `số lần phân chia ${g}   số tế bào ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `ngày ${f(d, 0)}   kháng thể ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `năm ${f(y, 1)}   tế bào T hỗ trợ ${Math.round(M.cd4(y))} trên mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% đã tiêm vaccine: ${M.infectedBy(T, M.townStep(c))} bị nhiễm`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `ngày ${f(d, 0)}   ca mới ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
