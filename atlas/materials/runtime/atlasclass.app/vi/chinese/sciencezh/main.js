// Chapter 4: science and technology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `bốn phát minh vĩ đại
${k < 0 ? "được chiếu sáng lần lượt từng cái" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "sản phẩm · thực hành · quan điểm" : p.c > 0.5 ? "quan điểm: sự tiện lợi" : p.b > 0.5 ? "thực hành: thanh toán bằng cách quét mã" : "sản phẩm: mã QR"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `từ: câu ${M.ARTICLE.word + 1}
manh mối: các câu ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} luận điểm, ${M.LINK.rows.length} hàng
${M.LINK.n} người trưởng thành (giả định)`;
      case 'report': return `bằng xe buýt ${M.TRIP.before} giờ · bằng tàu ${M.TRIP.after} giờ
tiết kiệm ${M.TRIP.before - M.TRIP.after} giờ`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `dòng ${k + 1} trên ${M.TALK.length}
${M.TALK[k][0] === 'A' ? "bạn cùng lớp" : "Xiaomei"} đang nói`; }
      case 'ad': return `người đọc: ${M.AD.buyer}
người dùng: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "gửi hiệu trưởng: 您, một chức danh, 此致 敬礼" : "gửi bạn bè: 你, một cái tên, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "Phần I: 4 câu hỏi, 50%\nnói 35% · viết 15%";
    }
    return '';
  },
});
