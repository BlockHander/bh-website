// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
${M.MEALS.fr.name}: déjeuner ${M.clock(M.MEALS.fr.meals[1][1])} · ${M.MEALS.us.name}: bữa trưa ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `được nói thẳng: ${M.STORY.infer[0].says}
được suy ra: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} người trẻ (giả định)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${n} trên ${M.STEPS.length} bước
${n > M.STEP_INFER ? "bước 3: suy ra lý do" : "các mệnh lệnh, theo thứ tự"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "nghi ngờ hoặc phủ nhận: thức giả định" : "chắc chắn: thức chỉ định"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
một chủ ngữ: động từ nguyên mẫu` : `${M.EMOTION.two.words.join(' ')}
hai chủ ngữ: que + thức giả định`; }
      case 'future': return `tương lai: ${M.FUT[0]} · điều kiện: ${M.COND[0]}
kế hoạch trên trục, một giả thuyết phía trên`;
      case 'depuis': return "pendant: trong (đã xong) · il y a: cách đây · depuis: vẫn đang tiếp diễn\ntính bằng năm, hiện tại ở 0";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "một lỗi nói\nđược nghe, rồi được sửa"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
nêu tên mỗi nguồn khi bạn dùng nó`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
sản phẩm · thực hành · quan điểm`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `câu hỏi ${q.k + 1} trên ${M.QA.qs.length} · ${Math.round(M.QA.seconds * q.sweep)} trên ${M.QA.seconds} giây
nghe ${M.QA.plays} lần`; }
    }
    return '';
  },
});
