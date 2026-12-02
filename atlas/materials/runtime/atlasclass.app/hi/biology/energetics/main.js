// Chapter 3: cellular energetics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const syn = c => `रोटर घूमा ${(c / M.SYN.turn).toFixed(1)}   ATP बना ${M.atpMade(c)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'open': return "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O";
      case 'enzyme': return `${M.enzStage(M.enzU(c))}
उत्प्रेरित अभिक्रियाएँ ${M.turnovers(c)}`;
      case 'profile': return `Eₐ ${M.PROFILE.Ea} → ${M.PROFILE.EaCat} kJ/mol   ΔG ${M.PROFILE.dG} kJ/mol दोनों स्थितियों में`;
      case 'temp': { const T = M.tempT(c), p = M.phX(c);
        return `T ${T.toFixed(1)} °C   दर अधिकतम की ${M.rateT(T).toFixed(2)}
pH ${p.toFixed(1)}   पेप्सिन ${M.ratePH(p, M.PH.pepsin).toFixed(2)}   ट्रिप्सिन ${M.ratePH(p, M.PH.trypsin).toFixed(2)}`; }
      case 'inhib': { const S = M.inhS(c);
        return `[S] ${S.toFixed(1)} mM   दर (μmol/min)
कोई नहीं ${M.vNone(S).toFixed(2)}   प्रतिस्पर्धी ${M.vComp(S).toFixed(2)}   अप्रतिस्पर्धी ${M.vNon(S).toFixed(2)}`; }
      case 'couple': return `${M.coupleStage(M.coupleU(c))}
ΔG ${M.COUPLE.glu} + (−${-M.COUPLE.atp}) = −${(-M.COUPLE_NET).toFixed(1)} kJ/mol`;
      case 'light': return `${syn(c)}
ल्यूमेन pH ≈ ${M.PH_THY.lumen}   स्ट्रोमा pH ≈ ${M.PH_THY.stroma}`;
      case 'calvin': return `प्रति G3P: ${M.CALVIN.co2} CO₂   ${M.CALVIN_ATP} ATP   ${M.CALVIN.nadph} NADPH
प्रति ग्लूकोज़: ${M.PER_GLUCOSE.co2} CO₂   ${M.PER_GLUCOSE.atp} ATP   ${M.PER_GLUCOSE.nadph} NADPH`;
      case 'krebs': { const v = M.respTally(M.respU(c));
        return `अब तक प्रति ग्लूकोज़ (दोनों घुमाव)
ATP ${v.atp}   NADH ${v.nadh}   FADH₂ ${v.fadh2}   CO₂ ${v.co2}`; }
      case 'etc': return `${syn(c)}
≈ ${M.RESP.perNADH} ATP प्रति NADH   ≈ ${M.RESP.perFADH2} प्रति FADH₂`;
      case 'ferment': return `प्रति ग्लूकोज़ ATP: किण्वन में ${M.FERM.atp}, O₂ के साथ ≈ ${M.ATP_TOTAL}`;
    }
    return '';
  },
});
