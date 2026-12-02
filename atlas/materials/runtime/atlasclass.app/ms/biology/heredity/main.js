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
      case 'meiosis': { const k = M.stageOf(at(c, M.MEIOSIS.run)), [n, ch, cd] = M.COUNTS[k]; return `sel ${n}   kromosom setiap sel ${ch}
kromatid setiap kromosom ${cd}`; }
      case 'cross': return "induk  A B, a b\nrekombinan  A b, a B";
      case 'assort': { const o = M.orient(M.phase(c, M.ASSORT.run)); return `gamet ${o < 0.5 ? "A B + a b" : "A b + a B"}
2ⁿ, n = 2: ${M.gameteKinds(2)} jenis`; }
      case 'mono': { const n = done(at(c, M.MONO.run), M.MONO, 4); return `anak ${n} daripada 4
jangkaan 3 bulat : 1 berkedut`; }
      case 'di': { const n = done(at(c, M.DI.run), M.DI, 16); return `anak ${n} daripada 16
jangkaan 9 : 3 : 3 : 1`; }
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => Math.round(x * u)), e = M.EXP.map(x => x * u), n = o.reduce((a, b) => a + b, 0);
        return `biji benih dikira ${n}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0)}
nilai genting ${M.CRIT[3]} (df 3, p = 0.05)`; }
      case 'link': { const [ev] = M.linkEvent(c), x = M.XO[ev]; return `pindah silang pada ${f(x, 1)}: ${M.xoBetween(x) ? 'recombinant' : 'parental'}
rekombinasi ${M.TC_REC}/${M.TC_N} = ${(M.RF * 100).toFixed(0)}%`; }
      case 'sex': { const n = done(at(c, M.SEX.run), M.SEX, 4); return `anak ${n} daripada 4
anak perempuan semuanya merah · anak lelaki ½ putih`; }
      case 'poly': { const n = M.polyFallen(at(c, M.POLY.run)); return `anak ${n} daripada ${M.POLY_N}
${M.POLY_COUNTS.join(' : ')}`; }
      case 'mito': { const l = M.spermMitoLeft(at(c, M.MITO.run)); return `mitokondria sperma tinggal ${Math.round(l * 100)}%
mitokondria telur ${M.MITO.egg}`; }
      case 'env': { const T = M.tsdT(c); return `${f(T, 1)} °C   betina ${(M.female(T) * 100).toFixed(0)}%
suhu pivot ${M.TSD.pivot} °C`; }
      case 'nd': { const u = at(c, M.ND.run); return u > 0.74 ? "gamet n + 1, n + 1, n − 1, n − 1" : "satu pasang, meiosis I"; }
      case 'ped': return "II-2 aa → I-1, I-2 Aa\nIII-1, III-2 Aa";
    }
    return '';
  },
});
