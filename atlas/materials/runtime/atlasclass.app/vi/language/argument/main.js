// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return "thuật ngữ chính: value · simplifying\nđịnh nghĩa chúng, rồi quan điểm sẽ theo sau";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Hàng A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} ngăn dẫn chứng
hiện tại: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "móng chung chung bị nứt\nmóng cụ thể vẫn vững" : "cùng một tải trọng đặt lên cả hai móng";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} / ${M.PLAN_MIN}:00
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
rộng hơn các luận điểm của nó` : `được giới hạn cho vừa với các luận điểm`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Hàng B, ${b.pts} trên 4: dẫn chứng ${b.evidence}
phần bình luận ${b.commentary}`; }
      case 'context': return "Hàng C: sophistication, 0 hoặc 1\nlập luận đặt trong một khung rộng hơn";
      case 'essay': return `${M.PARTS.length} đoạn trong khoảng ${M.PLAN[1].min} phút viết
luận đề ở đoạn đầu và, được mở rộng, ở đoạn cuối`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `bài luận mẫu: ${n} trên ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
