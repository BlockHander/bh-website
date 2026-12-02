// Unit 1 of AP Art History: global prehistory, 30,000–500 BCE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
对数刻度:距今年数`;
      case 'strata': return `${M.SLABS} 块绘有图画的石板
地层年代 ${M.STRATA[2].bp}`;
      case 'ambum': return `硬砂岩,约 ${M.AMBUM.cm} 厘米
约公元前 1500 年`;
      case 'tlatilco': return "陶器,手工制作\n公元前 1200–900 年";
      case 'sacrum': return "已灭绝骆驼科动物的骨头\n公元前 14,000–7000 年";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "绿色撒哈拉" : 'desert'}`; }
      case 'beaker': return `高 ${M.BEAKER.h} 厘米,宽 ${M.BEAKER.d} 厘米
公元前 4200–3500 年`;
      case 'stele': return "砂岩\n公元前四千纪";
      case 'cong': return `玉:莫氏硬度 ${M.CONG.mohsJade}
铁:莫氏硬度 ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
已到达 ${M.LAPITA.length} 处中的 ${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} 处`;
      case 'lascaux': return `最大的原牛约 ${M.LASCAUX.bull} 米
公元前 15,000–13,000 年`;
      case 'henge': return `${M.monthOf(u)}:日出于 ${Math.round(M.sunBearing(u))}°
轴线 ${M.HENGE.axis}°`;
    }
    return '';
  },
});
