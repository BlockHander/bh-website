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
로그 눈금: 현재로부터의 연수`;
      case 'strata': return `채색된 판석 ${M.SLABS}개
지층 연대 ${M.STRATA[2].bp}`;
      case 'ambum': return `그레이와케, 약 ${M.AMBUM.cm} cm
기원전 1500년경`;
      case 'tlatilco': return "도자기, 손으로 빚음\n기원전 1200~900년";
      case 'sacrum': return "멸종한 낙타과 동물의 뼈\n기원전 14,000~7000년";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "초록의 사하라" : 'desert'}`; }
      case 'beaker': return `높이 ${M.BEAKER.h} cm, 너비 ${M.BEAKER.d} cm
기원전 4200~3500년`;
      case 'stele': return "사암\n기원전 4천년기";
      case 'cong': return `옥: 모스 경도 ${M.CONG.mohsJade}
철: 모스 경도 ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
도달한 곳 ${M.LAPITA.length}곳 중 ${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length}곳`;
      case 'lascaux': return `가장 큰 오록스 약 ${M.LASCAUX.bull} m
기원전 15,000~13,000년`;
      case 'henge': return `${M.monthOf(u)}: 일출 ${Math.round(M.sunBearing(u))}°
축 ${M.HENGE.axis}°`;
    }
    return '';
  },
});
