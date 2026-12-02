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
memerintah: ${M.dynName(y)}`; }
      case 'canal': return `Terusan Besar, siap menjelang ${M.CANAL.done}
Sungai Kuning ⇄ Sungai Yangtze`;
      case 'ts': return M.tsSong(c) > 0.5 ? `Song, kira-kira ${M.TS.song}
lebih kecil, lebih kaya, lebih sesak` : `Tang, kira-kira ${M.TS.tang}
sampai jauh ke Asia Tengah`;
      case 'exam': return `peringkat: ${M.LEVELS.map(l => l[0]).join(' → ')}
peperiksaan berlangsung sehingga ${M.EXAM.end}`;
      case 'inv': return `${M.INV.length} inventions\n${M.INV.map(v => v.name.replace(/^The /, '').toLowerCase()).join(', ')}`;
      case 'mongol': { const y = M.mYear(c), e = M.mEvent(y); return `${Math.round(y)} CE${e ? `\n${e[0]}: ${e[1]}` : ''}`; }
      case 'sea': { const i = M.voyI(c); return `pelayaran ${i + 1} daripada ${M.ZHENG.voyages}: ${M.VOY[i][0]}
paling jauh: ${M.REACH[M.VOY[i][1]]}`; }
      default: return '';
    }
  },
});
