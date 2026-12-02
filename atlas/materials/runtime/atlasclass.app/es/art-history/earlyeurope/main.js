// Unit 3 of AP Art History: Early Europe and Colonial Americas, 200–1750 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

// the work on each scene's page, for the readouts that just name its date and medium
const WORK_OF = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
const dm = n => `${work(n).date.split(/; |\. (?=[A-Z])/)[0]}\n${work(n).medium.split(/[;,(]/)[0].trim().toLowerCase()}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} de ${Object.keys(M.SITE).length} obras`; }
      case 'chartres': return `bóveda de unos ${M.CHARTRES.vault} m de alto
reconstruida en ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} columnas
${M.LIONS.lions} leones, ${M.LIONS.channels} canales`;
      case 'sistine': return `${M.SISTINE.scenes} escenas del Génesis
${M.SISTINE.prophets} profetas, ${M.SISTINE.sibyls} sibilas`;
      case 'sabina': return `${M.SABINA.columns} columnas reutilizadas
ca. 422–432 d. C.`;
      case 'hagia': return `cúpula de unos ${M.HAGIA.d} m de ancho
${M.HAGIA.windows} ventanas en su base`;
      case 'cordoba': return `iniciada en ${M.CORDOBA.begun}
${M.CORDOBA.columns} columnas hoy`;
      case 'david': return `bronce, ${M.DAVID.cm} cm
peso sobre la pierna derecha`;
      case 'selim': return `cúpula de ${M.SELIM.d} m de ancho
minaretes de unos ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
unas ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} veces más larga que alta`;
      case 'rottgen': return `madera pintada, unos ${M.ROTTGEN.cm} cm
ca. 1300–1325 d. C.`;
      case 'supper': return `unos ${M.SUPPER.h} × ${M.SUPPER.w} cm
restaurado en ${M.SUPPER.restored}`;
      case 'versailles': return `Galería de los Espejos: unos ${M.MIRRORS.m} m
${M.MIRRORS.arches} arcos, ${M.MIRRORS.mirrors} espejos`;
      case 'mendoza': return `${M.mendozaYears(u)} de ${M.MENDOZA.years} signos de años
fundada en ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
