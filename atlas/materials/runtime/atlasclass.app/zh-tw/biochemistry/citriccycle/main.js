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
      case 'pdh': return `丙酮酸 → 乙醯輔酶 A + CO₂ + NADH
ΔG°′ ${M.PDH.dG0} kJ/mol`;
      case 'cycle': { const s = M.CYCLE[Math.floor(M.cycAt(c)) % M.CYCLE.length]; return `${s[0]}(${s[1]} C)
下一個:${s[2]}`; }
      case 'dg': { const s = M.CYCLE[Math.floor(c / 1.5) % M.CYCLE.length]; return `${s[2]}
ΔG°′ ${sgn(s[3])} kJ/mol   總和 ${sgn(M.sumDG0)}`; }
      case 'beta': return `已完成 ${M.palmDone(c)} / ${M.rounds} 輪
棕櫚酸 → 淨得 ${M.palmATP} ATP`;
    }
    return '';
  },
});
