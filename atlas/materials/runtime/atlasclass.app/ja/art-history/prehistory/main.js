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
対数目盛：現在から数えた年数`;
      case 'strata': return `彩色された石板${M.SLABS}枚
層の年代 ${M.STRATA[2].bp}`;
      case 'ambum': return `グレイワッケ、約 ${M.AMBUM.cm} cm
紀元前1500年頃`;
      case 'tlatilco': return "陶器、手作り\n紀元前1200～900年";
      case 'sacrum': return "絶滅したラクダ科動物の骨\n紀元前14,000～7000年";
      case 'tassili': { const y = M.saharaYear(u); return `${M.fmtYear(y)}\n${M.wetness(y) > 0.5 ? "緑のサハラ" : 'desert'}`; }
      case 'beaker': return `高さ ${M.BEAKER.h} cm、幅 ${M.BEAKER.d} cm
紀元前4200～3500年`;
      case 'stele': return "砂岩\n紀元前第四千年紀";
      case 'cong': return `翡翠：モース硬度 ${M.CONG.mohsJade}
鉄：モース硬度 ${M.CONG.mohsIron}`;
      case 'lapita': return `${M.fmtYear(M.lapYear(u))}
${M.LAPITA.length}か所のうち${M.LAPITA.filter(p => p.y <= M.lapYear(u)).length}か所に到達`;
      case 'lascaux': return `最大のオーロックスは約 ${M.LASCAUX.bull} m
紀元前15,000～13,000年`;
      case 'henge': return `${M.monthOf(u)}：日の出 ${Math.round(M.sunBearing(u))}°
軸 ${M.HENGE.axis}°`;
    }
    return '';
  },
});
