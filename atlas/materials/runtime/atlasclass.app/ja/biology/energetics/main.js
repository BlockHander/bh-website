// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `回転子の回転 ${(c / M.SYN.turn).toFixed(1)}   生成された ATP ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
触媒された反応 ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG はどちらでも ${M.PROFILE.dG} kJ/mol`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   速度 ${M.rateT(T).toFixed(2)}（最大値に対して）
pH ${p.toFixed(1)}   ペプシン ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   トリプシン ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   速度 (μmol/min)
なし ${M.vNone(S).toFixed(2)}   競争的 ${M.vComp(S).toFixed(2)}   非競争的 ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
ルーメン pH ≈ ${M.PH_THY.lumen}   ストロマ pH ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `G3P 1分子あたり：CO₂ ${M.CALVIN.co2}   ATP ${M.CALVIN_ATP}   NADPH ${M.CALVIN.nadph}
グルコース1分子あたり：CO₂ ${M.PER_GLUCOSE.co2}   ATP ${M.PER_GLUCOSE.atp}   NADPH ${M.PER_GLUCOSE.nadph}`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `グルコース1分子あたり、ここまで（2回転分）
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
NADH 1分子あたり ≈ ${M.RESP.perNADH} ATP   FADH₂ 1分子あたり ≈ ${M.RESP.perFADH2}`;
      case 'ferment': return `グルコース1分子あたりの ATP：発酵で ${M.FERM.atp}、O₂ ありで ≈ ${M.ATP_TOTAL}`;
    }
    return '';
  },
});
