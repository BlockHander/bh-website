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
      case 'blood': return `血漿 ${M.SPUN.plasma}%,白血球與血小板層 <${M.SPUN.buffy}%,紅血球 ${M.SPUN.rbc}%
血容比約 ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${M.RBC.hemes} 個血基質中,有 ${Math.round(L * M.RBC.hemes)} 個攜帶 O₂
${L > 0.5 ? "在肺中:攜帶 O₂" : "在組織中:釋出 O₂"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `${r.type} 型:血漿中有${r.antibodies}
可以接受來自${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}的紅血球`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
每分鐘 ${M.HR} 次心跳(示意曲線)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL,在 ${Math.round(ms)} ms
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "淋巴:從組織回收的液體\n在流向血液的途中,經淋巴結過濾";
    }
    return '';
  },
});
