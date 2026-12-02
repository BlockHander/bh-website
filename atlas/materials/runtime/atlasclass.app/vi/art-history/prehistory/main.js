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
thang logarit: số năm trước hiện tại`;
      case 'strata': return `${M.SLABS} phiến đá vẽ
lớp có niên đại ${M.STRATA[2].bp}`;
      case 'ambum': return `đá greywacke, khoảng ${M.AMBUM.cm} cm
c. 1500 TCN`;
      case 'tlatilco': return "gốm, làm bằng tay\n1200–900 TCN";
      case 'sacrum': return "xương của một loài lạc đà đã tuyệt chủng\n14,000–7000 TCN";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "Sahara xanh" : 'desert'}`; }
      case 'beaker': return `cao ${M.BEAKER.h} cm, rộng ${M.BEAKER.d} cm
4200–3500 TCN`;
      case 'stele': return "sa thạch\nthiên niên kỉ thứ tư TCN";
      case 'cong': return `ngọc bích: độ cứng Mohs ${M.CONG.mohsJade}
sắt: độ cứng Mohs ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
đã đến ${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length} trên ${M.LAPITA.length} nơi`;
      case 'lascaux': return `con bò rừng aurochs lớn nhất khoảng ${M.LASCAUX.bull} m
15,000–13,000 TCN`;
      case 'henge': return `${M.monthOf(u)}: Mặt Trời mọc ở ${Math.round(M.sunBearing(u))}°
trục ${M.HENGE.axis}°`;
    }
    return '';
  },
});
