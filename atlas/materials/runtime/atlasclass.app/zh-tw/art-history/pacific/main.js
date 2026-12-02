// Unit 9 of AP Art History: the Pacific, 700–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 9, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
示意圖`;
      case 'cape': return `已綁排數:${Math.floor(M.capeFill(u) * M.CAPE.rows)} / ${M.CAPE.rows}
奧洛那(olonā)網,ʻiʻiwi 與 ʻōʻō 羽毛`;
      case 'deity': return `木頭
人像高 ${M.DEITY.cmMin}–${M.DEITY.cmMax} 公分`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "徒手繪製" : `捶打:${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `已纏繞:${Math.round(100 * M.wrapU(u))}%
約翰·威廉斯所見,${M.STAFF.year} 年`;
      case 'buk': return `海龜殼,高約 ${M.BUK.inch} 英寸
馬布亞格島`;
      case 'nene': return `${M.NENE.painted} 年繪製
內內去世 ${M.NENE.painted - M.NENE.died} 年後`;
      case 'chart': return "湧浪繞過島嶼\n靠記憶,不靠攜帶";
      case 'fiji': return `${M.FIJI.day}
已鋪蓆子:${Math.round(5 * M.layU(u))} / 5`;
      case 'madol': return `第 ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} 層,共 ${M.MADOL.courses} 層
牆高達約 ${M.MADOL.wallM} 公尺`;
      case 'moai': return `${M.MOAI.crew} 人,${M.MOAI.min} 分鐘移動 ${M.MOAI.m} 公尺
${M.MOAI.replicaT} 公噸複製品(2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
