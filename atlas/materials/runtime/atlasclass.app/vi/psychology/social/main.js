// Chapter 4: social psychology and personality, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'asch': return `Asch: ${pc(M.ASCH.conform)} câu trả lời ở các lượt then chốt theo nhóm
một mình, sai dưới ${pc(M.ASCH.alone)}`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "giải thích hành vi của người khác: do con người" : "giải thích hành vi của chính mình: do hoàn cảnh";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "bi quan: bên trong, ổn định, toàn cục" : "lạc quan: bên ngoài, không ổn định, cụ thể"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `lương của bạn $${M.COMP.you}k
lương của họ trung bình $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`; }
      case 'groups': return "nội nhóm: đa dạng\nngoại nhóm: bị coi là giống hệt nhau";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\nđộ thú vị, từ −5 đến +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "con đường trung tâm: cân nhắc lập luận\nthay đổi bền vững" : "con đường ngoại biên: dựa vào dấu hiệu bề ngoài\nthay đổi phai nhạt";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.milLeft(v)} trong ${M.MIL.n} người vẫn phục tùng`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\nđã giúp trước khi cơn co giật kết thúc";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `trung bình ủng hộ: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
trung bình phản đối: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `bạn ${a} · họ ${b} năm
(mức án giả định)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "nhu cầu chưa được đáp ứng"; }
      case 'triad': return "con người ⇄ hành vi ⇄ môi trường";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `mức kích thích ${x.toFixed(1)} trên 10
khó ${pc(M.ydPerf(x, M.YD.hard))} · dễ ${pc(M.ydPerf(x, M.YD.easy))} trên mức tốt nhất`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
