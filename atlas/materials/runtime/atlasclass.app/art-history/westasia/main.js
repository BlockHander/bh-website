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
      case 'map': return `${M.fmtYear(M.mapYear(u))}\n${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} of ${M.UNIT.works} works`;
      case 'basin': return `brass, ${M.BASIN.d} cm across\nsigned ${M.BASIN.signed} times`;
      case 'bahram': return `folio ${M.BAHRAM.h} × ${M.BAHRAM.w} cm\nTabriz, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% woven\n${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} million knots`;
      case 'kaaba': return `circuit ${M.circuitOf(u)} of ${M.KAABA.circuits}\ncounterclockwise`;
      case 'jowo': return `${M.JOWO.rings} circuits, clockwise\nbrought ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm\n1 of ${M.GAYU.paintings} paintings`;
      case 'petra': return `about ${M.PETRA.w} m wide\n${Math.round(100 * M.cutU(u))}% of the rock cut away`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `the niches since ${M.BAMIYAN.destroyed}\n${M.BAMIYAN.west} m and ${M.BAMIYAN.east} m` : `western ${M.BAMIYAN.west} m\neastern ${M.BAMIYAN.east} m`;
      case 'dome': return `dome about ${M.DOME.d} m across\n${M.DOME.drum} supports, then ${M.DOME.arcade}`;
      case 'quran': return `line ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} of ${M.FOLIO.lines}\nright to left`;
    }
    return '';
  },
});
