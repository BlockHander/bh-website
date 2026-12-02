// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `sắc độ ${d.sat < 0.02 ? "không có (xám)" : d.name} · bậc độ đậm nhạt ${d.step.toFixed(1)} (${L(d.L)}) · độ bão hòa ${pc(d.sat)}
đang thay đổi: ${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `bậc ba: ${h.slice(0, 3).join(', ')},
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "mỗi màu pha từ hai màu cơ bản bên cạnh" : "không pha từ các sắc độ khác (theo mô hình này)"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `tối đa ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} bước (${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°) tính từ màu đỏ` : "một vị trí: độ đậm nhạt và độ bão hòa làm nên sự khác biệt"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `đỏ + ${pc(M.AMOUNTS[t.j])} ${m.adds}: ${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}: ${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `ánh sáng cộng thêm: ${M.ADD.names.join(' + ')} = ${M.ADD.all}
mực trừ bớt: ${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   (các đĩa tách ra)"}`; }
      case 'temp': return "sắc độ ấm tiến lên · sắc độ lạnh lùi xa\nthật ra mọi mẫu màu đều nằm trên mặt phẳng tranh";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `hai màu xám: ${L(g[0])} trên nền đen, ${L(g[1])} trên nền trắng` : `một màu xám: ${L(g[0])} trên cả nền đen và nền trắng`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "cầu nối liền" : "cầu nối tách ra"}`; }
      case 'grey': return `trước: ${M.BEFORE.map(p => Math.round(p.L)).join(', ')} (chênh lệch ${Math.round(M.spread(M.BEFORE))})
sau: ${M.AFTER.map(p => Math.round(p.L)).join(', ')} (chênh lệch ${Math.round(M.spread(M.AFTER))})`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "lặp lại một họ màu: thống nhất\nmột điểm nhấn ấm: nhấn mạnh" : "tám màu trung tính, một màu đỏ bão hòa\nmàu đỏ là tiêu điểm";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "nằm trong RGB và CMYK\nin ra giống như trông thấy" : "nằm trong RGB, ngoài CMYK\nin ra bằng màu in được gần nhất"; }
    }
    return '';
  },
});
