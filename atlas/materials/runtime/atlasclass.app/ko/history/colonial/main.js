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
영국령 본토 식민지 주민 ≈ ${fmt(M.popAt(y))}`; }
      case 'settle': return `뉴프랑스의 유럽인, ${M.RIVALS.newFranceYear}년경 ≈ ${fmt(M.RIVALS.newFrance)}
영국령 본토 식민지에서는 ${M.POP[M.POP.length - 1][0]}: ${fmt(M.POP_1750)}`;
      case 'regions': { const y = M.regionYear(c), last = M.COLONIES.filter(k => k[2] <= y).pop(); return `${yr(y)} · 건설된 식민지: ${M.COLONIES.length}개 중 ${M.foundedBy(y)}개${last ? `
최근: ${last[1]}, ${last[2]}` : ''}`; }
      case 'trade': return `중간 항로 선박: 항로의 ${Math.round(M.tradeU(c, 1) * 100)}% 지점
항해법: ${M.ACTS.slice(0, 5).map(a => a[0]).join(' · ')}`;
      case 'meet': { const y = M.meetYear(c), a = M.activeEvent(y); return `${yr(y)}${a ? ` · ${a[0]}` : ''}${a ? `\n${a[7]}` : ''}`; }
      case 'slave': { const y = M.slaveYear(c), f = k => M.share(k, y).toFixed(1); return `${yr(y)} · 흑인 인구 비율
남부 ${f('south')}%   중부 ${f('mid')}%   뉴잉글랜드 ${f('ne')}%`; }
      case 'culture': return `청중 ≈ ${fmt(M.crowdAt(c) / M.AWAKE.crowd * M.AWAKE.heard)} (프랭클린: ${fmt(M.AWAKE.heard)} 이상)`;
      case 'line': { const y = M.lineYear(c); return `${yr(y)}${y >= 1610 ? ` · 영국령 본토 식민지 인구 ${fmt(M.popAt(y))}명` : ''}`; }
      default: return '';
    }
  },
});
