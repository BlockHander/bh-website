// Chapter 5: heredity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (c, run) => { const u = M.phase(c, run); return M.resetting(u) ? 0 : u; };
const done = (u, tm, n) => Math.max(0, Math.min(n, Math.floor((u - tm.start - tm.dur * 0.75) / tm.step) + 1));

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: meiosis just done, squares filled, half the seeds counted
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'meiosis': { const k = M.stageOf(at(c, M.MEIOSIS.run)), [n, ch, cd] = M.COUNTS[k]; return `세포 ${n}   세포당 염색체 ${ch}
염색체당 염색분체 ${cd}`; }
      case 'cross': return "부모형  A B, a b\n재조합형  A b, a B";
      case 'assort': { const o = M.orient(M.phase(c, M.ASSORT.run)); return `생식세포 ${o < 0.5 ? "A B + a b" : "A b + a B"}
2ⁿ, n = 2: ${M.gameteKinds(2)}종류`; }
      case 'mono': { const n = done(at(c, M.MONO.run), M.MONO, 4); return `자손 4 중 ${n}
기대값 둥근 것 3 : 주름진 것 1`; }
      case 'di': { const n = done(at(c, M.DI.run), M.DI, 16); return `자손 16 중 ${n}
기대값 9 : 3 : 3 : 1`; }
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => Math.round(x * u)), e = M.EXP.map(x => x * u), n = o.reduce((a, b) => a + b, 0);
        return `센 씨앗 ${n}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0)}
임곗값 ${M.CRIT[3]} (자유도 3, p = 0.05)`; }
      case 'link': { const [ev] = M.linkEvent(c), x = M.XO[ev]; return `${f(x, 1)}에서 교차: ${M.xoBetween(x) ? 'recombinant' : 'parental'}
재조합 ${M.TC_REC}/${M.TC_N} = ${(M.RF * 100).toFixed(0)}%`; }
      case 'sex': { const n = done(at(c, M.SEX.run), M.SEX, 4); return `자손 4 중 ${n}
딸은 모두 빨강 · 아들은 ½이 흰색`; }
      case 'poly': { const n = M.polyFallen(at(c, M.POLY.run)); return `자손 ${M.POLY_N} 중 ${n}
${M.POLY_COUNTS.join(' : ')}`; }
      case 'mito': { const l = M.spermMitoLeft(at(c, M.MITO.run)); return `남은 정자 미토콘드리아 ${Math.round(l * 100)}%
난자 미토콘드리아 ${M.MITO.egg}`; }
      case 'env': { const T = M.tsdT(c); return `${f(T, 1)} °C   암컷 ${(M.female(T) * 100).toFixed(0)}%
전환 온도 ${M.TSD.pivot} °C`; }
      case 'nd': { const u = at(c, M.ND.run); return u > 0.74 ? "배우자 n + 1, n + 1, n − 1, n − 1" : "한 쌍, 감수 분열 I"; }
      case 'ped': return "II-2 aa → I-1, I-2 Aa\nIII-1, III-2 Aa";
    }
    return '';
  },
});
