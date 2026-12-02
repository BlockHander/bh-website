// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}
thấy ${m.sees}; biết ${m.knows}`; }
      case 'voice': return "Poe viết trang giấy; người kể chuyện nói nó\nvới một “you” nghĩ ông ta điên";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `dòng ${a.i + 1}: ${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} nhịp${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (${M.MAN_BEATS[a.i] - 1} dấu gạch ngang${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "Jane, mười năm sau khi cưới, quay sang người đọc" : `khoảng cách: ${M.distName(M.distU(M.U(s, 'distance')))}
chi tiết được thể hiện: ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} trên ${M.DETAILS}`;
      case 'stream': return "một mạch suy nghĩ liên tục\nbây giờ → Bourton → Peter Walsh → bây giờ";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `từ đã đọc: ${k} trên ${M.TONE_WORDS.length}
giọng điệu: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `lời của người kể chuyện: ${M.tilesIn(u, M.DICTION.gilman.length)}
từ giản dị: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} câu, ${M.CLAUSES.length} mệnh đề, không có động từ chính
“fog” ${M.FOG_ALL} lần; ${M.FOG_OPEN} mệnh đề mở đầu bằng nó`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `dòng ${a.line} trên ${M.DUCHESS.lines.length}
về: ${d.name}`; }
      case 'gap': return `nói: bình tĩnh
cho thấy: ${M.agitIn(M.U(s, 'gap'))} trên ${M.AGIT_N} dấu hiệu kích động`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `dòng ${i + 1}: ${M.RUINED_WHO[i] === 'friend' ? "người bạn" : '’Melia'}
người bạn ${M.RUIN_COUNT.friend} dòng · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "đỏ: cậu bé, khi đó · xanh: người đàn ông, bây giờ\nmột minh họa, không phải một phép đo";
    }
    return '';
  },
});
