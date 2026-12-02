// Chapter 5: figurative language, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['sim'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `主要对象：${m.main} · 比较对象：${m.comp}
${m.traits.filter(t => t[1]).length} 个特质转移过去，${m.traits.filter(t => !t[1]).length} 个留在原处`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `解读：${M.LIT.literal}` : `解读：${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”：显示了 ${M.CONN.rings.length} 个内涵中的 ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} 个`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”：${Math.min(p.every, M.N_EVERY)} / ${M.N_EVERY}
m- 开头的词：${Math.min(p.m, M.N_M)} / ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
共 ${M.SENSE_LINES.length} 行`;
      case 'pattern': return `充裕的意象：${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} / ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”：语境放行了
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `夸张 ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · 轻描淡写 ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
相对于朴素事实`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "拟人：人的特质 → Death" : "反过来：非人的特质 → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `第 ${Math.floor(M.symCh(u))} 章 / 共 ${M.CHAPTERS} 章
${k ? `the A：${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "the A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `第 ${Math.round(M.motifP(u)) + 1} 段 / 共 ${M.YGB_PARAS.length} 段
丝带：${M.motifN(u)} / ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → 我";
    }
    return '';
  },
});
