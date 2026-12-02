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
疲劳指数 ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "中枢：大脑、脊髓、运动神经元\n到达肌肉的驱动变少" : "外周：神经肌肉接点和肌纤维\n肌纤维对驱动的反应变弱";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s:PCr 为静息时的 ${f(M.pcrAt(t))}%
用掉的一半在 ${M.PCR.half} s 内恢复`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min:只喝水 ${Math.round(M.glyAt(t, M.GLY.without))},每小时 ${M.CARB_H} g 时 ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
示意`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}:[H⁺] ${Math.round(M.hplus(ph))} nmol/L
静息时的 ${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} 倍`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min:不补液 ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · 补液 ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
示意`; }
      case 'epoc': return `快速 ${f(M.EP_FAST, 1)} L · 慢速 ${f(M.EP_SLOW, 1)} L,历时 ${M.EP.span} min
假想`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h:${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
立即补充 · 晚 2 h · 低碳水化合物`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min:主动 ${f(M.lacAt(t, M.LR.tauActive), 1)} · 被动 ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
示意`; }
      case 'cold': return `${M.CWI.temp} °C 的水,${M.CWI.min} min
酸痛减轻；如果常规使用，可能削弱力量的增长`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
表现在 ${o.back} 内恢复`; }
    }
    return '';
  },
});
