// Chapter 4: science and technology, on the shared book.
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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "năm địa điểm khoa học\nĐức, Áo, Thụy Sĩ" : `${M.PLACES[k].name}, ${M.PLACES[k].city}
từ ${M.PLACES[k].year}`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
đọc từ các từ lân cận` : `${p.cue.filter(v => v > 0.5).length} trên ${M.CONTEXT.cues.length} manh mối
từ lạ: bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\ndanh từ cuối quyết định mạo từ" : "hai danh từ, hai mạo từ\nchúng khép lại thành một từ"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "từ tiếng Đức → từ tiếng Anh trông giống" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "một từ đồng nguyên thật" : "một từ giống mà khác nghĩa"}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]} (khảo sát giả định)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `lượt ${q.k + 1} trên ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "người dẫn hỏi" : "nhà nghiên cứu trả lời"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "năm bước, theo thứ tự" : `bước ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "điều không nên làm" : "một câu mệnh lệnh với Sie"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
tiền tố ở cuối` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
động từ nguyên mẫu, nguyên một khối`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\nbị động: wird … recycelt" : "Das Werk recycelt das Handy.\nchủ động"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} trên 3 nguồn được nối với một luận điểm
Hàng B: ${n >= 3 ? 2 : n >= 2 ? 1 : 0} trên 2 điểm`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "năm đoạn" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "không có từ nối"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `bài luận mẫu: ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} trên ${M.ESSAY.points}
lập trường 1 · nguồn 2 · lập luận 2 · tổ chức 2 · ngôn ngữ 3`; }
    }
    return '';
  },
});
