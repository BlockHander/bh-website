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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name} (zon ${a.zone})
${a.does}`; }
      case 'alveolus': return "O₂ meresap ke dalam darah\nCO₂ meresap keluar ke dalam alveolus";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "sedutan nafas: diafragma mengecut, isi padu naik, tekanan turun" : "hembusan nafas: otot mengendur, isi padu turun, tekanan naik"}
di dalam ${M.pressNow(u).toFixed(1)} mm Hg, di luar ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `${Math.round(M.spAt(t))} mL dalam peparu
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
PO₂ alveolus ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}: ${Math.round(M.satAt(M.PP.arterial.o2))}% tepu; PO₂ ${M.PP.venous.o2}: ${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "beralih ke kanan: lebih banyak O₂ dibebaskan" : "lengkung normal"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg, ${c.rate ? `${Math.round(c.rate)} breaths/min` : "nafas ditahan"}
${c.say}`; }
    }
    return '';
  },
});
