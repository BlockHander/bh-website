// Chapter 6: literary argument, on the shared book.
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
      case 'arch': return page.lit === 'bare' ? "bằng chứng không có commentary\nkhông giữ được một luận điểm" : "luận điểm ← luận cứ ← bằng chứng\ncommentary nối từng cái với cái tiếp theo";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "tóm tắt: kể lại, dòng này đến dòng khác" : `luận cứ: dựng từ ${M.CHARIOT_EV.length} chi tiết, kết hợp với nhau`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `câu ${n + 1} trong ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "văn bản chống lại cách đọc" : "bằng chứng → một cách đọc đầu tiên → quay lại văn bản") : "cách đọc đã được sửa; bằng chứng khớp"; }
      case 'thesis': return "trái: gọi tên thủ pháp\nphải: một luận cứ mà các phần dẫn tiếp nhau";
      case 'path': return `${M.PATH.length} luận cứ theo thứ tự → luận điểm`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `bằng chứng có thể ${u.key}:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: ngang hàng · although, because: không ngang hàng";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `phút ${Math.floor(m)} trong ${M.CLOCK_MIN}
${c.name} (${c.min} phút)`; }
      case 'prompt': return `đoạn văn xuôi: ${M.LEN.prose[0]}–${M.LEN.prose[1]} từ
đỏ: phần thay đổi mỗi năm`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "một bản tóm tắt: và rồi … và rồi …" : `${M.WHOLE.length} khoảnh khắc → một cách diễn giải toàn tác phẩm`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.total(e)} trong ${M.MAX}
luận điểm ${e.s[0]} · bằng chứng và commentary ${e.s[1]} · sophistication ${e.s[2]}`; }
    }
    return '';
  },
});
