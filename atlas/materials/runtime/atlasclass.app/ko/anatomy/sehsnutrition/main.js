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
체수분 ${f(M.TBW)} L, 체중 ${M.BM} kg 중`; }
      case 'balance': return `하루 섭취 ${M.IN_TOT} mL = 배출 ${M.OUT_TOT} mL, 안정 시
소변은 배출량의 ${M.pct(M.OUT[0].mL, M.OUT_TOT)}%`;
      case 'sweat': { const p = M.sweatAt(M.U(s, 'sweat')); return `${f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg · 마신 물 ${f(M.RUNW.drink * p, 2)} L
${M.RUNW.hours} h 동안 땀 ${f(M.SWEAT_L, 2)} L = ${f(M.SWEAT_RATE, 1)} L/h`; }
      case 'cell': { const n = M.naAt(M.U(s, 'cell')); return `혈장 Na⁺ ${Math.round(n)} mmol/L (정상 ${M.NA.lo}–${M.NA.hi})
세포 부피 ${Math.round(100 * M.cellVol(n))}%`; }
      case 'macros': return `${M.MEAL.carb} g × 4 + ${M.MEAL.fat} g × 9 + ${M.MEAL.protein} g × 4 = ${M.MEAL_KCAL} kcal
= ${f(M.MEAL_KJ)} kJ`;
      case 'gut': return "미생물이 식이섬유를 발효해\n단쇄 지방산을 만듦";
      case 'glycogen': { const d = M.DAYS * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'glycogen')); return `${f(d, 1)}일째: ${M.carbAt(d)}
근육 글리코겐은 평소의 ${f(M.glyAt(d), 2)}배(예시)`; }
      case 'atp': return M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say;
      case 'glyco': return `${M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say}
포도당 하나당 순 ${M.GLY.net} ATP`;
      case 'aerobic': return `포도당 하나당 약 ${M.AERO.glucose} ATP
팔미트산 하나당 약 ${M.AERO.palmitate}`;
      case 'share': { const t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2, a = Math.round(M.aerobicPct(t)); return `${Math.round(t)} s 전력 운동: 유산소 ${a}%, 무산소 ${100 - a}%
근삿값(Gastin, 2001)`; }
      case 'lactate': { const v = 8 + 8 * M.smooth(0.04, 0.8, M.U(s, 'lactate')), i = Math.min(Math.floor(v) - 8, M.STAGES.length - 1); return `${M.STAGES[i]} km/h: ${f(M.LAC[i], 1)} mmol/L
LIP ${M.LIP_V} km/h · OBLA ≈ ${f(M.OBLA_V, 1)} km/h`; }
      case 'epoc': { const t = M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); return `${f(t, 1)}분: O₂ ${f(M.vo2At(t), 2)} L/min
결핍 ${f(M.DEFICIT, 1)} L · EPOC ${f(M.EPOC, 1)} L`; }
    }
    return '';
  },
});
