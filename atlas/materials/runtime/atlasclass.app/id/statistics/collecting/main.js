// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `memilih… ${k} dari ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `SRS berukuran ${n}: label 001–${M.N}, digit acak`),
  strat: methodLine('strat', M.STRAT.flat(), `berstrata: ${M.STRAT_N} dari setiap kelas`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `sampel ${k + 1} dari ${M.KPOP}: ${Math.round(M.PHATS[k] * n)} dari ${n} punya SIM, p̂ = ${f2(M.PHATS[k])}
parameter p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `cukup istirahat, kopi | tanpa kopi
mereka memilih: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    acak: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: rata-rata p̂ ${f2(S.m)}`).join('\n');
      case 'exp': return `kafein x̄ = ${f1(M.MCAF)} ms   plasebo x̄ = ${f1(M.MPLA)} ms
selisih ${f1(M.DIFF)} ms`;
      case 'block': return `blok 1, peminum kopi: ${M.BLOCK.drinkers / 2} kafein, ${M.BLOCK.drinkers / 2} plasebo
blok 2, bukan peminum kopi: ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} kafein, ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} plasebo`;
      case 'pairs': return `${M.PAIR_ORDER.first} mengonsumsi kafein lebih dulu, ${M.PAIRS.n - M.PAIR_ORDER.first} plasebo lebih dulu
selisih rata-rata (plasebo − kafein) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `pengacakan ulang ${k} dari ${M.RAND.R}
sama besar dengan yang teramati ${f1(M.DIFF)} ms: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "pemilihan acak → generalisasi ke populasi\npenugasan acak → sebab dan akibat";
    }
    return '';
  },
});
