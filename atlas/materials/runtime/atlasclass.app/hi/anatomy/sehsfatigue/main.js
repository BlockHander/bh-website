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
      case 'sprints': return `शिखर ${M.P_PEAK} W → न्यूनतम ${M.P_LOW} W
थकान सूचकांक ${f(M.FI, 1)}%`;
      case 'chain': return M.frac(M.clk(s, 'chain') / M.RUN.chain) < 0.5 ? "केंद्रीय: मस्तिष्क, मेरुरज्जु, प्रेरक तंत्रिकाएँ\nपेशी तक कम संकेत पहुँचता है" : "परिधीय: संधि और पेशी तंतु\nतंतु संकेत पर कम प्रतिक्रिया देता है";
      case 'pcr': { const t = tr(s, 'pcr', 0, M.PCR.span); return `${Math.round(t)} s: PCr विश्राम का ${f(M.pcrAt(t))}%
जितना उपयोग हुआ उसका आधा ${M.PCR.half} s में वापस`; }
      case 'glycogen': { const t = tr(s, 'glycogen', 0, M.GLY.span); return `${Math.round(t)} min: केवल पानी ${Math.round(M.glyAt(t, M.GLY.without))}, ${M.CARB_H} g/h के साथ ${Math.round(M.glyAt(t, M.GLY.with))} mmol/kg
उदाहरणात्मक`; }
      case 'acid': { const ph = M.phAt(M.U(s, 'acid')); return `pH ${f(ph, 2)}: [H⁺] ${Math.round(M.hplus(ph))} nmol/L
विश्राम का ${f(M.hplus(ph) / M.hplus(M.PH.rest), 2)} ×`; }
      case 'heat': { const t = tr(s, 'heat', 0, M.HEAT.span); return `${Math.round(t)} min: तरल के बिना ${f(M.coreAt(t, M.HEAT.dry), 1)} °C · तरल के साथ ${f(M.coreAt(t, M.HEAT.fluids), 1)} °C
उदाहरणात्मक`; }
      case 'epoc': return `तेज़ ${f(M.EP_FAST, 1)} L · धीमा ${f(M.EP_SLOW, 1)} L, ${M.EP.span} min में
काल्पनिक`;
      case 'resynth': { const t = tr(s, 'resynth', 0, M.RS.span); return `${Math.round(t)} h: ${M.RS_PLANS.map(p => Math.round(M.rsAt(p, t))).join(' · ')} mmol/kg
तुरंत · 2 h देर से · कम कार्बोहाइड्रेट`; }
      case 'lactate': { const t = tr(s, 'lactate', 0, M.LR.span); return `${Math.round(t)} min: सक्रिय ${f(M.lacAt(t, M.LR.tauActive), 1)} · निष्क्रिय ${f(M.lacAt(t, M.LR.tauPassive), 1)} mmol/L
उदाहरणात्मक`; }
      case 'cold': return `${M.CWI.temp} °C पानी, ${M.CWI.min} min
दर्द कम; नियमित उपयोग से शक्ति-वृद्धि कुंद हो सकती है`;
      case 'over': { const o = M.OVER[M.cycle(s, 'over', 3).k]; return `${o.name}
प्रदर्शन ${o.back} में वापस`; }
    }
    return '';
  },
});
