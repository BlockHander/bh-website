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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name} (${a.zone} zone)\n${a.does}`; }
      case 'alveolus': return 'O₂ diffuses into the blood\nCO₂ diffuses out into the alveolus';
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? 'inspiration: diaphragm contracts, volume up, pressure down' : 'expiration: muscles relax, volume down, pressure up'}\ninside ${M.pressNow(u).toFixed(1)} mm Hg, outside ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `${Math.round(M.spAt(t))} mL in the lungs\n${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}\nalveolar PO₂ ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}: ${Math.round(M.satAt(M.PP.arterial.o2))}% saturated; PO₂ ${M.PP.venous.o2}: ${Math.round(M.satAt(M.PP.venous.o2))}%\n${M.shiftAt(M.U(s, 'curve')) > 0.5 ? 'shifted right: more O₂ released' : 'normal curve'}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg, ${c.rate ? `${Math.round(c.rate)} breaths/min` : 'breath held'}\n${c.say}`; }
    }
    return '';
  },
});
