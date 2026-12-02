// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `회전자 회전 ${(c / M.SYN.turn).toFixed(1)}   생성된 ATP ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
촉매된 반응 ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol (어느 쪽이든 같음)`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   속도 ${M.rateT(T).toFixed(2)} (최대 대비)
pH ${p.toFixed(1)}   펩신 ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   트립신 ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   속도 (μmol/min)
없음 ${M.vNone(S).toFixed(2)}   경쟁적 ${M.vComp(S).toFixed(2)}   비경쟁적 ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
내강 pH ≈ ${M.PH_THY.lumen}   스트로마 pH ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `G3P당: CO₂ ${M.CALVIN.co2}   ATP ${M.CALVIN_ATP}   NADPH ${M.CALVIN.nadph}
포도당당: CO₂ ${M.PER_GLUCOSE.co2}   ATP ${M.PER_GLUCOSE.atp}   NADPH ${M.PER_GLUCOSE.nadph}`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `지금까지 포도당당 (두 바퀴)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
NADH당 ATP ≈ ${M.RESP.perNADH}   FADH₂당 ≈ ${M.RESP.perFADH2}`;
      case 'ferment': return `포도당당 ATP: 발효 시 ${M.FERM.atp}, O₂ 사용 시 ≈ ${M.ATP_TOTAL}`;
    }
    return '';
  },
});
