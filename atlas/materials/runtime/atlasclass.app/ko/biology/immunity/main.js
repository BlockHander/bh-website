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
      case 'open': return "항원에 결합하는 항체";
      case 'path': return `세균 한 마리 → ${M.FISSION.hours} h 후 2^${M.FISSION_N}`;
      case 'barrier': return "섬모가 점액을 목구멍 쪽으로 쓸어 보냅니다";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "선천 면역: 식세포   적응 면역: 림프구";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `중쇄 ${M.AB.heavy}개 + 경쇄 ${M.AB.light}개   결합 부위 ${M.AB.sites}개`;
      case 'clone': { const g = M.cloneGen(c); return `분열 ${g}   세포 ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `${f(d, 0)}일째   항체 ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `${f(y, 1)}년째   보조 T 세포 mm³당 ${Math.round(M.cd4(y))}`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% 접종: ${M.infectedBy(T, M.townStep(c))} 감염`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `${f(d, 0)}일째   신규 환자 ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
