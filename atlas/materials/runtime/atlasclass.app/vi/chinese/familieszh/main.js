// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `Quan Thoại: chính thức ở ${M.PLACES.filter(p => p.official).length} nơi
${k < 0 ? "các địa điểm sáng lên lần lượt" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "sản phẩm · thực hành · quan điểm" : p.c > 0.5 ? "quan điểm: vì sao họ làm vậy" : p.b > 0.5 ? "thực hành: họ làm gì" : "sản phẩm: họ làm ra gì"; }
      case 'read': return `mục đích: câu ${M.LETTER.main + 1}
chi tiết: các câu ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "mục đích đến trước" : `bước ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} gia đình (giả định)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `thanh ${m.tone}, cao độ ${m.chao}` : "thanh nhẹ"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `viết ${pinyin(e.py.join(' '))}
nói ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "chủ ngữ · thời gian · nơi chốn · với ai · động từ";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
câu còn tiếp tục` : "không có từ cho nó\nhãy mô tả nó"; }
      case 'qa': return `câu hỏi ${M.qaU(M.U(s, 'qa')).k + 1} trên ${M.QA.qs.length}
nghe ${M.QA.plays} lần · ${M.QA.seconds} giây để trả lời`;
      case 'sets': return `${M.EXAM.sets} bộ × ${M.EXAM.per} câu hỏi
nghe ${M.EXAM.listening.n} · đọc ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
