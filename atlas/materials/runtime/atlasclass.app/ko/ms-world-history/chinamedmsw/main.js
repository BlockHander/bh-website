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
통치: ${M.dynName(y)}`; }
      case 'canal': return `대운하, ${M.CANAL.done}까지 완성
황허 ⇄ 양쯔강`;
      case 'ts': return M.tsSong(c) > 0.5 ? `송나라, 약 ${M.TS.song}
더 작고, 더 부유하고, 더 붐볐음` : `당나라, 약 ${M.TS.tang}
중앙아시아까지 뻗음`;
      case 'exam': return `단계: ${M.LEVELS.map(l => l[0]).join(' → ')}
과거 시험은 ${M.EXAM.end}까지 이어졌음`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `${M.ZHENG.voyages}번의 항해 중 ${i + 1}번째: ${M.VOY[i][0]}
가장 먼 곳: ${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
