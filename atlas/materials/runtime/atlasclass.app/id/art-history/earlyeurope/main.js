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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} dari ${Object.keys(M.SITE).length} karya`; }
      case 'chartres': return `kubah setinggi sekitar ${M.CHARTRES.vault} m
dibangun kembali ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} kolom
${M.LIONS.lions} singa, ${M.LIONS.channels} saluran`;
      case 'sistine': return `${M.SISTINE.scenes} adegan Kejadian
${M.SISTINE.prophets} nabi, ${M.SISTINE.sibyls} sibyl`;
      case 'sabina': return `${M.SABINA.columns} kolom yang dipakai ulang
c. 422–432 M`;
      case 'hagia': return `kubah selebar sekitar ${M.HAGIA.d} m
${M.HAGIA.windows} jendela di dasarnya`;
      case 'cordoba': return `dimulai ${M.CORDOBA.begun}
${M.CORDOBA.columns} kolom saat ini`;
      case 'david': return `perunggu, ${M.DAVID.cm} cm
bobot pada kaki kanan`;
      case 'selim': return `kubah selebar ${M.SELIM.d} m
menara sekitar ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
sekitar ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} kali lebih panjang daripada tingginya`;
      case 'rottgen': return `kayu berlukis, sekitar ${M.ROTTGEN.cm} cm
c. 1300–1325 M`;
      case 'supper': return `sekitar ${M.SUPPER.h} × ${M.SUPPER.w} cm
dipugar ${M.SUPPER.restored}`;
      case 'versailles': return `Galeri Cermin: sekitar ${M.MIRRORS.m} m
${M.MIRRORS.arches} lengkung, ${M.MIRRORS.mirrors} cermin`;
      case 'mendoza': return `${M.mendozaYears(u)} dari ${M.MENDOZA.years} tanda tahun
didirikan ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
