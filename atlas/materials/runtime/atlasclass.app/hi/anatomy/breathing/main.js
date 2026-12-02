// Chapter 7: breathing and gas exchange, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name} (${a.zone} क्षेत्र)
${a.does}`; }
      case 'alveolus': return "O₂ रक्त में विसरित होती है\nCO₂ बाहर वायुकोशिका में विसरित होती है";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "अंतःश्वसन: डायाफ्राम संकुचित होता है, आयतन बढ़ता है, दाब घटता है" : "उच्छ्वसन: पेशियाँ शिथिल होती हैं, आयतन घटता है, दाब बढ़ता है"}
भीतर ${M.pressNow(u).toFixed(1)} mm Hg, बाहर ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `फेफड़ों में ${Math.round(M.spAt(t))} mL
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
वायुकोशिकीय PO₂ ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}: ${Math.round(M.satAt(M.PP.arterial.o2))}% संतृप्त; PO₂ ${M.PP.venous.o2}: ${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "दाईं ओर खिसका हुआ: अधिक O₂ मुक्त होती है" : "सामान्य वक्र"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg, ${c.rate ? `${Math.round(c.rate)} breaths/min` : "साँस रोकी हुई"}
${c.say}`; }
    }
    return '';
  },
});
