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
イギリス本土植民地の入植者 ≈ ${fmt(M.popAt(y))}`; }
      case 'settle': return `ヌーベルフランスのヨーロッパ人、${M.RIVALS.newFranceYear}年頃 ≈ ${fmt(M.RIVALS.newFrance)}
イギリス本土植民地、${M.POP[M.POP.length - 1][0]}年：${fmt(M.POP_1750)}`;
      case 'regions': { const y = M.regionYear(c), last = M.COLONIES.filter(k => k[2] <= y).pop(); return `${yr(y)} · 建設された植民地：${M.COLONIES.length}のうち${M.foundedBy(y)}${last ? `
最新：${last[1]}、${last[2]}` : ''}`; }
      case 'trade': return `中間航路の船：道のりの${Math.round(M.tradeU(c, 1) * 100)}%
航海法：${M.ACTS.slice(0, 5).map(a => a[0]).join(' · ')}`;
      case 'meet': { const y = M.meetYear(c), a = M.activeEvent(y); return `${yr(y)}${a ? ` · ${a[0]}` : ''}${a ? `\n${a[7]}` : ''}`; }
      case 'slave': { const y = M.slaveYear(c), f = k => M.share(k, y).toFixed(1); return `${yr(y)} · 人口に占める黒人の割合
南部 ${f('south')}%   中部 ${f('mid')}%   ニューイングランド ${f('ne')}%`; }
      case 'culture': return `聴衆 ≈ ${fmt(M.crowdAt(c) / M.AWAKE.crowd * M.AWAKE.heard)}（フランクリン：${fmt(M.AWAKE.heard)}以上）`;
      case 'line': { const y = M.lineYear(c); return `${yr(y)}${y >= 1610 ? ` · イギリス本土植民地の人口 ${fmt(M.popAt(y))}人` : ''}`; }
      default: return '';
    }
  },
});
