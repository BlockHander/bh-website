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
      case 'map': { const y = M.yearOf(c); return `${Math.round(y)} CE
統治者:${M.dynName(y)}`; }
      case 'canal': return `大運河,${M.CANAL.done}前完工
黃河 ⇄ 長江`;
      case 'ts': return M.tsSong(c) > 0.5 ? `宋朝,約 ${M.TS.song}
領土較小,但更富庶、更擁擠` : `唐朝,約 ${M.TS.tang}
勢力延伸到中亞`;
      case 'exam': return `層級:${M.LEVELS.map(l => l[0]).join(' → ')}
科舉持續到 ${M.EXAM.end}`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `第 ${i + 1} 次航行,共 ${M.ZHENG.voyages} 次:${M.VOY[i][0]}
最遠到達:${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
