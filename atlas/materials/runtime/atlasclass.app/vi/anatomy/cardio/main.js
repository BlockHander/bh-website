// Chapter 6: blood, heart and vessels, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'blood': return `huyết tương ${M.SPUN.plasma}%, lớp bạch cầu–tiểu cầu <${M.SPUN.buffy}%, hồng cầu ${M.SPUN.rbc}%
hematocrit khoảng ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${Math.round(L * M.RBC.hemes)} trong ${M.RBC.hemes} nhóm heme mang O₂
${L > 0.5 ? "ở phổi: gắn O₂" : "ở các mô: nhả O₂"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `nhóm ${r.type}: huyết tương có ${r.antibodies}
có thể nhận hồng cầu từ ${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
${M.HR} nhịp mỗi phút (một đường minh họa)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL lúc ${Math.round(ms)} ms
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "bạch huyết: dịch được đưa trở về từ các mô\nđược lọc ở các hạch bạch huyết trên đường về máu";
    }
    return '';
  },
});
