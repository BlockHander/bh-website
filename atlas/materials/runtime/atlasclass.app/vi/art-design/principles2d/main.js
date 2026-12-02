// Chapter 2: principles of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "được sắp xếp: một tâm điểm, một nhịp điệu, một thứ bậc\ncùng sáu hình đó" : "rải rác: không có tâm điểm, không có nhóm\ncùng sáu hình đó";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${k} / ${M.UNI_N} ô được thay đổi
${M.uniZone(k)} (minh họa)`; }
      case 'sym': return `đối xứng: phản chiếu qua trục
tỏa tròn: lặp ${M.RADIAL.n} lần, cách nhau ${M.RAD_STEP}°`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `trái ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · phải ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)} (trọng lượng tính theo diện tích)`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `nhấn mạnh bằng ${m.name}
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `tương phản về ${c.name}: ${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `mắt ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `cao ${M.headsAt(M.U(s, 'scale')).toFixed(1)} đầu
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} in`).join(' · ')} · người xem ${M.VIEWER} in`;
      case 'fg': return `đảo ngược được: nửa ${M.fgSide(M.U(s, 'fg'))} được đọc là hình
ổn định · đảo ngược được · mơ hồ`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} rải rác
kết nối: một đường đỏ xuyên qua cả hai tác phẩm`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "chín khối bằng nhau: không có thứ bậc" : l < 0 ? `${M.LEVELS.length} levels` : `mức ${l + 1}, ${M.LEVELS[l].name}: ${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `các nét đứt phủ ${pc(M.cloCover(M.U(s, 'closure')))} vòng tròn
mắt khép các khoảng hở và theo đường`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `hồ sơ ${p.key} (giả định): điểm hàng D ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
