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
      case 'open': return "抗原に結合する抗体";
      case 'path': return `細菌1個 → ${M.FISSION.hours} 時間で 2^${M.FISSION_N}`;
      case 'barrier': return "線毛が粘液をのどのほうへ運ぶ";
      case 'clot': return M.clotStep(c);
      case 'wbc': return "自然免疫：食細胞   適応免疫：リンパ球";
      case 'phago': return M.phagoStep(c);
      case 'ab': return `重鎖 ${M.AB.heavy} + 軽鎖 ${M.AB.light}   結合部位 ${M.AB.sites}`;
      case 'clone': { const g = M.cloneGen(c); return `分裂 ${g}   細胞 ${M.cellsAfter(g)}`; }
      case 'mem': { const d = M.memDay(c); return `${f(d, 0)} 日目   抗体 ${big(M.level(d))}`; }
      case 'hiv': { const y = M.hivYear(c); return `${f(y, 1)} 年目   ヘルパーT細胞 ${Math.round(M.cd4(y))} 個/mm³`; }
      case 'resist': return M.resStep(c);
      case 'herd': return M.TOWNS.map(T => `${Math.round(T.vaccinated / T.n * 100)}% がワクチン接種済み：${M.infectedBy(T, M.townStep(c))} 感染`).join('\n');
      case 'epi': { const d = M.epiDay(c); return `${f(d, 0)} 日目   新規症例 ${big(M.epiAt(d))}`; }
      default: return '';
    }
  },
});
