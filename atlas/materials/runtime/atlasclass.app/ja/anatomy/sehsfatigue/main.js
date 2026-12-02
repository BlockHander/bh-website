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
      case 'sprints': return `最大 ${M.P_PEAK} W → 最低 ${M.P_LOW} W
疲労指数 ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "中枢：脳、脊髄、運動ニューロン\n筋に届く駆動が減る" : "末梢：神経筋接合部と筋線維\n筋線維が駆動に反応しにくくなる";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} 秒：PCr は安静時の ${f(M.pcrAt(t))}%
使われた分の半分が ${M.PCR.half} 秒で戻る`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} 分：水だけ ${Math.round(M.glyAt(t, M.GLY.without))}、${M.CARB_H} g/h で ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
例示`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
安静時の ${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} 倍`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} 分：水分なし ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · 水分あり ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
例示`; }
      case 'epoc': return `速い ${f(M.EP_FAST, 1)} L · 遅い ${f(M.EP_SLOW, 1)} L、${M.EP.span} 分間
仮想`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} 時間：${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
すぐ · 2 時間後 · 炭水化物が少ない`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} 分：能動的 ${f(M.lacAt(t, M.LR.tauActive), 1)} · 受動的 ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
例示`; }
      case 'cold': return `${M.CWI.temp} °C の水、${M.CWI.min} 分
痛みが減ります。習慣的に使うと筋力の向上を鈍らせるおそれがある`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
パフォーマンスの回復まで ${o.back}`; }
    }
    return '';
  },
});
