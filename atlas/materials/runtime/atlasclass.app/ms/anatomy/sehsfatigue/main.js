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
      case 'sprints': return `puncak ${M.P_PEAK} W → terendah ${M.P_LOW} W
      indeks keletihan ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "pusat: otak, saraf tunjang, neuron motor\n      kurang dorongan sampai ke otot" : "periferi: simpang dan gentian otot\n      gentian bertindak balas kurang terhadap dorongan";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s: PCr ${f(M.pcrAt(t))}% daripada rehat
      separuh daripada yang digunakan kembali dalam ${M.PCR.half} s`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min: air sahaja ${Math.round(M.glyAt(t, M.GLY.without))}, dengan ${M.CARB_H} g/j ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
      ilustrasi`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
      ${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} × rehat`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min: tiada cecair ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · cecair ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
      ilustrasi`; }
      case 'epoc': return `pantas ${f(M.EP_FAST, 1)} L · perlahan ${f(M.EP_SLOW, 1)} L dalam ${M.EP.span} min
      hipotetik`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} j: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
      serta-merta · lewat 2 j · karbohidrat rendah`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min: aktif ${f(M.lacAt(t, M.LR.tauActive), 1)} · pasif ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
      ilustrasi`; }
      case 'cold': return `air ${M.CWI.temp} °C, ${M.CWI.min} min
      kurang sakit otot; boleh menumpulkan peningkatan kekuatan jika digunakan secara rutin`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
      prestasi kembali dalam ${o.back}`; }
    }
    return '';
  },
});
