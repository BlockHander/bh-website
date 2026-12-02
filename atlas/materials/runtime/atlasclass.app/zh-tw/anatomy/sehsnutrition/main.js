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
      case 'body': { const c = M.COMPART[M.cycle(s, 'body', 4).k]; return `${c.name}：${f(c.L, 1)} ${c.key === 'solids' ? 'kg' : 'L'}
體內水分 ${f(M.TBW)} L，體重 ${M.BM} kg`; }
      case 'balance': return `一天內，靜息時攝入 ${M.IN_TOT} mL = 排出 ${M.OUT_TOT} mL
尿液佔排出量的 ${M.pct(M.OUT[0].mL, M.OUT_TOT)}%`;
      case 'sweat': { const p = M.sweatAt(M.U(s, 'sweat')); return `${f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg · 飲水 ${f(M.RUNW.drink * p, 2)} L
出汗 ${f(M.SWEAT_L, 2)} L，歷時 ${M.RUNW.hours} h = ${f(M.SWEAT_RATE, 1)} L/h`; }
      case 'cell': { const n = M.naAt(M.U(s, 'cell')); return `血漿 Na⁺ ${Math.round(n)} mmol/L（正常 ${M.NA.lo}–${M.NA.hi}）
細胞體積 ${Math.round(100 * M.cellVol(n))}%`; }
      case 'macros': return `${M.MEAL.carb} g × 4 + ${M.MEAL.fat} g × 9 + ${M.MEAL.protein} g × 4 = ${M.MEAL_KCAL} kcal
= ${f(M.MEAL_KJ)} kJ`;
      case 'gut': return "微生物發酵膳食纖維\n生成短鏈脂肪酸";
      case 'glycogen': { const d = M.DAYS * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'glycogen')); return `第 ${f(d, 1)} 天：${M.carbAt(d)}
肌肝醣為正常的 ${f(M.glyAt(d), 2)} 倍（示意）`; }
      case 'atp': return M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say;
      case 'glyco': return `${M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say}
每個葡萄糖淨得 ${M.GLY.net} 個 ATP`;
      case 'aerobic': return `每個葡萄糖約 ${M.AERO.glucose} 個 ATP
每個棕櫚酸約 ${M.AERO.palmitate} 個`;
      case 'share': { const t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2, a = Math.round(M.aerobicPct(t)); return `全力運動 ${Math.round(t)} s：${a}% 有氧，${100 - a}% 無氧
近似值（Gastin，2001）`; }
      case 'lactate': { const v = 8 + 8 * M.smooth(0.04, 0.8, M.U(s, 'lactate')), i = Math.min(Math.floor(v) - 8, M.STAGES.length - 1); return `${M.STAGES[i]} km/h：${f(M.LAC[i], 1)} mmol/L
LIP ${M.LIP_V} km/h · OBLA ≈ ${f(M.OBLA_V, 1)} km/h`; }
      case 'epoc': { const t = M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); return `${f(t, 1)} min：${f(M.vo2At(t), 2)} L/min O₂
氧虧 ${f(M.DEFICIT, 1)} L · EPOC ${f(M.EPOC, 1)} L`; }
    }
    return '';
  },
});
