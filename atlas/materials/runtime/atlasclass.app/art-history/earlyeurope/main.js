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
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}\n${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} of ${Object.keys(M.SITE).length} works`; }
      case 'chartres': return `vault about ${M.CHARTRES.vault} m high\nrebuilt ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} columns\n${M.LIONS.lions} lions, ${M.LIONS.channels} channels`;
      case 'sistine': return `${M.SISTINE.scenes} Genesis scenes\n${M.SISTINE.prophets} prophets, ${M.SISTINE.sibyls} sibyls`;
      case 'sabina': return `${M.SABINA.columns} reused columns\nc. 422–432 CE`;
      case 'hagia': return `dome about ${M.HAGIA.d} m across\n${M.HAGIA.windows} windows at its base`;
      case 'cordoba': return `begun ${M.CORDOBA.begun}\n${M.CORDOBA.columns} columns today`;
      case 'david': return `bronze, ${M.DAVID.cm} cm\nweight on the right leg`;
      case 'selim': return `dome ${M.SELIM.d} m across\nminarets about ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm\nabout ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} times as long as high`;
      case 'rottgen': return `painted wood, about ${M.ROTTGEN.cm} cm\nc. 1300–1325 CE`;
      case 'supper': return `about ${M.SUPPER.h} × ${M.SUPPER.w} cm\nrestored ${M.SUPPER.restored}`;
      case 'versailles': return `Hall of Mirrors: about ${M.MIRRORS.m} m\n${M.MIRRORS.arches} arches, ${M.MIRRORS.mirrors} mirrors`;
      case 'mendoza': return `${M.mendozaYears(u)} of ${M.MENDOZA.years} year signs\nfounded ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
