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
${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} / ${M.UNIT.works} 件作品`;
      case 'basin': return `黄铜,直径 ${M.BASIN.d} cm
签名 ${M.BASIN.signed} 次`;
      case 'bahram': return `对开页 ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
大不里士,${work(189).date}`;
      case 'ardabil': return `已织 ${Math.round(100 * M.weaveU(u))}%
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} 百万个结`;
      case 'kaaba': return `第 ${M.circuitOf(u)} 圈,共 ${M.KAABA.circuits} 圈
逆时针`;
      case 'jowo': return `${M.JOWO.rings} 圈,顺时针
带来 ${M.JOWO.brought}`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
${M.GAYU.paintings} 幅画中的第 1 幅`;
      case 'petra': return `宽约 ${M.PETRA.w} m
岩石被凿去 ${Math.round(100 * M.cutU(u))}%`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `自 ${M.BAMIYAN.destroyed} 年起壁龛空着
${M.BAMIYAN.west} m 和 ${M.BAMIYAN.east} m` : `西面 ${M.BAMIYAN.west} m
东面 ${M.BAMIYAN.east} m`;
      case 'dome': return `穹顶直径约 ${M.DOME.d} m
${M.DOME.drum} 个支撑,然后是 ${M.DOME.arcade}`;
      case 'quran': return `第 ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} 行,共 ${M.FOLIO.lines} 行
从右向左`;
    }
    return '';
  },
});
