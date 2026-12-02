// Unit 7 of AP Art History: West and Central Asia, 500 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} daripada ${M.UNIT.works} karya`;
      case 'basin': return `loyang, ${M.BASIN.d} cm lebar
disertakan tandatangan ${M.BASIN.signed} kali`;
      case 'bahram': return `folio ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
Tabriz, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% ditenun
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} juta simpulan`;
      case 'kaaba': return `lingkaran ${M.circuitOf(u)} daripada ${M.KAABA.circuits}
berlawanan arah jam`;
      case 'jowo': return `${M.JOWO.rings} lingkaran, mengikut arah jam
dibawa ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
1 daripada ${M.GAYU.paintings} lukisan`;
      case 'petra': return `kira-kira ${M.PETRA.w} m lebar
${Math.round(100 * M.cutU(u))}% batu dipotong`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `relung sejak ${M.BAMIYAN.destroyed}
${M.BAMIYAN.west} m dan ${M.BAMIYAN.east} m` : `barat ${M.BAMIYAN.west} m
timur ${M.BAMIYAN.east} m`;
      case 'dome': return `kubah kira-kira ${M.DOME.d} m lebar
${M.DOME.drum} penyokong, kemudian ${M.DOME.arcade}`;
      case 'quran': return `baris ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} daripada ${M.FOLIO.lines}
kanan ke kiri`;
    }
    return '';
  },
});
