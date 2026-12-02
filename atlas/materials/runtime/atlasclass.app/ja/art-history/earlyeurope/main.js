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
${Object.keys(M.SITE).length}作品中${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length}作品目`; }
      case 'chartres': return `ヴォールトの高さは約${M.CHARTRES.vault} m
${M.CHARTRES.fire}–${M.CHARTRES.done}年に再建`;
      case 'alhambra': return `柱${M.LIONS.columns}本
ライオン${M.LIONS.lions}頭、水路${M.LIONS.channels}本`;
      case 'sistine': return `創世記の場面${M.SISTINE.scenes}
預言者${M.SISTINE.prophets}人、巫女${M.SISTINE.sibyls}人`;
      case 'sabina': return `再利用された柱${M.SABINA.columns}本
c. 422–432 CE`;
      case 'hagia': return `ドームの直径は約${M.HAGIA.d} m
基部に窓${M.HAGIA.windows}`;
      case 'cordoba': return `${M.CORDOBA.begun}年に着工
現在は柱${M.CORDOBA.columns}本`;
      case 'david': return `ブロンズ、${M.DAVID.cm} cm
重心は右脚にかかる`;
      case 'selim': return `ドームの直径${M.SELIM.d} m
ミナレットは約${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
長さは高さの約${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)}倍`;
      case 'rottgen': return `板絵（木）、約${M.ROTTGEN.cm} cm
c. 1300–1325 CE`;
      case 'supper': return `約${M.SUPPER.h} × ${M.SUPPER.w} cm
${M.SUPPER.restored}年に修復`;
      case 'versailles': return `鏡の間：約${M.MIRRORS.m} m
アーチ${M.MIRRORS.arches}、鏡${M.MIRRORS.mirrors}`;
      case 'mendoza': return `年の記号${M.MENDOZA.years}のうち${M.mendozaYears(u)}
${M.MENDOZA.founded}年に建設`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
