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
      case 'map': { const y = M.yearOf(c); return `西暦${Math.round(y)}年
支配：${M.dynName(y)}`; }
      case 'canal': return `大運河、${M.CANAL.done}までに完成
黄河 ⇄ 長江`;
      case 'ts': return M.tsSong(c) > 0.5 ? `宋、${M.TS.song}ごろ
より小さく、より豊かで、より人が多い` : `唐、${M.TS.tang}ごろ
中央アジアまで広がる`;
      case 'exam': return `段階：${M.LEVELS.map(l => l[0]).join(' → ')}
科挙は${M.EXAM.end}まで続いた`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `航海${M.ZHENG.voyages}回中${i + 1}回目：${M.VOY[i][0]}
最も遠く：${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
