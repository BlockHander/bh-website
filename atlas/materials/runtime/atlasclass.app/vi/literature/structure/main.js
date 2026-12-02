// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `cảnh ${k} trên ${M.OED.length}: ${M.OED[k - 1].name}
${k > M.CLIMAX ? "sau cao trào: căng thẳng giảm" : "căng thẳng tăng"}` : "Oedipus the King"; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `sự kiện ${k + 1} trên ${M.NECK.length}: ${M.NECK[k].name}
mỗi sự kiện do sự kiện trước gây ra`; }
      case 'expo': return `${M.HOUR.paras.length} đoạn
gieo ở đoạn 1, đáp lại ở đoạn ${M.HOUR.end + 1}`;
      case 'conflict': return "bên ngoài: đàn ông chống lại phụ nữ\nbên trong: luật pháp chống lại lòng cảm thông";
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? "thứ tự trên trang: I, II, III\nPhần II là một đoạn hồi tưởng" : "thứ tự trong câu chuyện: II, I, III\nIII xảy ra trong một khoảnh khắc";
      case 'pace': return `${n0(M.OWL[2].words)} trên ${n0(M.OWL_WORDS)} từ
cho khoảnh khắc rơi`;
      case 'doors': return "hai cánh cửa; một cánh mở\ncâu chuyện kết thúc trước khi ta thấy";
      case 'fold': return "dòng 1–8: tuyệt vọng\ndòng 9, “Yet”: dòng 9–14, niềm vui";
      case 'contrast': return `phép đối: ${M.TWO.length} cặp cân bằng
nghịch lý: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} phép so sánh cô thua
rồi “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `dòng ${r.line + 1}: kết thúc bằng “${M.stopOf(M.FROST[r.line])}”
${M.FROST.filter(M.FULL).length} dấu chấm trong ${M.FROST.length} dòng`; }
      case 'sonnet': return `đóng: ${M.SON73.length} dòng, 4 + 4 + 4 + 2
mở: ${M.WHIT.length} dòng, không theo khuôn mẫu`;
    }
    return '';
  },
});
