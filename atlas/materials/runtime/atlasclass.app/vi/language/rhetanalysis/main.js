// Chapter 6: the rhetorical analysis essay (AP English Language, free-response question 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `câu ${c.n}: Roosevelt ${c.name}
vì sao: ${c.why}`; }
      case 'prompt': return `bối cảnh → tình huống tu từ
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "exigence (tình huống thôi thúc): cuộc Đại suy thoái" : u < 0.6 ? "người viết đáp lại: một thông điệp" : "mục đích: niềm tin, rồi hành động"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `Hàng A: ${t.ok ? "1 điểm" : "0 điểm"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `theo diễn tiến: ${M.MOVES.length} giai đoạn, theo thứ tự` : "theo lựa chọn: mỗi đoạn một lựa chọn";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `lồng vào: ${M.EMBED_WORDS} từ, trong câu của bạn` : "thả vào: một khối, nằm ngoài câu";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `Hàng B: ${b.pts} trên 4`; }
      case 'tension': return `sự thẳng thắn ⟷ niềm tin
bản lề: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} từ
trích các câu ${p.s.join(', ')}`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} trên ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
