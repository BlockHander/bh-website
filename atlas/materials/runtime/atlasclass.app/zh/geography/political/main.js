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
${M.UN.members}个联合国会员国`; }
      case 'nation': { const k = M.kindNow(c); return `${k.name}：${k.eg}
库尔德人：约${M.KURDS.lo}–${M.KURDS.hi}百万，分布在${M.KURDS.states.length}个国家`; }
      case 'process': { const y = M.afYear(c); return `${Y(y)}   已独立：${M.AF_STATES.length}个非洲国家中的${M.afFree(y)}个
尚未独立：${M.AF_STATES.length - M.afFree(y)}`; }
      case 'power': { const k = M.chokeNow(c); return `${k.name}\n${k.what}`; }
      case 'types': { const b = M.BTYPES[M.btypeNow(c).k]; return `${b.name}: ${b.eg} (${b.when})\n${b.note}`; }
      case 'sea': { const d = M.shipAt(c), s = M.stageNow(c); return `船驶出${Math.round(d)}海里（${Math.round(d * M.NMI)}公里）：${M.zoneAt(d)}
边界${s.name}：${s.what}`; }
      case 'district': { const P = M.PLANS[M.planNow(c).k], r = M.seats(P); return `${P.name}：红方${r.red}席，蓝方${r.blue}席
得票：红方${M.VOTES.red}，蓝方${M.VOTES.blue}`; }
      case 'govern': return `地图上的联邦制国家：${M.FEDERAL.length}
下放了权力的单一制国家：${M.DEVOLVED.length}`;
      case 'devo': { const r = M.DEVO[M.devoNow(c).k]; return `${r.name}: ${r.f.map(i => M.FACTORS[i]).join(', ')}\n${r.what}`; }
      case 'sover': { const y = M.euYear(c); return `${Y(y)}   欧盟成员国：${M.euCount(y)}
因解体而诞生的国家：${M.newCount(y)}`; }
      case 'forces': { const s = M.sums(c); return `离心力${s.out.toFixed(1)} · 向心力${s.inn.toFixed(1)}
${s.net >= 0 ? "国家得以维系" : "国家出现裂痕"}`; }
      default: return '';
    }
  },
});
