// Chapter 5: nutrition and energy systems, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'body': { const c = M.COMPART[M.cycle(s, 'body', 4).k]; return `${c.name}: ${f(c.L, 1)} ${c.key === 'solids' ? 'kg' : 'L'}
nước trong cơ thể ${f(M.TBW)} L trên ${M.BM} kg`; }
      case 'balance': return `vào ${M.IN_TOT} mL = ra ${M.OUT_TOT} mL mỗi ngày, khi nghỉ
nước tiểu ${M.pct(M.OUT[0].mL, M.OUT_TOT)}% lượng thải ra`;
      case 'sweat': { const p = M.sweatAt(M.U(s, 'sweat')); return `${f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg · đã uống ${f(M.RUNW.drink * p, 2)} L
mồ hôi ${f(M.SWEAT_L, 2)} L trong ${M.RUNW.hours} giờ = ${f(M.SWEAT_RATE, 1)} L/h`; }
      case 'cell': { const n = M.naAt(M.U(s, 'cell')); return `Na⁺ huyết tương ${Math.round(n)} mmol/L (bình thường ${M.NA.lo}–${M.NA.hi})
thể tích tế bào ${Math.round(100 * M.cellVol(n))}%`; }
      case 'macros': return `${M.MEAL.carb} g × 4 + ${M.MEAL.fat} g × 9 + ${M.MEAL.protein} g × 4 = ${M.MEAL_KCAL} kcal
= ${f(M.MEAL_KJ)} kJ`;
      case 'gut': return "vi khuẩn lên men chất xơ\nthành các acid béo chuỗi ngắn";
      case 'glycogen': { const d = M.DAYS * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'glycogen')); return `ngày ${f(d, 1)}: ${M.carbAt(d)}
glycogen cơ ${f(M.glyAt(d), 2)} × bình thường (minh họa)`; }
      case 'atp': return M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say;
      case 'glyco': return `${M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say}
thu ròng ${M.GLY.net} ATP trên mỗi glucose`;
      case 'aerobic': return `khoảng ${M.AERO.glucose} ATP trên mỗi glucose
khoảng ${M.AERO.palmitate} trên mỗi palmitate`;
      case 'share': { const t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2, a = Math.round(M.aerobicPct(t)); return `${Math.round(t)} s nỗ lực tối đa: ${a}% hiếu khí, ${100 - a}% kị khí
xấp xỉ (Gastin, 2001)`; }
      case 'lactate': { const v = 8 + 8 * M.smooth(0.04, 0.8, M.U(s, 'lactate')), i = Math.min(Math.floor(v) - 8, M.STAGES.length - 1); return `${M.STAGES[i]} km/h: ${f(M.LAC[i], 1)} mmol/L
LIP ${M.LIP_V} km/h · OBLA ≈ ${f(M.OBLA_V, 1)} km/h`; }
      case 'epoc': { const t = M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); return `${f(t, 1)} phút: ${f(M.vo2At(t), 2)} L/min O₂
nợ ${f(M.DEFICIT, 1)} L · EPOC ${f(M.EPOC, 1)} L`; }
    }
    return '';
  },
});
