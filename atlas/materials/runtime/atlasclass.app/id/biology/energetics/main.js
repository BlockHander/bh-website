// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `rotor berputar ${(c / M.SYN.turn).toFixed(1)}   ATP terbentuk ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
reaksi terkatalisis ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol ke kedua arah`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   laju ${M.rateT(T).toFixed(2)} dari maks
pH ${p.toFixed(1)}   pepsin ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   tripsin ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   laju (μmol/menit)
tanpa ${M.vNone(S).toFixed(2)}   kompetitif ${M.vComp(S).toFixed(2)}   nonkompetitif ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
pH lumen ≈ ${M.PH_THY.lumen}   pH stroma ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `per G3P: ${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH
per glukosa: ${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `per glukosa sejauh ini (kedua putaran)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
≈ ${M.RESP.perNADH} ATP per NADH   ≈ ${M.RESP.perFADH2} per FADH₂`;
      case 'ferment': return `ATP per glukosa: ${M.FERM.atp} dengan fermentasi, ≈ ${M.ATP_TOTAL} dengan O₂`;
    }
    return '';
  },
});
