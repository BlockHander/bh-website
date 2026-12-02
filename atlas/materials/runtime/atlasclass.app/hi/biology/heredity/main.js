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
      case 'meiosis': { const k = M.stageOf(at(c, M.MEIOSIS.run)), [n, ch, cd] = M.COUNTS[k]; return `कोशिकाएँ ${n}   प्रति कोशिका गुणसूत्र ${ch}
प्रति गुणसूत्र क्रोमैटिड ${cd}`; }
      case 'cross': return "जनक  A B, a b\nपुनर्संयोजित  A b, a B";
      case 'assort': { const o = M.orient(M.phase(c, M.ASSORT.run)); return `युग्मक ${o < 0.5 ? "A B + a b" : "A b + a B"}
2ⁿ, n = 2: ${M.gameteKinds(2)} प्रकार`; }
      case 'mono': { const n = done(at(c, M.MONO.run), M.MONO, 4); return `संतान ${n} में से 4
अपेक्षित 3 गोल : 1 झुर्रीदार`; }
      case 'di': { const n = done(at(c, M.DI.run), M.DI, 16); return `संतान ${n} में से 16
अपेक्षित 9 : 3 : 3 : 1`; }
      case 'chi': { const u = M.chiU(c) * M.loopScale(M.phase(c, M.CHI.run)), o = M.OBS.map(x => Math.round(x * u)), e = M.EXP.map(x => x * u), n = o.reduce((a, b) => a + b, 0);
        return `गिने गए बीज ${n}   χ² ${f(u > 0.01 ? M.chi2(o, e) : 0)}
क्रांतिक मान ${M.CRIT[3]} (df 3, p = 0.05)`; }
      case 'link': { const [ev] = M.linkEvent(c), x = M.XO[ev]; return `विनिमय ${f(x, 1)} पर: ${M.xoBetween(x) ? 'recombinant' : 'parental'}
पुनर्संयोजन ${M.TC_REC}/${M.TC_N} = ${(M.RF * 100).toFixed(0)}%`; }
      case 'sex': { const n = done(at(c, M.SEX.run), M.SEX, 4); return `संतान ${n} में से 4
सभी पुत्रियाँ लाल · पुत्र ½ सफ़ेद`; }
      case 'poly': { const n = M.polyFallen(at(c, M.POLY.run)); return `संतान ${n} में से ${M.POLY_N}
${M.POLY_COUNTS.join(' : ')}`; }
      case 'mito': { const l = M.spermMitoLeft(at(c, M.MITO.run)); return `शेष शुक्राणु माइटोकॉन्ड्रिया ${Math.round(l * 100)}%
अंड माइटोकॉन्ड्रिया ${M.MITO.egg}`; }
      case 'env': { const T = M.tsdT(c); return `${f(T, 1)} °C   मादा ${(M.female(T) * 100).toFixed(0)}%
संक्रमणकारी तापमान ${M.TSD.pivot} °C`; }
      case 'nd': { const u = at(c, M.ND.run); return u > 0.74 ? "युग्मक n + 1, n + 1, n − 1, n − 1" : "एक जोड़ी, अर्धसूत्री विभाजन I"; }
      case 'ped': return "II-2 aa → I-1, I-2 Aa\nIII-1, III-2 Aa";
    }
    return '';
  },
});
