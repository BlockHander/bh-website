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
      case 'meta': { const m = page.look.sim ? M.META.burns : M.META.s18; return `chủ thể chính: ${m.main} · chủ thể so sánh: ${m.comp}
${m.traits.filter(t => t[1]).length} nét được truyền sang, ${m.traits.filter(t => !t[1]).length} nét ở lại`; }
      case 'lit': return M.litU(M.U(s, 'lit')).swing < 0.5 ? `cách đọc: ${M.LIT.literal}` : `cách đọc: ${M.LIT.figurative}`;
      case 'conn': return `“${M.CONN.word}”: ${M.connU(M.U(s, 'conn')).filter(w => w > 0.4).length} trong ${M.CONN.rings.length} nghĩa hàm ẩn được hiện ra`;
      case 'fork': return M.forkStep(M.U(s, 'fork'));
      case 'echo': { const p = M.echoU(M.U(s, 'echo')); return `“every”: ${Math.min(p.every, M.N_EVERY)} trong ${M.N_EVERY}
các từ m-: ${Math.min(p.m, M.N_M)} trong ${M.N_M}`; }
      case 'senses': return M.SENSES.map(k => `${k} ${M.senseN(k)}`).join(' · ') + `
trong ${M.SENSE_LINES.length} dòng`;
      case 'pattern': return `hình ảnh về sự dư dả: ${Math.min(Math.floor(M.patternU(M.U(s, 'pattern'))), M.FULL.length)} trong ${M.FULL.length}`;
      case 'ctx': return `“${M.CTX.comp}”: ngữ cảnh cho đi qua
${M.CTX.traits.filter(t => t[1]).map(t => t[0]).join('; ')}`;
      case 'scale': { const w = M.scaleW(M.U(s, 'scale')); return `phóng đại ${(1 + (M.SCALE.up - 1) * w).toFixed(1)}× · nói giảm ${(1 + (M.SCALE.down - 1) * w).toFixed(2)}×
so với sự thật bình thường`; }
      case 'pers': return M.U(s, 'pers') < 0.5 ? "nhân hóa: nét người → Thần Chết" : "ngược lại: nét phi người → Scrooge";
      case 'chain': return M.chainStep(M.U(s, 'chain'));
      case 'allu': { const u = M.U(s, 'allu'); const a = M.ALLU[u < 0.46 ? 0 : 1]; return `“${a.words}” → ${M.SOURCES[a.src]}\n${a.brings.join(', ')}`; }
      case 'sym': { const u = M.U(s, 'sym'), k = M.symN(u); return `chương ${Math.floor(M.symCh(u))} trong ${M.CHAPTERS}
${k ? `chữ A: ${M.LETTER.slice(0, k).map(l => l.means).join(', ')}` : "chữ A"}`; }
      case 'motif': { const u = M.U(s, 'motif'); return `đoạn ${Math.round(M.motifP(u)) + 1} trong ${M.YGB_PARAS.length}
những dải ruy băng: ${M.motifN(u)} trong ${M.RIBBONS.length}`; }
      case 's73': return M.S73_IMG.map(c => c.comp.split(':')[0]).join(' → ') + " → tôi";
    }
    return '';
  },
});
