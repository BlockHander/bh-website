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
      case 'chartres': return `abóbada com cerca de ${M.CHARTRES.vault} m de altura
reconstruída ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} colunas
${M.LIONS.lions} leões, ${M.LIONS.channels} canais`;
      case 'sistine': return `${M.SISTINE.scenes} cenas do Gênesis
${M.SISTINE.prophets} profetas, ${M.SISTINE.sibyls} sibilas`;
      case 'sabina': return `${M.SABINA.columns} colunas reaproveitadas
c. 422–432 d.C.`;
      case 'hagia': return `cúpula com cerca de ${M.HAGIA.d} m de diâmetro
${M.HAGIA.windows} janelas na base`;
      case 'cordoba': return `iniciada em ${M.CORDOBA.begun}
${M.CORDOBA.columns} colunas hoje`;
      case 'david': return `bronze, ${M.DAVID.cm} cm
peso na perna direita`;
      case 'selim': return `cúpula com ${M.SELIM.d} m de diâmetro
minaretes com cerca de ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
cerca de ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} vezes mais longa que alta`;
      case 'rottgen': return `madeira pintada, cerca de ${M.ROTTGEN.cm} cm
c. 1300–1325 d.C.`;
      case 'supper': return `cerca de ${M.SUPPER.h} × ${M.SUPPER.w} cm
restaurada em ${M.SUPPER.restored}`;
      case 'versailles': return `Galeria dos Espelhos: cerca de ${M.MIRRORS.m} m
${M.MIRRORS.arches} arcos, ${M.MIRRORS.mirrors} espelhos`;
      case 'mendoza': return `${M.mendozaYears(u)} de ${M.MENDOZA.years} sinais de anos
fundada em ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
