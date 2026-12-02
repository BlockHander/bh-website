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
体内の水 ${f(M.TBW)} L、${M.BM} kg のうち`; }
      case 'balance': return `安静時、1日に摂取 ${M.IN_TOT} mL = 排出 ${M.OUT_TOT} mL
尿は排出の ${M.pct(M.OUT[0].mL, M.OUT_TOT)}%`;
      case 'sweat': { const p = M.sweatAt(M.U(s, 'sweat')); return `${f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg · 飲んだ量 ${f(M.RUNW.drink * p, 2)} L
${M.RUNW.hours} 時間で汗 ${f(M.SWEAT_L, 2)} L = ${f(M.SWEAT_RATE, 1)} L/h`; }
      case 'cell': { const n = M.naAt(M.U(s, 'cell')); return `血漿 Na⁺ ${Math.round(n)} mmol/L（正常 ${M.NA.lo}〜${M.NA.hi}）
細胞の体積 ${Math.round(100 * M.cellVol(n))}%`; }
      case 'macros': return `${M.MEAL.carb} g × 4 + ${M.MEAL.fat} g × 9 + ${M.MEAL.protein} g × 4 = ${M.MEAL_KCAL} kcal
= ${f(M.MEAL_KJ)} kJ`;
      case 'gut': return "微生物が食物繊維を発酵させて\n短鎖脂肪酸にする";
      case 'glycogen': { const d = M.DAYS * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'glycogen')); return `${f(d, 1)} 日目：${M.carbAt(d)}
筋グリコーゲンは通常の ${f(M.glyAt(d), 2)} 倍（例示）`; }
      case 'atp': return M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say;
      case 'glyco': return `${M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say}
グルコース1分子あたり正味 ${M.GLY.net} ATP`;
      case 'aerobic': return `グルコース1分子あたり約 ${M.AERO.glucose} ATP
パルミチン酸1分子あたり約 ${M.AERO.palmitate}`;
      case 'share': { const t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2, a = Math.round(M.aerobicPct(t)); return `${Math.round(t)} s の全力運動：有酸素 ${a}%、無酸素 ${100 - a}%
近似値（Gastin, 2001）`; }
      case 'lactate': { const v = 8 + 8 * M.smooth(0.04, 0.8, M.U(s, 'lactate')), i = Math.min(Math.floor(v) - 8, M.STAGES.length - 1); return `${M.STAGES[i]} km/h：${f(M.LAC[i], 1)} mmol/L
LIP ${M.LIP_V} km/h · OBLA ≈ ${f(M.OBLA_V, 1)} km/h`; }
      case 'epoc': { const t = M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); return `${f(t, 1)} 分：${f(M.vo2At(t), 2)} L/min O₂
酸素不足 ${f(M.DEFICIT, 1)} L · EPOC ${f(M.EPOC, 1)} L`; }
    }
    return '';
  },
});
