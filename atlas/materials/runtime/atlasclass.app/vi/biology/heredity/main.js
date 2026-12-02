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
      case 'meiosis': { const k = M.stageOf(at(c, M.MEIOSIS.run)), [n, ch, cd] = M.COUNTS[k]; return `tế bào ${n}   nhiễm sắc thể mỗi tế bào ${ch}
chromatid mỗi nhiễm sắc thể ${cd}`; }
      case 'cross': return "kiểu bố mẹ  A B, a b\ntái tổ hợp  A b, a B";
      case 'assort': { const o = M.orient(M.phase(c, M.ASSORT.run)); return `giao tử ${o < 0.5 ? "A B + a b" : "A b + a B"}
2ⁿ, n = 2: ${M.gameteKinds(2)} loại`; }
      case 'mono': { const n = done(at(c, M.MONO.run), M.MONO, 4); return `đời con ${n} trên 4
theo lí thuyết 3 hạt tròn : 1 hạt nhăn`; }
      case 'di': { const n = done(at(c, M.DI.run), M.DI, 16); return `đời con ${n} trên 16
theo lí thuyết 9 : 3 : 3 : 1`; }
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => Math.round(x * u)), e = M.EXP.map(x => x * u), n = o.reduce((a, b) => a + b, 0);
        return `số hạt đã đếm ${n}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0)}
giá trị tới hạn ${M.CRIT[3]} (df 3, p = 0.05)`; }
      case 'link': { const [ev] = M.linkEvent(c), x = M.XO[ev]; return `trao đổi chéo tại ${f(x, 1)}: ${M.xoBetween(x) ? 'recombinant' : 'parental'}
tái tổ hợp ${M.TC_REC}/${M.TC_N} = ${(M.RF * 100).toFixed(0)}%`; }
      case 'sex': { const n = done(at(c, M.SEX.run), M.SEX, 4); return `đời con ${n} trên 4
con gái đều đỏ · con trai ½ trắng`; }
      case 'poly': { const n = M.polyFallen(at(c, M.POLY.run)); return `đời con ${n} trên ${M.POLY_N}
${M.POLY_COUNTS.join(' : ')}`; }
      case 'mito': { const l = M.spermMitoLeft(at(c, M.MITO.run)); return `ti thể của tinh trùng còn lại ${Math.round(l * 100)}%
ti thể của trứng ${M.MITO.egg}`; }
      case 'env': { const T = M.tsdT(c); return `${f(T, 1)} °C   cái ${(M.female(T) * 100).toFixed(0)}%
nhiệt độ then chốt ${M.TSD.pivot} °C`; }
      case 'nd': { const u = at(c, M.ND.run); return u > 0.74 ? "giao tử n + 1, n + 1, n − 1, n − 1" : "một cặp, giảm phân I"; }
      case 'ped': return "II-2 aa → I-1, I-2 Aa\nIII-1, III-2 Aa";
    }
    return '';
  },
});
