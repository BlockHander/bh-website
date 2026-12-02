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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} trên 3 nguồn được nối với một luận điểm
Hàng B: ${n >= 3 ? 2 : n >= 2 ? 1 : 0} trên 2 điểm`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
đọc từ các từ bên cạnh` : `${p.cue.filter(v => v > 0.5).length} trên ${M.CONTEXT.cues.length} manh mối
từ lạ: ${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "từ tiếng Pháp → từ tiếng Anh trông giống" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "một từ đồng nguyên thật" : "một faux ami"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]} (khảo sát giả định)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `lượt ${q.k + 1} trên ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "người dẫn hỏi" : "kỹ sư trả lời"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "năm bước, theo thứ tự" : `bước ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "phủ định: ne … jamais bao quanh động từ" : "câu mệnh lệnh khẳng định ngôi tu"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "năm đoạn" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c} (${p.en})
nó ${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `bài luận mẫu: ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} trên ${M.ESSAY.points}
lập trường 1 · nguồn 2 · lập luận 2 · tổ chức 2 · ngôn ngữ 3`; }
    }
    return '';
  },
});
