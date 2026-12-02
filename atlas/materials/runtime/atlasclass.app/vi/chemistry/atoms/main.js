// Chapter 1: atomic structure and properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sup = s => s.replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]));
const sci = x => { if (!x) return '0'; const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(2)} × 10${sup(`<sup>${e}</sup>`)}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: pans most of the way full, sodium in the shell model, the spectrum nearly counted
  state: (clock, reduced) => ({ c: reduced ? 7.9 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'mole': { const n = M.moleN(c); return `n ${n.toFixed(3)} mol = ${sci(n * M.NA)} nguyên tử
C ${(n * M.MASS.C).toFixed(2)} g   Mg ${(n * M.MASS.Mg).toFixed(2)} g`; }
      case 'ms': { const n = M.msCounts(c), t = n[0] + n[1] + n[2]; return `số nguyên tử đã đếm ${t}   ²⁴Mg ${n[0]}  ²⁵Mg ${n[1]}  ²⁶Mg ${n[2]}
trung bình ${t ? M.msAvg(n).toFixed(3) : '—'} amu   (thực ${M.MG_AVG.toFixed(3)})`; }
      case 'mix': { const k = M.mixK(c), x = M.massFracNaCl(k); return `NaCl ${(100 * x).toFixed(1)} % theo khối lượng
Cl ${M.pctCl(x).toFixed(2)} % theo khối lượng`; }
      case 'shell': { const z = M.shellZ(c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return `${M.SYM[z]}  Z = ${z}   ${sup(M.configText(z))}
electron hóa trị ${sh[nv]}   lớp trong ${z - sh[nv]}`; }
      case 'pes': { const n = M.pesCounts(c); return `số electron đã đếm ${n.reduce((a, b) => a + b, 0)} trên ${M.PES_SEQ.length}
1s 2s 2p 3s 3p:  ${n.map(k => (k / M.PES_RUN.atoms).toFixed(1)).join('  ')}`; }
      case 'trend': { const e = M.WALK[M.trendI(c)]; return `${e}  Z = ${M.zOf(e)}   bán kính ${M.RADIUS[e]} pm
IE₁ ${M.IE1[M.zOf(e)]} kJ/mol`; }
      case 'ionic': { const t = M.ionicT(c); return t < 4.6 ? "Na 2, 8, 1   Cl 2, 8, 7" : "Na⁺ 2, 8   Cl⁻ 2, 8, 8"; }
    }
    return '';
  },
});
