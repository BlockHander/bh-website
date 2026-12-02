// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `rotor quay ${(c / M.SYN.turn).toFixed(1)}   ATP tạo ra ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
phản ứng được xúc tác ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol theo cả hai chiều`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   tốc độ ${M.rateT(T).toFixed(2)} so với cực đại
pH ${p.toFixed(1)}   pepsin ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   trypsin ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   tốc độ (μmol/min)
không có ${M.vNone(S).toFixed(2)}   cạnh tranh ${M.vComp(S).toFixed(2)}   không cạnh tranh ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
pH khoang thylakoid ≈ ${M.PH_THY.lumen}   pH chất nền ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `mỗi G3P: ${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH
mỗi glucose: ${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `mỗi glucose tính đến nay (cả hai vòng)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
≈ ${M.RESP.perNADH} ATP mỗi NADH   ≈ ${M.RESP.perFADH2} mỗi FADH₂`;
      case 'ferment': return `ATP mỗi glucose: ${M.FERM.atp} khi lên men, ≈ ${M.ATP_TOTAL} khi có O₂`;
    }
    return '';
  },
});
