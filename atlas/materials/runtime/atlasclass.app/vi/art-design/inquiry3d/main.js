// Chapter 4: inquiry and investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `tác phẩm ${k + 1} trên ${M.PATH.length}: đã mở ${pc(M.removed(M.PATH[k].v))}
một sự tìm tòi xuyên suốt tất cả`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `đã ghi chép ${n} trên ${M.FORMATS.length} cách
${n ? M.FORMATS[n - 1] : "một trải nghiệm"}`; }
      case 'theme': return `chủ đề: ‘${M.THEME.name}’, không có thứ tự
sự tìm tòi: đế ${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
đầu bảng: ${M.QS[M.TOP].pot} trên 15, ‘${M.QS[M.TOP].short}’`;
      case 'cycle': { const c = M.cycleAt(s); return `trạm: ${M.STATIONS[c.k]}
vòng ${c.lap + 1} trên ${M.LAPS}`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `cùng tác phẩm, ×${c.scale}
được xem ${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `so với ${d.name}
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
một trong ${M.COMBOS} tổ hợp`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
${M.COMP.length} thành phần, ${M.LINKS} liên kết`;
    }
    return '';
  },
});
