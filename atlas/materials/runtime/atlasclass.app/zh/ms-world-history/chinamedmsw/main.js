// World History 6–7, chapter 10: medieval China and the Mongols, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 10, PAGES, PLATES, equations: false,
  lookKeys: ['canal', 'ts'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 6 : clock }),   // 6 s: the Tang on the map, the canal half dug, the first level passed, the Mongols spreading
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.yearOf(c); return `公元 ${Math.round(y)} 年
执政：${M.dynName(y)}`; }
      case 'canal': return `大运河，${M.CANAL.done} 前完工
黄河 ⇄ 长江`;
      case 'ts': return M.tsSong(c) > 0.5 ? `宋朝，约 ${M.TS.song}
更小、更富、更拥挤` : `唐朝，约 ${M.TS.tang}
势力伸入中亚`;
      case 'exam': return `级别：${M.LEVELS.map(l => l[0]).join(' → ')}
科举一直延续到 ${M.EXAM.end}`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `第 ${i + 1} 次航行，共 ${M.ZHENG.voyages} 次：${M.VOY[i][0]}
最远到达：${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
