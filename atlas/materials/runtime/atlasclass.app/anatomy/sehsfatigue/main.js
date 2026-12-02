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
      case 'sprints': return `peak ${M.P_PEAK} W → lowest ${M.P_LOW} W\nfatigue index ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? 'central: brain, spinal cord, motor neurons\nless drive reaches the muscle' : 'peripheral: junction and muscle fiber\nthe fiber responds less to the drive';
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s: PCr ${f(M.pcrAt(t))}% of rest\nhalf of what was used is back in ${M.PCR.half} s`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min: water only ${Math.round(M.glyAt(t, M.GLY.without))}, with ${M.CARB_H} g/h ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg\nillustrative`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L\n${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} × resting`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min: no fluid ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · fluid ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C\nillustrative`; }
      case 'epoc': return `fast ${f(M.EP_FAST, 1)} L · slow ${f(M.EP_SLOW, 1)} L over ${M.EP.span} min\nhypothetical`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg\nstraight away · 2 h late · low carbohydrate`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min: active ${f(M.lacAt(t, M.LR.tauActive), 1)} · passive ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L\nillustrative`; }
      case 'cold': return `${M.CWI.temp} °C water, ${M.CWI.min} min\nless soreness; may blunt strength gains if used routinely`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}\nperformance back in ${o.back}`; }
    }
    return '';
  },
});
