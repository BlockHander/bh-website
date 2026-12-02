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
      case 'blood': return `血浆 ${M.SPUN.plasma}%,白细胞和血小板层 <${M.SPUN.buffy}%,红细胞 ${M.SPUN.rbc}%
血细胞比容约 ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${M.RBC.hemes} 个血红素中有 ${Math.round(L * M.RBC.hemes)} 个携带 O₂
${L > 0.5 ? "在肺中:载氧" : "在组织中:卸氧"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `${r.type} 型:血浆中有 ${r.antibodies}
可以接受来自 ${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')} 的红细胞`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
每分钟 ${M.HR} 次心跳(示意曲线)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL,${Math.round(ms)} ms
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "淋巴:从组织回流的液体\n在流向血液的途中经过淋巴结过滤";
    }
    return '';
  },
});
