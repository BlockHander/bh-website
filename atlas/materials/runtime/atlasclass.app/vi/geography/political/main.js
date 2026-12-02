// Chapter 4 of AP Human Geography: political patterns and processes (Unit 4), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y);

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21.5 : clock }),   // every run is 30 s; at 21.5 the years are late and each turn mid-way
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const e = M.coverNow(c); return `${e.name}: ${e.what}
${M.UN.members} quốc gia thành viên LHQ`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}: ${k.eg}
Người Kurd: khoảng ${M.KURDS.lo}–${M.KURDS.hi} triệu người ở ${M.KURDS.states.length} nước`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   độc lập: ${M.afFree(y)} trên ${M.AF_STATES.length} nước châu Phi
chưa độc lập: ${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `tàu cách bờ ${Math.round(d)} hải lý (${Math.round(d * M.NMI)} km): ${M.zoneAt(d)}
biên giới ${s.name}: ${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}: đỏ ${r.red} ghế, xanh lam ${r.blue}
phiếu bầu: đỏ ${M.VOTES.red}, xanh lam ${M.VOTES.blue}`; }
      case 'govern': return `các liên bang trên bản đồ: ${M.FEDERAL.length}
các nhà nước đơn nhất đã phân quyền: ${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   thành viên EU: ${M.euCount(y)}
nhà nước sinh ra từ chia tách: ${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `ly tâm ${s.out.toFixed(1)} · hướng tâm ${s.inn.toFixed(1)}
${s.net >= 0 ? "nhà nước đứng vững" : "nhà nước rạn vỡ"}`; }
      default: return '';
    }
  },
});
