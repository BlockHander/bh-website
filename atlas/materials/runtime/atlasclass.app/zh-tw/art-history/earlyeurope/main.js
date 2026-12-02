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
第 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} 件，共 ${Object.keys(M.SITE).length} 件作品`; }
      case 'chartres': return `拱頂高約 ${M.CHARTRES.vault} m
重建於 ${M.CHARTRES.fire}–${M.CHARTRES.done}`;
      case 'alhambra': return `${M.LIONS.columns} 根圓柱
${M.LIONS.lions} 隻獅子,${M.LIONS.channels} 條水道`;
      case 'sistine': return `${M.SISTINE.scenes} 幅〈創世紀〉場景
${M.SISTINE.prophets} 位先知,${M.SISTINE.sibyls} 位女先知`;
      case 'sabina': return `${M.SABINA.columns} 根再利用的圓柱
約 422–432 CE`;
      case 'hagia': return `圓頂寬約 ${M.HAGIA.d} m
底部有 ${M.HAGIA.windows} 扇窗`;
      case 'cordoba': return `開工於 ${M.CORDOBA.begun}
現存 ${M.CORDOBA.columns} 根圓柱`;
      case 'david': return `青銅,${M.DAVID.cm} cm
重量落在右腿`;
      case 'selim': return `圓頂寬 ${M.SELIM.d} m
宣禮塔約 ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
長度約為高度的 ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} 倍`;
      case 'rottgen': return `彩繪木板,約 ${M.ROTTGEN.cm} cm
約 1300–1325 CE`;
      case 'supper': return `約 ${M.SUPPER.h} × ${M.SUPPER.w} cm
修復於 ${M.SUPPER.restored}`;
      case 'versailles': return `鏡廳:約 ${M.MIRRORS.m} m
${M.MIRRORS.arches} 座拱,${M.MIRRORS.mirrors} 面鏡子`;
      case 'mendoza': return `${M.MENDOZA.years} 個年份符號中的 ${M.mendozaYears(u)} 個
建城於 ${M.MENDOZA.founded}`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
