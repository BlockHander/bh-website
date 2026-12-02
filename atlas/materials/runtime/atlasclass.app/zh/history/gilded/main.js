// Chapter 6 of US history: the Gilded Age (Period 6, 1865–1898), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`, k = n => M.thousands(n);
const yr = y => `${Math.floor(y + 1e-3)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['west'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    const T = key => M.T(s, key);
    switch (page.scene) {
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · 铁路约 ${k(Math.round(M.trackAt(y) / 1000) * 1000)} 英里`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · 铁路 ${k(Math.round(M.trackAt(y) / 1000) * 1000)} 英里
牛群北上铁路终点站 · 矿山与新兴矿镇`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 百万(估计)" : y >= M.BISON.y1 ? `约 1,000(${M.BISON.y1} 年统计)` : "在减少(未统计)";
        return `野牛,${yr(y)}:${herd}
分配制,${yr(d)}:保留地仍由印第安人持有的占 ${pct(M.dawesKeep(T('bison')))}${L ? ` (共 ${L.total} 块地中的 ${L.left} 块)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "棉花种植" : u < 0.5 ? `采摘:${M.CROP.bales} 包` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} 包给地主(一半)` : u < 0.86 ? `${M.CROP.lien} 包给商人抵偿留置权` : "一无所剩:债务滚到下一年";
        return `${st}
路易斯安那:${k(M.LA_REG[0][1])} 名黑人选民(${M.LA_REG[0][0]})→ ${k(M.LA_REG[1][1])}(${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
美国钢产量:${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} 百万吨,${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}:标准石油公司炼制美国约 ${pct(M.stdShare(y))} 的石油
卡内基:从矿石到铁轨由一人掌控`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}:${k(M.IMM.total[d])} 名移民
旧移民 ${k(M.oldN(d))} · 新移民 ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}:来自中国 ${k(M.CHN[d])} · 来自日本 ${k(M.JPN[d])}
《排华法案》${M.EXCL.y};赫尔之家 ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
大学生:${k(M.COLLEGE[0][1])}(${M.COLLEGE[0][0]})→ ${k(M.COLLEGE[1][1])}(${M.COLLEGE[1][0]})`;
      case 'tenement': return `居民:${M.tenN(T('tenement'))}(${M.TEN.floors} 层 × ${M.TEN.apts} 套公寓)
里斯,${M.RIIS.y}:四分之三的纽约人住在廉租公寓里`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `选举人票:布赖恩 ${Math.round(v.ev.B)} · 麦金莱 ${Math.round(v.ev.M)}(获胜需 224 票)
1 盎司黄金对 ${v.oz} 盎司白银:天平接近 ${Math.round(M.MARKET_RATIO)},而不是 ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
