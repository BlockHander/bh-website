// Period 7 (1890–1945): empire, war and depression, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['cover', 'lend', 'w98', 'migr', 'west', 'wwi', 'ww2', 'post'],
  buildWorld,
  // reduced motion: c = null, and each scene shows its chosen still moment (model.js runU)
  state: (clock, reduced) => ({ c: reduced ? null : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Math.floor(Math.min(y, 1945))}: ${M.headline(y)}`; }
      case 'debate': { const u = M.debateU(c); return u < 0.6 ? "辩论,1898–99" : `参议院,1899 年 2 月 6 日:${M.TREATY.yea} 票赞成,${M.TREATY.nay} 票反对(需要 ${M.TREATY_NEED} 票)`; }
      case 'war98': { const t = M.war98Date(c); return `${M.day(t)}\n${M.event98(t)}`; }
      case 'prog': { const y = M.progYear(c); return `${Math.floor(y)}   ${M.president(y)}`; }
      case 'wwi': { const t = M.wwiDate(c); return `${M.month(t)}:${M.event14(t)}
美国远征军开赴法国 ≈ ${n(Math.round(M.aef(t) / 1000) * 1000)}`; }
      case 'migr': return `${Math.floor(M.migrYear(c))}   约 ${(M.MIGR.first / 1e6).toFixed(1)} 百万人迁往北部和西部,1910–40`;
      case 'ford': return `1913:底盘 ${M.FORD.hours1913} 小时 → 1914:${M.FORD.mins1914} 分钟
T 型车 $${M.FORD.price1908}(1908)→ $${M.FORD.price1925}(1925)`;
      case 'quota': { const w = M.quotaW(c); return w < 0.5 ? `1921 年法案:每年 ${n(M.QUOTA_TOTAL.y1921)} 个名额` : `1924 年法案:每年 ${n(M.QUOTA_TOTAL.y1924)} 个名额`; }
      case 'dep': { const u = M.depU(c), y = Math.min(1941, Math.floor(1929 + 13 * (u < 0.88 ? M.lin(0.08, 0.8, u) : 1 - M.smooth(0.88, 0.995, u)))), r = M.UNEMP.find(x => x[0] === y); return `道琼斯指数:${M.DOW[1][1]}(1929 年 9 月)→ ${M.DOW[9][1]}(1932 年 7 月)
${y}:失业率 ${r[1]}%`; }
      case 'nd': { const t = M.ndDate(c); let a = M.AGENCIES[0]; for (const x of M.AGENCIES) if (t >= x[0]) a = x; return `${M.month(t)}\n${a[1]}: ${a[3]}`; }
      case 'lend': { const t = M.lendDate(c); return `${M.month(t)}\n${M.law(t)}`; }
      case 'mob': { const y = Math.min(1945, Math.floor(M.mobYear(c))), r = M.PLANES.find(p => p[0] === y); return `${y}:制造军用飞机 ${n(r[1])} 架
${y >= 1942 ? `约 ${n(M.EO9066.n)} 名日裔美国人被迁走(1942)` : ''}`; }
      case 'ww2': { const t = M.ww2Date(c); return `${M.month(t)}\n${M.event39(t)}`; }
      case 'post': return `《联合国宪章》1945 年 6 月 26 日签署:${M.UN.signed} 个国家(${M.UN.founding} 个创始会员国)
参议院 ${M.UN.senate.join('–')} 批准`;
      case 'tl': { const y = M.tlYear(c); return `${Math.floor(Math.min(y, 1945))}   ${M.president(y)}`; }
      default: return '';
    }
  },
});
