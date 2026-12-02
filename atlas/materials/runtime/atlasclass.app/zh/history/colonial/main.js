// Chapter 2: Colonial America, 1607–1754, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const yr = y => Math.round(y);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 13,   // open on the map in the 1730s
  lookKeys: [],
  buildWorld,
  // the still: the map at 1754, every colony founded; the other scenes at the same moment of their runs
  state: (clock, reduced) => ({ c: reduced ? 18.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${yr(y)}
英属大陆殖民地居民 ≈ ${fmt(M.popAt(y))}`; }
      case 'settle': return `新法兰西的欧洲人，约 ${M.RIVALS.newFranceYear} ≈ ${fmt(M.RIVALS.newFrance)}
英属大陆殖民地，${M.POP[M.POP.length - 1][0]}：${fmt(M.POP_1750)}`;
      case 'regions': { const y = M.regionYear(c), last = M.COLONIES.filter(k => k[2] <= y).pop(); return `${yr(y)} · 已建立的殖民地：${M.COLONIES.length} 个中的 ${M.foundedBy(y)} 个${last ? `
最新：${last[1]}，${last[2]}` : ''}`; }
      case 'trade': return `中间航程的船：已走完 ${Math.round(M.tradeU(c, 1) * 100)}%
《航海条例》：${M.ACTS.slice(0, 5).map(a => a[0]).join(' · ')}`;
      case 'meet': { const y = M.meetYear(c), a = M.activeEvent(y); return `${yr(y)}${a ? ` · ${a[0]}` : ''}${a ? `\n${a[7]}` : ''}`; }
      case 'slave': { const y = M.slaveYear(c), f = k => M.share(k, y).toFixed(1); return `${yr(y)} · 黑人占人口比例
南部 ${f('south')}%   中部 ${f('mid')}%   新英格兰 ${f('ne')}%`; }
      case 'culture': return `听众 ≈ ${fmt(M.crowdAt(c) / M.AWAKE.crowd * M.AWAKE.heard)}（富兰克林：超过 ${fmt(M.AWAKE.heard)}）`;
      case 'line': { const y = M.lineYear(c); return `${yr(y)}${y >= 1610 ? ` · 英属大陆殖民地有 ${fmt(M.popAt(y))} 人` : ''}`; }
      default: return '';
    }
  },
});
