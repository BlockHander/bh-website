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
air badan ${f(M.TBW)} L daripada ${M.BM} kg`; }
      case 'balance': return `masuk ${M.IN_TOT} mL = keluar ${M.OUT_TOT} mL sehari, ketika rehat
urin ${M.pct(M.OUT[0].mL, M.OUT_TOT)}% daripada keluaran`;
      case 'sweat': { const p = M.sweatAt(M.U(s, 'sweat')); return `${f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg · minum ${f(M.RUNW.drink * p, 2)} L
peluh ${f(M.SWEAT_L, 2)} L dalam ${M.RUNW.hours} j = ${f(M.SWEAT_RATE, 1)} L/j`; }
      case 'cell': { const n = M.naAt(M.U(s, 'cell')); return `Na⁺ plasma ${Math.round(n)} mmol/L (normal ${M.NA.lo}–${M.NA.hi})
isi padu sel ${Math.round(100 * M.cellVol(n))}%`; }
      case 'macros': return `${M.MEAL.carb} g × 4 + ${M.MEAL.fat} g × 9 + ${M.MEAL.protein} g × 4 = ${M.MEAL_KCAL} kcal
= ${f(M.MEAL_KJ)} kJ`;
      case 'gut': return "mikrob menapai serat\nmenjadi asid lemak rantai pendek";
      case 'glycogen': { const d = M.DAYS * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'glycogen')); return `hari ${f(d, 1)}: ${M.carbAt(d)}
glikogen otot ${f(M.glyAt(d), 2)} × biasa (ilustrasi)`; }
      case 'atp': return M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say;
      case 'glyco': return `${M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say}
bersih ${M.GLY.net} ATP bagi setiap glukosa`;
      case 'aerobic': return `kira-kira ${M.AERO.glucose} ATP bagi setiap glukosa
kira-kira ${M.AERO.palmitate} bagi setiap palmitat`;
      case 'share': { const t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2, a = Math.round(M.aerobicPct(t)); return `${Math.round(t)} s sepenuh tenaga: ${a}% aerobik, ${100 - a}% anaerobik
anggaran (Gastin, 2001)`; }
      case 'lactate': { const v = 8 + 8 * M.smooth(0.04, 0.8, M.U(s, 'lactate')), i = Math.min(Math.floor(v) - 8, M.STAGES.length - 1); return `${M.STAGES[i]} km/j: ${f(M.LAC[i], 1)} mmol/L
LIP ${M.LIP_V} km/j · OBLA ≈ ${f(M.OBLA_V, 1)} km/j`; }
      case 'epoc': { const t = M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); return `${f(t, 1)} min: ${f(M.vo2At(t), 2)} L/min O₂
defisit ${f(M.DEFICIT, 1)} L · EPOC ${f(M.EPOC, 1)} L`; }
    }
    return '';
  },
});
