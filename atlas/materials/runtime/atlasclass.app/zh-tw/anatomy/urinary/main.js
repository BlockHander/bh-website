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
水與小分子溶質通過;細胞與蛋白質留下`;
      case 'reabs': return `約 ${M.REABS}% 被再吸收
${M.FILT_L} L 的濾液 → 一天約 ${M.URINE[0]}–${M.URINE[1]} L 的尿液`;
      case 'adh': return M.adhAt(M.U(s, 'adh')) > 0.5 ? "ADH 多:水通道蛋白增加\n尿量少而濃縮" : "ADH 少:水通道蛋白少\n尿量多而稀釋";
      case 'raas': { const r = M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k]; return `${r.name}\n${r.say}`; }
      case 'ph': { const r = M.ratioAt(M.U(s, 'ph')); return `HCO₃⁻ : H₂CO₃ = ${r.toFixed(0)} : 1,pH ${M.phOf(r).toFixed(2)}
${M.phSay(M.U(s, 'ph'))}`; }
    }
    return '';
  },
});
