// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `rotor turns ${(c / M.SYN.turn).toFixed(1)}   ATP made ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return 'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O';
      case 'enzyme': return `${M.enzStage(M.enzU(c))}\nreactions catalyzed ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol either way`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   rate ${M.rateT(T).toFixed(2)} of max\npH ${p.toFixed(1)}   pepsin ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   trypsin ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   rate (μmol/min)\nnone ${M.vNone(S).toFixed(2)}   competitive ${M.vComp(S).toFixed(2)}   noncompetitive ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}\nΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}\nlumen pH ≈ ${M.PH_THY.lumen}   stroma pH ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `per G3P: ${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH\nper glucose: ${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `per glucose so far (both turns)\nATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}\n≈ ${M.RESP.perNADH} ATP per NADH   ≈ ${M.RESP.perFADH2} per FADH₂`;
      case 'ferment': return `ATP per glucose: ${M.FERM.atp} fermenting, ≈ ${M.ATP_TOTAL} with O₂`;
    }
    return '';
  },
});
