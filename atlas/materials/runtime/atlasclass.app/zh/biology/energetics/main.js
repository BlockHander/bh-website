// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `转子转动 ${(c / M.SYN.turn).toFixed(1)}   生成 ATP ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
催化的反应 ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol,两种情况相同`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   速率为最大值的 ${M.rateT(T).toFixed(2)}
pH ${p.toFixed(1)}   胃蛋白酶 ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   胰蛋白酶 ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   速率 (μmol/min)
无抑制剂 ${M.vNone(S).toFixed(2)}   竞争性 ${M.vComp(S).toFixed(2)}   非竞争性 ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
类囊体腔 pH ≈ ${M.PH_THY.lumen}   基质 pH ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `每个 G3P:${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH
每个葡萄糖:${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `每个葡萄糖至今的合计(两轮)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
每个 NADH ≈ ${M.RESP.perNADH} ATP   每个 FADH₂ ≈ ${M.RESP.perFADH2}`;
      case 'ferment': return `每个葡萄糖产生的 ATP:发酵 ${M.FERM.atp},有 O₂ 时 ≈ ${M.ATP_TOTAL}`;
    }
    return '';
  },
});
