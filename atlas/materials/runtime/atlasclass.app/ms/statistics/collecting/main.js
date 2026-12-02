// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `memilih… ${k} daripada ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `SRS ${n}: label 001–${M.N}, digit rawak`),
  strat: methodLine('strat', M.STRAT.flat(), `berstrata: ${M.STRAT_N} daripada setiap gred`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `sampel ${k + 1} daripada ${M.KPOP}: ${Math.round(M.PHATS[k] * n)} daripada ${n} mempunyai lesen, p̂ = ${f2(M.PHATS[k])}
parameter p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `cukup rehat, kopi | tiada
mereka memilih: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    rawak: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: min p̂ ${f2(S.m)}`).join('\n');
      case 'exp': return `kafein x̄ = ${f1(M.MCAF)} ms   plasebo x̄ = ${f1(M.MPLA)} ms
perbezaan ${f1(M.DIFF)} ms`;
      case 'block': return `blok 1, peminum kopi: ${M.BLOCK.drinkers / 2} kafein, ${M.BLOCK.drinkers / 2} plasebo
blok 2, bukan peminum: ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} kafein, ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} plasebo`;
      case 'pairs': return `${M.PAIR_ORDER.first} mengambil kafein dahulu, ${M.PAIRS.n - M.PAIR_ORDER.first} plasebo
perbezaan min (plasebo − kafein) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `pengacakan semula ${k} daripada ${M.RAND.R}
sebesar cerapan ${f1(M.DIFF)} ms: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "pemilihan rawak → membuat generalisasi kepada populasi\npenugasan rawak → sebab dan akibat";
    }
    return '';
  },
});
