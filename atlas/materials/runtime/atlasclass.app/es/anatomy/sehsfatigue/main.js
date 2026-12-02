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
      case 'sprints': return `pico ${M.P_PEAK} W → mínimo ${M.P_LOW} W
índice de fatiga ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "central: cerebro, médula espinal, neuronas motoras\nllega menos impulso al músculo" : "periférica: unión y fibra muscular\nla fibra responde menos al impulso";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s: PCr ${f(M.pcrAt(t))}% del reposo
la mitad de lo usado se recupera en ${M.PCR.half} s`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min: solo agua ${Math.round(M.glyAt(t, M.GLY.without))}, con ${M.CARB_H} g/h ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
ilustrativo`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} × el reposo`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min: sin líquido ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · con líquido ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
ilustrativo`; }
      case 'epoc': return `rápido ${f(M.EP_FAST, 1)} L · lento ${f(M.EP_SLOW, 1)} L en ${M.EP.span} min
hipotético`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
de inmediato · 2 h después · pocos carbohidratos`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min: activa ${f(M.lacAt(t, M.LR.tauActive), 1)} · pasiva ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
ilustrativo`; }
      case 'cold': return `agua a ${M.CWI.temp} °C, ${M.CWI.min} min
menos dolor muscular; puede atenuar las ganancias de fuerza si se usa de forma rutinaria`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
rendimiento recuperado en ${o.back}`; }
    }
    return '';
  },
});
