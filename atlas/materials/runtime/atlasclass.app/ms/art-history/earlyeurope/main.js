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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} daripada ${Object.keys(M.SITE).length} karya`; }
      case 'chartres': return `bumbung kira-kira ${M.CHARTRES.vault} m tinggi
dibina semula ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} tiang
${M.LIONS.lions} singa, ${M.LIONS.channels} saluran`;
      case 'sistine': return `${M.SISTINE.scenes} adegan Genesis
${M.SISTINE.prophets} nabi, ${M.SISTINE.sibyls} sibyl`;
      case 'sabina': return `${M.SABINA.columns} tiang yang digunakan semula
c. 422–432 TM`;
      case 'hagia': return `kubah kira-kira ${M.HAGIA.d} m lebar
${M.HAGIA.windows} tingkap di tapaknya`;
      case 'cordoba': return `dimulakan ${M.CORDOBA.begun}
${M.CORDOBA.columns} tiang hari ini`;
      case 'david': return `gangsa, ${M.DAVID.cm} cm
berat pada kaki kanan`;
      case 'selim': return `kubah ${M.SELIM.d} m lebar
menara kira-kira ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
kira-kira ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} kali ganda lebih panjang daripada tinggi`;
      case 'rottgen': return `kayu bercat, kira-kira ${M.ROTTGEN.cm} cm
c. 1300–1325 TM`;
      case 'supper': return `kira-kira ${M.SUPPER.h} × ${M.SUPPER.w} cm
dipulihkan ${M.SUPPER.restored}`;
      case 'versailles': return `Dewan Cermin: kira-kira ${M.MIRRORS.m} m
${M.MIRRORS.arches} gerbang, ${M.MIRRORS.mirrors} cermin`;
      case 'mendoza': return `${M.mendozaYears(u)} daripada ${M.MENDOZA.years} tanda tahun
diasaskan ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
