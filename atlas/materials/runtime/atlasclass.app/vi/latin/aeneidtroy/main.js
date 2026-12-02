// Chapter 4: the Aeneid, Books 1 and 2, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'voyage': { const p = M.voyageU(M.U(s, 'voyage')); return `Từ Troy đến sông Tiber: ${M.STOPS.length} chặng dừng
${p.go < 0.75 ? "Quyển 2 và 3: câu chuyện của Aeneas" : "Quyển 1, 6 và 7"}`; }
      case 'proem': return "Aeneid 1.1–11\nchủ đề · lời khấn · câu hỏi";
      case 'meter': { const p = M.meterU(M.U(s, 'meter')), k = M.ROWS[Math.min(Math.floor(p.beat * 3), 2)].k; return `${k}: ${M.PATTERN[k]} + ¯ ×
${12 + M.nDactyls(k)} âm tiết, ${M.nDactyls(k)} dactyl`; }
      case 'order': return "1.4: A B A B\nsynchysis";
      case 'storm': return "1.105: praeruptus aquae mons\ndòng kết thúc bằng một âm tiết";
      case 'simile': return "qualis … Diana\ntalis erat Dido";
      case 'horse': return "2.49: timeo Danaos\net dona ferentis";
      case 'walls': { const h = M.horseAt(M.wallsU(M.U(s, 'walls')).roll); return h.halt >= 0 && h.halt < M.HALTS ? `lần dừng ${h.halt + 1} trên ${M.HALTS}
arma dedere sonitum` : `${M.HALTS} lần dừng ở cổng
quater … substitit`; }
    }
    return '';
  },
});
