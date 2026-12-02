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
      case 'cover': { const e = M.coverNow(c); return `${e.name}：${e.what}
国連加盟国 ${M.UN.members}`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}：${k.eg}
クルド人：${M.KURDS.states.length}か国に約${M.KURDS.lo}～${M.KURDS.hi}百万人`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   独立：アフリカの${M.AF_STATES.length}か国のうち${M.afFree(y)}
未独立：${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `船は沖${Math.round(d)}海里（${Math.round(d * M.NMI)} km）：${M.zoneAt(d)}
境界${s.name}：${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}：赤 ${r.red}議席、青 ${r.blue}
得票：赤 ${M.VOTES.red}、青 ${M.VOTES.blue}`; }
      case 'govern': return `地図上の連邦国家：${M.FEDERAL.length}
権限を委譲した単一国家：${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   EU加盟国：${M.euCount(y)}
分裂から生まれた国家：${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `遠心力 ${s.out.toFixed(1)} · 求心力 ${s.inn.toFixed(1)}
${s.net >= 0 ? "国家がまとまる" : "国家が割れる"}`; }
      default: return '';
    }
  },
});
