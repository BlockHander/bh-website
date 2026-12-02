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
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} de ${M.UNIT.works} obras`;
      case 'basin': return `latón, ${M.BASIN.d} cm de diámetro
firmado ${M.BASIN.signed} veces`;
      case 'bahram': return `folio de ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
Tabriz, ${work(189).date}`;
      case 'ardabil': return `${Math.round(100 * M.weaveU(u))}% tejido
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} millones de nudos`;
      case 'kaaba': return `circuito ${M.circuitOf(u)} de ${M.KAABA.circuits}
en sentido antihorario`;
      case 'jowo': return `${M.JOWO.rings} circuitos, en sentido horario
traída en ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
1 de ${M.GAYU.paintings} pinturas`;
      case 'petra': return `de unos ${M.PETRA.w} m de ancho
${Math.round(100 * M.cutU(u))}% de la roca cortada`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `los nichos desde ${M.BAMIYAN.destroyed}
${M.BAMIYAN.west} m y ${M.BAMIYAN.east} m` : `occidental ${M.BAMIYAN.west} m
oriental ${M.BAMIYAN.east} m`;
      case 'dome': return `cúpula de unos ${M.DOME.d} m de diámetro
${M.DOME.drum} apoyos, luego ${M.DOME.arcade}`;
      case 'quran': return `línea ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} de ${M.FOLIO.lines}
de derecha a izquierda`;
    }
    return '';
  },
});
