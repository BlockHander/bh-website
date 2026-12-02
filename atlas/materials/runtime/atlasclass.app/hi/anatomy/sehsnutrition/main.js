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
शरीर में जल ${M.BM} kg में से ${f(M.TBW)} L`; }
      case 'balance': return `प्रतिदिन, विश्राम में, अंदर ${M.IN_TOT} mL = बाहर ${M.OUT_TOT} mL
निर्गम का ${M.pct(M.OUT[0].mL, M.OUT_TOT)}% मूत्र`;
      case 'sweat': { const p = M.sweatAt(M.U(s, 'sweat')); return `${f(M.RUNW.pre - M.MASS_LOSS * p, 1)} kg · पिया ${f(M.RUNW.drink * p, 2)} L
पसीना ${M.RUNW.hours} h में ${f(M.SWEAT_L, 2)} L = ${f(M.SWEAT_RATE, 1)} L/h`; }
      case 'cell': { const n = M.naAt(M.U(s, 'cell')); return `प्लाज़्मा Na⁺ ${Math.round(n)} mmol/L (सामान्य ${M.NA.lo}–${M.NA.hi})
कोशिका का आयतन ${Math.round(100 * M.cellVol(n))}%`; }
      case 'macros': return `${M.MEAL.carb} g × 4 + ${M.MEAL.fat} g × 9 + ${M.MEAL.protein} g × 4 = ${M.MEAL_KCAL} kcal
= ${f(M.MEAL_KJ)} kJ`;
      case 'gut': return "सूक्ष्मजीव रेशे को किण्वित करते हैं\nलघु-शृंखला वसा अम्लों में";
      case 'glycogen': { const d = M.DAYS * 0.999 * M.smooth(0.03, 0.85, M.U(s, 'glycogen')); return `दिन ${f(d, 1)}: ${M.carbAt(d)}
पेशी ग्लाइकोजन सामान्य का ${f(M.glyAt(d), 2)} × (उदाहरण)`; }
      case 'atp': return M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say;
      case 'glyco': return `${M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say}
प्रति ग्लूकोज़ शुद्ध ${M.GLY.net} ATP`;
      case 'aerobic': return `प्रति ग्लूकोज़ लगभग ${M.AERO.glucose} ATP
प्रति पामिटेट लगभग ${M.AERO.palmitate}`;
      case 'share': { const t = 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2, a = Math.round(M.aerobicPct(t)); return `${Math.round(t)} s पूरे ज़ोर से: ${a}% वायवीय, ${100 - a}% अवायवीय
अनुमानित (गैस्टिन, 2001)`; }
      case 'lactate': { const v = 8 + 8 * M.smooth(0.04, 0.8, M.U(s, 'lactate')), i = Math.min(Math.floor(v) - 8, M.STAGES.length - 1); return `${M.STAGES[i]} km/h: ${f(M.LAC[i], 1)} mmol/L
LIP ${M.LIP_V} km/h · OBLA ≈ ${f(M.OBLA_V, 1)} km/h`; }
      case 'epoc': { const t = M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); return `${f(t, 1)} min: ${f(M.vo2At(t), 2)} L/min O₂
ऋण ${f(M.DEFICIT, 1)} L · EPOC ${f(M.EPOC, 1)} L`; }
    }
    return '';
  },
});
