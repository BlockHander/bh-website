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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name} (${a.zone} 구역)
${a.does}`; }
      case 'alveolus': return "O₂가 혈액으로 확산됩니다\nCO₂는 폐포 쪽으로 확산되어 나갑니다";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "들숨: 가로막이 수축하고, 부피가 늘고, 압력이 내려갑니다" : "날숨: 근육이 이완하고, 부피가 줄고, 압력이 올라갑니다"}
안쪽 ${M.pressNow(u).toFixed(1)} mm Hg, 바깥쪽 ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `폐 속 공기 ${Math.round(M.spAt(t))} mL
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
폐포 PO₂ ${M.PP.alv.o2}, PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}: ${Math.round(M.satAt(M.PP.arterial.o2))}% 포화, PO₂ ${M.PP.venous.o2}: ${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "오른쪽으로 이동: O₂가 더 많이 방출됩니다" : "정상 곡선"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg, ${c.rate ? `${Math.round(c.rate)} breaths/min` : "숨을 참는 중"}
${c.say}`; }
    }
    return '';
  },
});
