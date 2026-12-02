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
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · 鐵路約 ${k(Math.round(M.trackAt(y) / 1000) * 1000)} 英里`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · 鐵路 ${k(Math.round(M.trackAt(y) / 1000) * 1000)} 英里
牛群北上運往鐵路終點站 · 礦場與礦業新城`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 百萬頭(估計)" : y >= M.BISON.y1 ? `約 1,000 頭(${M.BISON.y1}年統計)` : "持續減少(未統計)";
        return `野牛,${yr(y)}:${herd}
分配地,${yr(d)}:保留區仍由印第安人持有的土地占 ${pct(M.dawesKeep(T('bison')))}${L ? `(${L.total} 塊地中的 ${L.left} 塊)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "棉花生長中" : u < 0.5 ? `已採收:${M.CROP.bales} 包` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} 包交給地主(一半)` : u < 0.86 ? `${M.CROP.lien} 包交給商人抵償留置權` : "一無所剩:債務留到下一年";
        return `${st}
路易斯安那:黑人選民 ${k(M.LA_REG[0][1])}(${M.LA_REG[0][0]})→ ${k(M.LA_REG[1][1])}(${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
美國鋼產量:${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} 百萬噸,${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}:標準石油煉製美國約 ${pct(M.stdShare(y))} 的石油
卡內基:從礦石到鐵軌由同一個老闆掌握`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}:${k(M.IMM.total[d])} 名移民
舊移民 ${k(M.oldN(d))} · 新移民 ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}:來自中國 ${k(M.CHN[d])} · 來自日本 ${k(M.JPN[d])}
排華法案 ${M.EXCL.y};赫爾之家 ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
大學生:${k(M.COLLEGE[0][1])}(${M.COLLEGE[0][0]})→ ${k(M.COLLEGE[1][1])}(${M.COLLEGE[1][0]})`;
      case 'tenement': return `住戶:${M.tenN(T('tenement'))}(${M.TEN.floors} 層 × ${M.TEN.apts} 戶)
里斯,${M.RIIS.y}:四分之三的紐約人住在廉價公寓`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `選舉人票:布萊恩 ${Math.round(v.ev.B)} · 麥金利 ${Math.round(v.ev.M)}(224 票當選)
1 盎司黃金對 ${v.oz} 盎司白銀:天平大約平衡在 ${Math.round(M.MARKET_RATIO)},而不是 ${M.MINT_RATIO}`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
