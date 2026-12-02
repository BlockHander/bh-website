// Chapter 9: kidneys and fluid balance, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'organs': { const o = M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k]; return `${o.name}\n${o.does}`; }
      case 'nephron': { const p = M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k]; return `${p.name}\n${p.does}`; }
      case 'filter': return `GFR ${M.GFR.men} mL/min × ${M.MIN_DAY} min ≈ ${M.FILT_L} L/day
물과 작은 용질은 통과하고, 세포와 단백질은 남습니다`;
      case 'reabs': return `약 ${M.REABS}% 재흡수됨
여과액 ${M.FILT_L} L → 하루 소변 약 ${M.URINE[0]}–${M.URINE[1]} L`;
      case 'adh': return M.adhAt(M.U(s, 'adh')) > 0.5 ? "ADH 많음: 아쿠아포린이 들어감\n적고 진한 소변" : "ADH 적음: 아쿠아포린이 적음\n많고 묽은 소변";
      case 'raas': { const r = M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k]; return `${r.name}\n${r.say}`; }
      case 'ph': { const r = M.ratioAt(M.U(s, 'ph')); return `HCO₃⁻ : H₂CO₃ = ${r.toFixed(0)} : 1, pH ${M.phOf(r).toFixed(2)}
${M.phSay(M.U(s, 'ph'))}`; }
    }
    return '';
  },
});
