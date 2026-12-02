// Chapter 5: the citric acid cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(+x.toFixed(1));

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['ctl'],
  buildWorld,
  // the still moment (reduced motion): partway round the cycle, with the first CO₂ gone
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'pdh': return `피루브산 → 아세틸-CoA + CO₂ + NADH
ΔG°′ ${M.PDH.dG0} kJ/mol`;
      case 'cycle': { const s = M.CYCLE[Math.floor(M.cycAt(c)) % M.CYCLE.length]; return `${s[0]} (C ${s[1]}개)
다음: ${s[2]}`; }
      case 'dg': { const s = M.CYCLE[Math.floor(c / 1.5) % M.CYCLE.length]; return `${s[2]}
ΔG°′ ${sgn(s[3])} kJ/mol   합계 ${sgn(M.sumDG0)}`; }
      case 'beta': return `완료한 회전 ${M.palmDone(c)} / ${M.rounds}
팔미트산 → 순 ${M.palmATP} ATP`;
    }
    return '';
  },
});
