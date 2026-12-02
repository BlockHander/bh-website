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
示意图`;
      case 'cape': return `已系排数:${Math.floor(M.capeFill(u) * M.CAPE.rows)} / ${M.CAPE.rows}
olonā 网,ʻiʻiwi 和 ʻōʻō 羽毛`;
      case 'deity': return `木质
人像高 ${M.DEITY.cmMin}–${M.DEITY.cmMax} cm`;
      case 'hiapo': return M.paintU(u) > 0.01 ? "徒手绘制" : `捶打:${Math.round(100 * M.beatU(u))}%`;
      case 'staff': return `已缠裹:${Math.round(100 * M.wrapU(u))}%
约翰·威廉斯所见,${M.STAFF.year}`;
      case 'buk': return `龟壳,高约 ${M.BUK.inch} 英寸
马布亚格岛`;
      case 'nene': return `绘于 ${M.NENE.painted}
内内去世 ${M.NENE.painted - M.NENE.died} 年后`;
      case 'chart': return "涌浪绕岛弯曲\n靠记忆,不靠携带";
      case 'fiji': return `${M.FIJI.day}
已铺垫子:${Math.round(5 * M.layU(u))} / 5`;
      case 'madol': return `第 ${Math.min(Math.ceil(M.buildU(u) * M.MADOL.courses), M.MADOL.courses)} 层,共 ${M.MADOL.courses} 层
墙高达约 ${M.MADOL.wallM} m`;
      case 'moai': return `${M.MOAI.crew} 人,${M.MOAI.min} 分钟走 ${M.MOAI.m} m
${M.MOAI.replicaT} t 复制品(2013)`;
      case 'malagan': return M.malStage(u);
    }
    return '';
  },
});
