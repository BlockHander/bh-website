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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name}(${a.zone}区)
${a.does}`; }
      case 'alveolus': return "O₂ 扩散进入血液\nCO₂ 扩散出来进入肺泡";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "吸气:膈收缩,容积增大,压强降低" : "呼气:肌肉舒张,容积减小,压强升高"}
内部 ${M.pressNow(u).toFixed(1)} mm Hg,外部 ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `肺内有 ${Math.round(M.spAt(t))} mL
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
肺泡 PO₂ ${M.PP.alv.o2},PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}:饱和度 ${Math.round(M.satAt(M.PP.arterial.o2))}%;PO₂ ${M.PP.venous.o2}:${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "右移:释放更多 O₂" : "正常曲线"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg,${c.rate ? `${Math.round(c.rate)} breaths/min` : "屏气"}
${c.say}`; }
    }
    return '';
  },
});
