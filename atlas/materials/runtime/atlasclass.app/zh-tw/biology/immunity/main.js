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
      case 'open': return "抗體與抗原結合";
      case 'path': return `一個細菌 → ${M.FISSION.hours} h 內變為 2^${M.FISSION_N} 個`;
      case 'barrier': return "纖毛把黏液掃向咽喉";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "先天免疫：吞噬細胞   適應性免疫：淋巴細胞";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `${M.AB.heavy} 條重鏈 + ${M.AB.light} 條輕鏈   ${M.AB.sites} 個結合位點`;
      case 'clone': { const g = M.cloneGen(c); return `分裂 ${g} 次   細胞 ${M.cellsAfter(g)} 個`; }
      case 'mem': { const d = M.memDay(c); return `第 ${f(d, 0)} 天   抗體 ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `第 ${f(y, 1)} 年   輔助性 T 細胞 ${Math.round(M.cd4(y))} 個/mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% 已接種疫苗：${M.infectedBy(T, M.townStep(c))} 人感染`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `第 ${f(d, 0)} 天   新增病例 ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
