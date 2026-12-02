// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}
exigence → người viết → thông điệp → thính giả, trong bối cảnh`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "exigence: một sự kiện\nchưa được đáp lại" : "exigence chạm tới người viết\nmột văn bản bắt đầu";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `mục đích ${t.k + 1} trên ${M.AIMS.length}: ${M.AIMS[t.k].name}
các mục đích trước vẫn đã đạt`; }
      case 'crowd': return page.look.appeal ? `${M.SHARE} trên ${M.CROWD_N} giữ giá trị được kêu gọi
họ quay về phía thông điệp` : `${M.CROWD_N} người trong ${M.GROUPS.length} nhóm
giá trị chung và giá trị riêng`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "nó vững: thông điệp đi qua" : "không có gì để dựa vào: nó sập"}`; }
      case 'two': return `một luận điểm
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "và lần nữa";
      case 'objection': { const k = M.objAt(s).k; return `phản đối ${k + 1} trên ${M.OBJ.n}: “${M.OBJECTIONS[k]}”
đáp lại: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `đang thử (${M.CANDS[i]})
${i === M.FIT_KEY ? "hợp với mục đích và thính giả" : "một câu hay, nhầm việc"}`; }
    }
    return '';
  },
});
