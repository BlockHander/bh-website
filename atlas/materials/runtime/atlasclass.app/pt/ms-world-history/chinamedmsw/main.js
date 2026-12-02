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
      case 'map': { const y = M.yearOf(c); return `${Math.round(y)} d.C.
governo: ${M.dynName(y)}`; }
      case 'canal': return `o Grande Canal, concluído até ${M.CANAL.done}
rio Amarelo ⇄ Yangtzé`;
      case 'ts': return M.tsSong(c) > 0.5 ? `os Song, cerca de ${M.TS.song}
menor, mais rico, mais povoado` : `os Tang, cerca de ${M.TS.tang}
chegando até a Ásia Central`;
      case 'exam': return `níveis: ${M.LEVELS.map(l => l[0]).join(' → ')}
os exames duraram até ${M.EXAM.end}`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `viagem ${i + 1} de ${M.ZHENG.voyages}: ${M.VOY[i][0]}
mais distante: ${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
