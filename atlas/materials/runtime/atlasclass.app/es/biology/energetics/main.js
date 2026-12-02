// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `el rotor gira ${(c / M.SYN.turn).toFixed(1)}   ATP producido ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
reacciones catalizadas ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol en ambos casos`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   velocidad ${M.rateT(T).toFixed(2)} del máximo
pH ${p.toFixed(1)}   pepsina ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   tripsina ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   velocidad (μmol/min)
ninguno ${M.vNone(S).toFixed(2)}   competitivo ${M.vComp(S).toFixed(2)}   no competitivo ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
pH del lumen ≈ ${M.PH_THY.lumen}   pH del estroma ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `por G3P: ${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH
por glucosa: ${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `por glucosa hasta ahora (ambas vueltas)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
≈ ${M.RESP.perNADH} ATP por NADH   ≈ ${M.RESP.perFADH2} por FADH₂`;
      case 'ferment': return `ATP por glucosa: ${M.FERM.atp} con fermentación, ≈ ${M.ATP_TOTAL} con O₂`;
    }
    return '';
  },
});
