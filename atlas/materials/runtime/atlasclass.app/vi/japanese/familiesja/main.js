// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `Nhật Bản: khoảng ${M.PEOPLE} triệu người
${k < 0 ? "các vùng sáng lên lần lượt" : `${M.REGIONS[k].name}: ${M.REGIONS[k].ja}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "sản phẩm · thực hành · quan điểm" : p.c > 0.5 ? "quan điểm: vì sao họ làm vậy" : p.b > 0.5 ? "thực hành: họ làm gì" : "sản phẩm: họ làm ra gì"; }
      case 'scripts': { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].ja}\n${M.SCRIPT.filter(w => w.s === M.SCRIPTS[k].key).map(w => w.w).join(' · ')}`; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `mục đích: câu ${M.LETTER.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `chi tiết: các câu ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}` : "chi tiết: nó cho bạn biết gì"}`; }
      case 'gomi': { const d = Math.min(Math.floor(7 * M.smooth(0.02, 0.88, M.U(s, 'gomi'))), 6), g = M.GOMI.find(x => x.day === d); return `${M.DAYS_EN[d]} (${M.DAYS[d]})\n${g ? `${g.en}: đưa ra trước ${M.BY}:00` : "không thu gom"}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} học sinh (giả định)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'order': { const k = M.turn(s, 'order', M.ORDERS.length).k; return `${M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')}
động từ vẫn đứng cuối`; }
      case 'waga': { const w = M.WAGA[M.wagaU(M.U(s, 'waga')).k]; return `${w.q} → ${w.a.join('')}\n${w.en}`; }
      case 'family': return M.familyU(M.U(s, 'family')).soto > 0.5 ? "gia đình của người khác (soto)\nお母さん, お父さん …" : "gia đình tôi (uchi)\n母, 父 …";
      case 'suki': { const p = M.sukiU(M.U(s, 'suki')), g = M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join('')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join('')}
câu còn tiếp` : `không có từ cho “${M.GAP.missing}”
hãy mô tả nó`; }
      case 'mora': { const m = M.MORA[M.turn(s, 'mora', M.MORA.length).k]; return `${m.a.join('')} ${m.a.length} nhịp · ${m.b.join('')} ${m.b.length}
${m.why}`; }
      case 'qa': return `câu hỏi ${M.qaU(M.U(s, 'qa')).k + 1} trên ${M.QA.qs.length}
nghe ${M.QA.plays} lần · ${M.QA.seconds} giây để trả lời`;
      case 'sets': return `${M.EXAM.sets} bộ × ${M.EXAM.per} câu hỏi
nghe ${M.EXAM.listening.n} · đọc ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
