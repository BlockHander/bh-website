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
      case 'sprints': return `pico ${M.P_PEAK} W → menor ${M.P_LOW} W
índice de fadiga ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "central: cérebro, medula espinhal, neurônios motores\nchega menos estímulo ao músculo" : "periférica: junção e fibra muscular\na fibra responde menos ao estímulo";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s: PCr ${f(M.pcrAt(t))}% do repouso
metade do que foi gasto volta em ${M.PCR.half} s`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min: só água ${Math.round(M.glyAt(t, M.GLY.without))}, com ${M.CARB_H} g/h ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
ilustrativo`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} × em repouso`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min: sem líquido ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · com líquido ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
ilustrativo`; }
      case 'epoc': return `rápido ${f(M.EP_FAST, 1)} L · lento ${f(M.EP_SLOW, 1)} L em ${M.EP.span} min
hipotético`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
logo em seguida · 2 h depois · pouco carboidrato`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min: ativa ${f(M.lacAt(t, M.LR.tauActive), 1)} · passiva ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
ilustrativo`; }
      case 'cold': return `água a ${M.CWI.temp} °C, ${M.CWI.min} min
menos dor muscular; pode reduzir os ganhos de força se usado sempre`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
desempenho de volta em ${o.back}`; }
    }
    return '';
  },
});
