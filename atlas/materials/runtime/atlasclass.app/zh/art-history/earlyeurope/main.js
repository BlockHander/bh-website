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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} / ${Object.keys(M.SITE).length} 件作品`; }
      case 'chartres': return `拱顶约高 ${M.CHARTRES.vault} m
于 ${M.CHARTRES.fire}–${M.CHARTRES.done} 年重建`;
      case 'alhambra': return `${M.LIONS.columns} 根柱子
${M.LIONS.lions} 头狮子,${M.LIONS.channels} 条水渠`;
      case 'sistine': return `${M.SISTINE.scenes} 个创世记场景
${M.SISTINE.prophets} 位先知,${M.SISTINE.sibyls} 位女先知`;
      case 'sabina': return `${M.SABINA.columns} 根再利用的柱子
约公元 422–432 年`;
      case 'hagia': return `穹顶宽约 ${M.HAGIA.d} m
基部有 ${M.HAGIA.windows} 扇窗`;
      case 'cordoba': return `始建于 ${M.CORDOBA.begun} 年
今存 ${M.CORDOBA.columns} 根柱子`;
      case 'david': return `青铜,${M.DAVID.cm} cm
重心落在右腿`;
      case 'selim': return `穹顶宽 ${M.SELIM.d} m
宣礼塔约高 ${M.SELIM.mh} m`;
      case 'bayeux': return `${M.BAYEUX.m} m × ${M.BAYEUX.cm} cm
长约为高的 ${Math.round(M.BAYEUX.m * 100 / M.BAYEUX.cm)} 倍`;
      case 'rottgen': return `彩绘木材,约 ${M.ROTTGEN.cm} cm
约公元 1300–1325 年`;
      case 'supper': return `约 ${M.SUPPER.h} × ${M.SUPPER.w} cm
于 ${M.SUPPER.restored} 年修复`;
      case 'versailles': return `镜厅:约 ${M.MIRRORS.m} m
${M.MIRRORS.arches} 个拱,${M.MIRRORS.mirrors} 面镜子`;
      case 'mendoza': return `第 ${M.mendozaYears(u)} 个年符,共 ${M.MENDOZA.years} 个
建于 ${M.MENDOZA.founded} 年`;
    }
    return WORK_OF[page.scene] ? dm(WORK_OF[page.scene]) : '';
  },
});
