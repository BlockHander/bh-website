// Chapter 9: thermodynamics and electrochemistry, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -5e-4 ? '−' : ' ') + Math.abs(x).toFixed(n);

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cell': return `E°celda = 0.34 − (−0.76) = ${f(M.E_ZNCU)} V
ΔG° = −nFE° = ${f(M.DG_ZNCU, 0)} kJ`;
      case 'spread': return `${M.NGAS} partículas, volumen duplicado
arreglos × 2${sup(M.NGAS)} = ${M.WAYS.toLocaleString('en-US')}`;
      case 'abs': { const T = M.absT(c); return `T ${T.toFixed(0)} K   ${M.phase(T)}
S° ${M.Sw(T).toFixed(1)} J/(mol·K)`; }
      case 'gibbs': { const T = M.gibbsT(c), g = M.dG(T); return `T ${T.toFixed(0)} K   TΔS° ${(T * M.DS / 1000).toFixed(1)} kJ
ΔG° ${f(g, 1)} kJ   ${g < 0 ? 'favoured' : "no favorecida"}`; }
      case 'equil': { const g = M.eqG(c); return `ΔG° ${f(g, 1)} kJ/mol   K ${M.Kof(g).toPrecision(3)}
fracción de B en el equilibrio ${M.xiEq(g).toFixed(3)}`; }
      case 'diss': return `ΔH° ${'+' + M.NACL.dH.toFixed(1)} kJ   TΔS° +${M.NACL_TDS.toFixed(1)} kJ
ΔG° ${f(M.NACL_DG, 1)} kJ: favorecida`;
      case 'couple': return `ΔG° ${'+' + M.COUPLE.up} + (${f(M.COUPLE.down, 1)}) = ${f(M.COUPLE_NET, 1)} kJ`;
      case 'ladder': { const [a, k] = M.PAIRS[M.ladderAt(c).k]; return `${a} | ${k}   E° ${f(M.Ecell(a, k))} V   n ${M.nOf(a, k)}
ΔG° ${f(M.dGcell(a, k), 0)} kJ`; }
      case 'nernst': { const x = M.nernstLogQ(c), k = M.nernstConc(x); return `[Zn²⁺] ${k.zn.toPrecision(3)} M   [Cu²⁺] ${k.cu.toPrecision(2)} M
log Q ${f(x, 1)}   E ${f(M.E_nernst(x), 3)} V`; }
      case 'electro': { const t = M.plateMin(c), q = M.CU.I * t * 60; return `I ${M.CU.I.toFixed(2)} A   t ${t.toFixed(1)} min   q ${q.toFixed(0)} C
Cu depositado ${(q / M.F / 2 * M.CU.M).toFixed(3)} g`; }
    }
    return '';
  },
});
