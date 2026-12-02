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
第 ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} 件，共 ${M.UNIT.works} 件作品`;
      case 'basin': return `黃銅,直徑 ${M.BASIN.d} 公分
簽名 ${M.BASIN.signed} 次`;
      case 'bahram': return `對開頁 ${M.BAHRAM.h} × ${M.BAHRAM.w} 公分
大不里士,${work(189).date} 年`;
      case 'ardabil': return `已織 ${Math.round(100 * M.weaveU(u))}%
${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} 百萬個結`;
      case 'kaaba': return `第 ${M.circuitOf(u)} 圈,共 ${M.KAABA.circuits} 圈
逆時針`;
      case 'jowo': return `${M.JOWO.rings} 圈,順時針
${M.JOWO.brought} 年傳入`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} 公分
${M.GAYU.paintings} 幅畫中的 1 幅`;
      case 'petra': return `寬約 ${M.PETRA.w} 公尺
已鑿去岩石的 ${Math.round(100 * M.cutU(u))}%`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `${M.BAMIYAN.destroyed} 年起空著的壁龕
${M.BAMIYAN.west} 公尺與 ${M.BAMIYAN.east} 公尺` : `西側 ${M.BAMIYAN.west} 公尺
東側 ${M.BAMIYAN.east} 公尺`;
      case 'dome': return `圓頂直徑約 ${M.DOME.d} 公尺
${M.DOME.drum} 個支撐,然後 ${M.DOME.arcade} 個`;
      case 'quran': return `第 ${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)} 行,共 ${M.FOLIO.lines} 行
由右向左`;
    }
    return '';
  },
});
