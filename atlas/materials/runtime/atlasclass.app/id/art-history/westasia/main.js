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
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} dari ${M.UNIT.works} karya`;
      case 'basin': return `kuningan, selebar ${M.BASIN.d} cm
disigin ${M.BASIN.signed} kali`;
      case 'bahram': return `folio ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
Tabriz, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% tertenun
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} juta simpul`;
      case 'kaaba': return `putaran ${M.circuitOf(u)} dari ${M.KAABA.circuits}
berlawanan arah jarum jam`;
      case 'jowo': return `${M.JOWO.rings} putaran, searah jarum jam
dibawa ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
1 dari ${M.GAYU.paintings} lukisan`;
      case 'petra': return `lebar sekitar ${M.PETRA.w} m
${Math.round(100 * M.cutU(u))}% batu dipahat`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `relung sejak ${M.BAMIYAN.destroyed}
${M.BAMIYAN.west} m dan ${M.BAMIYAN.east} m` : `barat ${M.BAMIYAN.west} m
timur ${M.BAMIYAN.east} m`;
      case 'dome': return `kubah selebar sekitar ${M.DOME.d} m
${M.DOME.drum} penopang, lalu ${M.DOME.arcade}`;
      case 'quran': return `baris ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} dari ${M.FOLIO.lines}
kanan ke kiri`;
    }
    return '';
  },
});
