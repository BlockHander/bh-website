// Chapter 2: setting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const hm = m => { const t = 210 + m; return `${Math.floor(t / 60) % 12 || 12}:${String(Math.round(t % 60)).padStart(2, '0')}`; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['walk'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'contrast': { const u = M.U(s, 'contrast'); return `Catherine: ${u < 0.4 ? "ngoài đồng hoang" : u < 0.6 ? `${M.GRANGE_WEEKS} tuần ở Grange` : "về nhà, đã đổi khác"}
bão tố và hoang dã · nơi trú ẩn và cách cư xử`; }
      case 'nest': { const p = M.nestU(M.U(s, 'nest')), k = p.tier.filter(t => t > 0.6).length; return `ở đâu: ${k ? M.PLACES[k - 1] : '…'}
khi nào: ${p.lamps > 0.5 ? M.TIMES[2] : M.TIMES[1]}`; }
      case 'slope': return page.look.walk ? "xuống đồi, lúc chạng vạng\ntừ bữa tiệc đến nhà người đàn ông đã chết" : "lên dốc: nhà Sheridan\nở dưới cùng: con hẻm";
      case 'usher': { const k = Math.min(Math.floor(M.usherU(M.U(s, 'usher')).go), M.USHER_MARKS); return `${k} trên ${M.USHER_MARKS} cụm từ đang tác động
tâm trạng: ${k < M.USHER_MARKS ? 'gathering' : 'gloom'}`; }
      case 'heath': { const t = M.heathT(M.U(s, 'heath')); return `${hm(t)} giờ chiều
bầu trời ${Math.round(100 * M.skyB(t))}% · đồng hoang ${Math.round(100 * M.heathB(t))}%`; }
      case 'room': { const k = Math.min(Math.floor(M.roomU(M.U(s, 'room')).go + 0.2), M.ROOM.length); return k ? `${M.ROOM[k - 1].what}\n→ ${M.ROOM[k - 1].says}` : "căn phòng\n→ người phụ nữ trong đó"; }
      case 'tree': { const p = M.treeU(M.U(s, 'tree')); return p.view > 0.5 ? "ở trên đỉnh\n“a vast and awesome world”" : `đang leo: ${Math.round(100 * p.climb)}%
cây sồi, rồi cây thông`; }
      case 'city': return M.U(s, 'city') < 0.5 ? `Wordsworth, ${M.POEM_YEARS.wordsworth}: bình minh, từ cây cầu
“A sight so touching in its majesty”` : `Blake, ${M.POEM_YEARS.blake}: nửa đêm, trên phố
“Marks of weakness, marks of woe”`;
      case 'fog': return M.fogU(M.U(s, 'fog')).sym > 0.5 ? "sương mù tượng trưng cho\nsự rối ren của tòa án" : "“Fog everywhere”\ndày đặc nhất ở tòa án";
      case 'woods': { const p = M.woodsU(M.U(s, 'woods')); return p.leave > 0.05 ? "“miles to go before I sleep”\ncon đường: bổn phận" : "“The darkest evening of the year”\nkhu rừng: sự nghỉ ngơi"; }
      case 'stage': return "Trifles (1916), phần mở đầu\nđàn ông: cái bếp · phụ nữ: cái cửa";
      case 'claim': { const p = M.claimU(M.U(s, 'claim')); return p.claim > 0.5 ? "chi tiết → chức năng → luận cứ\nmột cách diễn giải bảo vệ được" : `${Math.min(Math.floor(p.go), M.CLAIM_MARKS)} trên ${M.CLAIM_MARKS} chi tiết được gom lại`; }
    }
    return '';
  },
});
