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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name} (vùng ${a.zone})
${a.does}`; }
      case 'alveolus': return "O₂ khuếch tán vào máu\nCO₂ khuếch tán ra phế nang";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "hít vào: cơ hoành co, thể tích tăng, áp suất giảm" : "thở ra: các cơ giãn, thể tích giảm, áp suất tăng"}
bên trong ${M.pressNow(u).toFixed(1)} mm Hg, bên ngoài ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `${Math.round(M.spAt(t))} mL trong phổi
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
PO₂ phế nang ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}: bão hòa ${Math.round(M.satAt(M.PP.arterial.o2))}%; PO₂ ${M.PP.venous.o2}: ${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "dịch sang phải: giải phóng nhiều O₂ hơn" : "đường cong bình thường"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg, ${c.rate ? `${Math.round(c.rate)} breaths/min` : "nín thở"}
${c.say}`; }
    }
    return '';
  },
});
