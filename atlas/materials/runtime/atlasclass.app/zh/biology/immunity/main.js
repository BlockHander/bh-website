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
      case 'open': return "抗体与抗原结合";
      case 'path': return `一个细菌 → ${M.FISSION.hours} h 内变为 2^${M.FISSION_N} 个`;
      case 'barrier': return "纤毛把黏液扫向咽喉";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "先天免疫：吞噬细胞   适应性免疫：淋巴细胞";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} 条重链 + ${M.AB.light} 条轻链   ${M.AB.sites} 个结合位点`;
      case 'clone': { const g = M.cloneGen(c); return `分裂 ${g} 次   细胞 ${M.cellsAfter(g)} 个`; }
      case 'mem': { const d = M.memDay(c); return `第 ${f(d, 0)} 天   抗体 ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `第 ${f(y, 1)} 年   辅助性 T 细胞 ${Math.round(M.cd4(y))} 个/mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% 已接种疫苗:${M.infectedBy(T, M.townStep(c))} 人感染`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `第 ${f(d, 0)} 天   新增病例 ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
