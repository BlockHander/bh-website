// Chapter 7: selected works and presenting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['rel', 'ctx'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `tác phẩm ${k + 1} / ${M.SW.works}${(page.look.rel || 0) > 0.5 ? (k < 3 ? ": có liên hệ (hình tròn đỏ)" : ": không liên quan") : ''}
Selected Works: ${M.SW.weight}% số điểm`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
chất liệu · quy trình · ý tưởng`;
      case 'rubric': { const c = M.caseAt(s); return `phần viết: ${M.WRITTEN_SHORT[c.written]}
bằng chứng ở mức ${c.level} → điểm ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} mục (giả định)
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `hãy trích nguồn và biến đổi nó
trích nguồn hình ảnh: tối đa ${M.limit('citation')} ký tự`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `bối cảnh: ${M.CONTEXT.join(', ')}
một tác phẩm được làm ra, và được xem` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
mô tả → phân tích → diễn giải → đánh giá`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `hai đèn: các mép ${pc(M.TWO_LAMP)} so với tâm` : `một đèn: mép xa ${pc(M.ONE_LAMP)} so với mép gần`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025: ${M.PASS}% đạt 3 trở lên`;
      case 'choose': return `được chọn: các tác phẩm ${M.CHOSEN.map(i => i + 1).join(', ')}
kỹ năng + tổng hợp, ý tưởng nhìn thấy được`;
    }
    return '';
  },
});
