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
      case 'meiosis': { const k = M.stageOf(at(c, M.MEIOSIS.run)), [n, ch, cd] = M.COUNTS[k]; return `细胞数 ${n}   每个细胞的染色体数 ${ch}
每条染色体的染色单体数 ${cd}`; }
      case 'cross': return "亲本型  A B,a b\n重组型  A b,a B";
      case 'assort': { const o = M.orient(M.phase(c, M.ASSORT.run)); return `配子 ${o < 0.5 ? "A B + a b" : "A b + a B"}
2ⁿ,n = 2:${M.gameteKinds(2)} 种`; }
      case 'mono': { const n = done(at(c, M.MONO.run), M.MONO, 4); return `后代 ${n}/4
预期 3 圆粒 : 1 皱粒`; }
      case 'di': { const n = done(at(c, M.DI.run), M.DI, 16); return `后代 ${n}/16
预期 9 : 3 : 3 : 1`; }
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => Math.round(x * u)), e = M.EXP.map(x => x * u), n = o.reduce((a, b) => a + b, 0);
        return `已统计种子数 ${n}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0)}
临界值 ${M.CRIT[3]}(自由度 3,p = 0.05)`; }
      case 'link': { const [ev] = M.linkEvent(c), x = M.XO[ev]; return `交叉互换位点 ${f(x, 1)}:${M.xoBetween(x) ? 'recombinant' : 'parental'}
重组率 ${M.TC_REC}/${M.TC_N} = ${(M.RF * 100).toFixed(0)}%`; }
      case 'sex': { const n = done(at(c, M.SEX.run), M.SEX, 4); return `后代 ${n}/4
女儿全为红眼 · 儿子 ½ 为白眼`; }
      case 'poly': { const n = M.polyFallen(at(c, M.POLY.run)); return `后代 ${n}/${M.POLY_N}
${M.POLY_COUNTS.join(' : ')}`; }
      case 'mito': { const l = M.spermMitoLeft(at(c, M.MITO.run)); return `剩余的精子线粒体 ${Math.round(l * 100)}%
卵细胞线粒体 ${M.MITO.egg}`; }
      case 'env': { const T = M.tsdT(c); return `${f(T, 1)} °C   雌性 ${(M.female(T) * 100).toFixed(0)}%
临界温度 ${M.TSD.pivot} °C`; }
      case 'nd': { const u = at(c, M.ND.run); return u > 0.74 ? "配子 n + 1、n + 1、n − 1、n − 1" : "一对染色体,减数分裂 I"; }
      case 'ped': return "II-2 aa → I-1、I-2 Aa\nIII-1、III-2 Aa";
    }
    return '';
  },
});
