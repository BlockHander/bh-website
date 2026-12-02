// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `轉子轉動 ${(c / M.SYN.turn).toFixed(1)}   ATP 生成 ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
已催化的反應 ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol,兩個方向皆同`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   速率為最大值的 ${M.rateT(T).toFixed(2)}
pH ${p.toFixed(1)}   胃蛋白酶 ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   胰蛋白酶 ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   速率 (μmol/min)
無抑制劑 ${M.vNone(S).toFixed(2)}   競爭性 ${M.vComp(S).toFixed(2)}   非競爭性 ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
內腔 pH ≈ ${M.PH_THY.lumen}   基質 pH ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `每個 G3P:${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH
每個葡萄糖:${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `每個葡萄糖至目前為止(兩圈合計)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
每個 NADH ≈ ${M.RESP.perNADH} ATP   每個 FADH₂ ≈ ${M.RESP.perFADH2}`;
      case 'ferment': return `每個葡萄糖的 ATP:發酵 ${M.FERM.atp},有 O₂ 時 ≈ ${M.ATP_TOTAL}`;
    }
    return '';
  },
});
