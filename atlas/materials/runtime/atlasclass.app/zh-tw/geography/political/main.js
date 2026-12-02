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
      case 'cover': { const e = M.coverNow(c); return `${e.name}:${e.what}
聯合國會員國 ${M.UN.members} 個`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}:${k.eg}
庫德人:約 ${M.KURDS.lo}–${M.KURDS.hi} 百萬,分布在 ${M.KURDS.states.length} 個國家`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   已獨立:非洲 ${M.AF_STATES.length} 個國家中的 ${M.afFree(y)} 個
尚未獨立:${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `船離岸 ${Math.round(d)} 海里(${Math.round(d * M.NMI)} 公里):${M.zoneAt(d)}
邊界 ${s.name}:${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}:紅方 ${r.red} 席,藍方 ${r.blue} 席
得票:紅方 ${M.VOTES.red},藍方 ${M.VOTES.blue}`; }
      case 'govern': return `地圖上的聯邦國家:${M.FEDERAL.length}
下放權力的單一制國家:${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   歐盟成員:${M.euCount(y)}
因分裂而誕生的國家:${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `離心力 ${s.out.toFixed(1)} · 向心力 ${s.inn.toFixed(1)}
${s.net >= 0 ? "國家維持住了" : "國家分裂了"}`; }
      default: return '';
    }
  },
});
