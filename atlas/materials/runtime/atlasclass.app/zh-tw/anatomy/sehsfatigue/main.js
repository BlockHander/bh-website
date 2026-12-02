// Chapter 7 (HL): fatigue and recovery, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
const tr = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));
startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sprints': return `峰值 ${M.P_PEAK} W → 最低 ${M.P_LOW} W
疲勞指數 ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "中樞：大腦、脊髓、運動神經元\n到達肌肉的驅動變少" : "外周：神經肌肉接點與肌纖維\n肌纖維對驅動的反應變弱";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s:PCr 為靜息時的 ${f(M.pcrAt(t))}%
用掉的一半在 ${M.PCR.half} s 內恢復`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min：只喝水 ${Math.round(M.glyAt(t, M.GLY.without))}，每小時 ${M.CARB_H} g 時 ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
示意`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}:[H⁺] ${Math.round(M.hplus(ph))} nmol/L
靜息時的 ${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} 倍`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min：不補液 ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · 補液 ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
示意`; }
      case 'epoc': return `快速 ${f(M.EP_FAST, 1)} L · 慢速 ${f(M.EP_SLOW, 1)} L，歷時 ${M.EP.span} min
假想`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h:${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
立即補充 · 晚 2 h · 低碳水化合物`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min：主動 ${f(M.lacAt(t, M.LR.tauActive), 1)} · 被動 ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
示意`; }
      case 'cold': return `${M.CWI.temp} °C 的水，${M.CWI.min} min
酸痛減輕；如果常規使用，可能削弱力量的增長`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
表現在 ${o.back} 內恢復`; }
    }
    return '';
  },
});
