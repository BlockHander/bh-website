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
      case 'map': { const u = M.U(s, 'map'), k = M.regionNow(u); return `Tiếng Pháp là ngôn ngữ chính thức ở ${M.COUNTRIES} quốc gia
${M.wideU(u) > 0.5 ? "màu xanh: được nói rộng rãi, không chính thức" : k < 0 ? "các vùng sáng lên lần lượt" : `${M.REGIONS[k].name}: ${M.REGIONS[k].fr}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "sản phẩm · thực hành · quan điểm" : p.c > 0.5 ? "quan điểm: vì sao họ làm vậy" : p.b > 0.5 ? "thực hành: họ làm gì" : "sản phẩm: họ làm ra gì"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `ý chính: câu ${M.ARTICLE.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `chi tiết: các câu ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : "chi tiết: điều cho thấy nó"}`; }
      case 'chart': return `${M.SURVEY.n} gia đình (giả định)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
être: ${M.ETRE[k]} · avoir: ${M.AVOIR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `từ moi: ${t.fr}
${t.en}`; }
      case 'opinion': { const p = M.likeU(M.U(s, 'opinion')), g = M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
câu còn tiếp` : `không có từ cho “${M.GAP.missing}”
hãy mô tả nó`; }
      case 'sound': { const w = M.SOUNDS[M.turn(s, 'sound', M.SOUNDS.length).k]; return `${w.word}: ${w.rule}\n${w.why}`; }
      case 'qa': return `câu hỏi ${M.qaU(M.U(s, 'qa')).k + 1} trên ${M.QA.qs.length}
nghe ${M.QA.plays} lần · ${M.QA.seconds} giây để trả lời`;
      case 'sets': return `${M.EXAM.sets} bộ × ${M.EXAM.per} câu hỏi
nghe ${M.EXAM.listening.n} · đọc ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
