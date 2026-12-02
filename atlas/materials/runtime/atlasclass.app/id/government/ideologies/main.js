// Chapter 4: American political ideologies and beliefs, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1);
const poll = (s, key) => {
  const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k];
  return `sampel ${k + 1} dari ${M.POLL.k}: ${f1(p)}% ± ${f1(M.MOE)} (n = ${M.POLL.n})
proporsi sebenarnya ${f1(M.TRUE_P)}%   ${Math.abs(p - M.TRUE_P) <= M.MOE ? "dalam margin" : "di luar margin"}`;
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sample': case 'bias': return poll(s, page.scene);
      case 'values': { const a = M.valAt(M.clk(s, 'values')); return `${M.VALUES[a.lit].name}
${M.VALUES.length} nilai inti (CED 4.1)`; }
      case 'market': { const a = M.mktAt(M.clk(s, 'market')); return `A $${a.pA.toFixed(2)}   B $${a.pB.toFixed(2)}
pembeli di A ${Math.round(a.nA)} dari ${M.MKT.buyers}`; }
      case 'social': { const age = M.socAge(M.clk(s, 'social')), top = M.AGENTS.reduce((a, b) => M.weight(b.key, age) > M.weight(a.key, age) ? b : a); return `usia ${Math.round(age)}
pengaruh terkuat saat ini: ${top.name.toLowerCase()}`; }
      case 'cohort': { const y = M.cohYear(M.clk(s, 'cohort')), a = y - M.COH.A, b = y - M.COH.B; return `tahun ${Math.round(y)}   lahir ${M.COH.A}: usia ${Math.round(a)}, ${f1(M.cohA(Math.min(a, 80)))}%
${b >= 18 ? `lahir ${M.COH.B}: usia ${Math.round(b)}, ${f1(M.cohB(b))}%` : `lahir ${M.COH.B}: belum berusia 18`}`; }
      case 'trust': { const x = M.trustX(M.clk(s, 'trust')); return `${Math.floor(x)}: ${Math.round(M.trustAt(x))}% percaya pada pemerintah
puncak ${M.TRUST_PEAK.v}% (${M.TRUST_PEAK.year})   terbaru ${M.TRUST_LAST.v}% (${M.TRUST_LAST.when})`; }
      case 'moe': { const n = M.moeN(M.clk(s, 'moe')); return `n = ${n}   margin ±${f1(M.moe(n))} poin
±1.96·√(0.25/n), tingkat kepercayaan 95%`; }
      case 'wording': { const w = M.wordAt(M.clk(s, 'wording')); return `${w < 0.5 ? "“bantuan bagi orang miskin”" : '“welfare”'}: ${w < 0.5 ? M.WORD.yesA : M.WORD.yesB} dari ${M.WORD.n} mengatakan terlalu sedikit
orang yang sama, kata-kata berbeda (hipotetis)`; }
      case 'ideo': { const a = M.ideoAt(M.clk(s, 'ideo')); return `${M.ISSUES[a.k].q}
${M.ISSUES[a.k].kind}: ${Math.round(100 * M.yesShare(a.k))}% ya`; }
      case 'turnout': { const t = M.youngTurnout(M.clk(s, 'turnout')); return `partisipasi pemilih di bawah 30 tahun ${Math.round(100 * t)}%   65+ ${Math.round(100 * M.TO.old)}%
kebijakan di ${M.policyAt(t).toFixed(2)} (semua warga ${M.ALL_MEAN.toFixed(2)})`; }
      case 'fiscal': { const a = M.fisAt(M.clk(s, 'fiscal')); return `putaran ${a.lap + 1}: pengeluaran ${f1(M.ROUNDS[a.lap])}   total ${f1(M.spentBy(a.t))}
pengganda 1/(1 − ${M.FIS.mpc}) = ${M.MULT.toFixed(0)}`; }
      case 'fed': { const r = M.fedRate(M.clk(s, 'fed')); return `suku bunga target ${r.toFixed(2)}%
peminjaman ${Math.round(100 * M.flow(r))}% dari yang tercepat`; }
      case 'levels': { const a = M.lvAt(M.clk(s, 'levels')), n = M.SPLIT[a.k].n; return `${M.SPLIT[a.k].name} (disederhanakan)
nasional ${n[0]} · negara bagian ${n[1]} · swasta ${n[2]}`; }
    }
    return '';
  },
});
