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
      case 'airway': { const a = M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k]; return `${a.name}（${a.zone}帯）
${a.does}`; }
      case 'alveolus': return "O₂ が血液中に拡散する\nCO₂ が肺胞へ拡散して出ていく";
      case 'boyle': { const u = M.U(s, 'boyle'), inn = Math.sin(2 * Math.PI * u) > 0; return `${inn ? "吸息：横隔膜が収縮し、容積が増え、圧力が下がる" : "呼息：筋肉がゆるみ、容積が減り、圧力が上がる"}
内側 ${M.pressNow(u).toFixed(1)} mm Hg、外側 ${M.ATM}`; }
      case 'spiro': { const t = M.U(s, 'spiro') * M.SP.span; return `肺の中に ${Math.round(M.spAt(t))} mL
${M.spSay(t)}`; }
      case 'gas': return `${M.GAS_STEPS[M.gasAt(M.U(s, 'gas'))]}
肺胞の PO₂ ${M.PP.alv.o2}、PCO₂ ${M.PP.alv.co2} mm Hg`;
      case 'curve': return `PO₂ ${M.PP.arterial.o2}：${Math.round(M.satAt(M.PP.arterial.o2))}% 飽和、PO₂ ${M.PP.venous.o2}：${Math.round(M.satAt(M.PP.venous.o2))}%
${M.shiftAt(M.U(s, 'curve')) > 0.5 ? "右にずれた：より多くの O₂ が放出される" : "通常の曲線"}`;
      case 'control': { const c = M.ctlAt(M.U(s, 'control')); return `PCO₂ ${c.co2.toFixed(0)} mm Hg、${c.rate ? `${Math.round(c.rate)} breaths/min` : "息を止めている"}
${c.say}`; }
    }
    return '';
  },
});
