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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name}(${a.zone}區)
${a.does}`; }
      case 'alveolus': return "O₂ 擴散進入血液\nCO₂ 擴散出來,進入肺泡";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "吸氣:橫膈膜收縮,體積增加,壓力下降" : "呼氣:肌肉放鬆,體積減小,壓力上升"}
內部 ${M.pressNow(u).toFixed(1)} mm Hg,外部 ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `肺內有 ${Math.round(M.spAt(t))} mL
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
肺泡 PO₂ ${M.PP.alv.o2},PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}:飽和度 ${Math.round(M.satAt(M.PP.arterial.o2))}%;PO₂ ${M.PP.venous.o2}:${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "曲線右移:釋出更多 O₂" : "正常曲線"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg,${c.rate ? `${Math.round(c.rate)} breaths/min` : "閉氣"}
${c.say}`; }
    }
    return '';
  },
});
