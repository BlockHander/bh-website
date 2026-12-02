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
對數刻度:距今年數`;
      case 'strata': return `${M.SLABS} 塊彩繪石板
地層年代 ${M.STRATA[2].bp}`;
      case 'ambum': return `硬砂岩,約 ${M.AMBUM.cm} 公分
約西元前 1500 年`;
      case 'tlatilco': return "陶器,手工製作\n西元前 1200–900 年";
      case 'sacrum': return "已絕種駱馬科動物的骨頭\n西元前 14,000–7000 年";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "綠色撒哈拉" : 'desert'}`; }
      case 'beaker': return `高 ${M.BEAKER.h} 公分,寬 ${M.BEAKER.d} 公分
西元前 4200–3500 年`;
      case 'stele': return "砂岩\n西元前第四個千年";
      case 'cong': return `玉:莫氏硬度 ${M.CONG.mohsJade}
鐵:莫氏硬度 ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
已抵達 ${M.LAPITA.length} 處中的 ${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} 處`;
      case 'lascaux': return `最大的原牛約 ${M.LASCAUX.bull} 公尺
西元前 15,000–13,000 年`;
      case 'henge': return `${M.monthOf(u)}:日出於 ${Math.round(M.sunBearing(u))}°
軸線 ${M.HENGE.axis}°`;
    }
    return '';
  },
});
