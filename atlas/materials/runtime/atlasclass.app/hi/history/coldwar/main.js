// Chapter 8 of US history: Cold War and civil rights, 1945–1980, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, NOW } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const k = x => Math.round(x).toLocaleString('en-US');
const yr = y => `${Math.floor(y)}`;

startBook({
  no: 8, PAGES, PLATES, equations: false, clock0: 11.5,   // open on the early 1960s, when the world's blocs are all drawn
  lookKeys: ['sun', 'cuba', 'vote', 'era'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const y = M.yearOf(page.scene, s);
    switch (page.scene) {
      case 'world': return `${yr(y)} · ${M.latest(M.HOT.map(h => [h[0], h[1]]), y, "युद्धकालीन गठबंधन टूट जाता है")}`;
      case 'europe': return `${M.monthOf(y)} · कोरिया: ${M.latest(M.KOREA_STEPS, y)} (UN पक्ष का ${Math.round(100 * NOW.unShare)}% पर कब्ज़ा)
यूरोप: ${M.latest(M.EUROPE_STEPS, y)} · मार्शल सहायता $${(M.MARSHALL_TOTAL / 1000 * M.marshallSpent(y)).toFixed(1)} अरब · एयरलिफ़्ट ${M.airTons(y).toFixed(2)} Mt`;
      case 'red': return `${M.monthOf(y)} · ${M.latest(M.RED, y)}`;
      case 'sun': return `${yr(y)} · जन्म ${M.point(M.BIRTHS, y)[1].toFixed(2)} मिलियन (${M.point(M.BIRTHS, y)[0]})
कैलिफ़ोर्निया ${M.popAt('CA', Math.max(y, 1950)).toFixed(1)} M · फ़्लोरिडा ${M.popAt('FL', Math.max(y, 1950)).toFixed(1)} M · न्यूयॉर्क ${M.popAt('NY', Math.max(y, 1950)).toFixed(1)} M`;
      case 'levit': return `${yr(y)} · TV वाले घर (जन. ${M.point(M.TV, y)[0]}): ${M.point(M.TV, y)[1].toFixed(1)}%
${M.latest(M.CULTURE, y, "GI बिल और FHA नए घरों के लिए धन देते हैं")}`;
      case 'rights': return `${M.monthOf(y)} · ${M.latest(M.RIGHTS, y)}`;
      case 'cuba': return `अक्तू. ${Math.floor(M.frac(y) * 365 - 273 + 1)}, 1962 · ${y < M.CRISIS.found ? "U-2 की तस्वीरों का अध्ययन होता है" : y < M.CRISIS.speech ? "कैनेडी के सलाहकार गुप्त रूप से बहस करते हैं" : y < M.CRISIS.quarantine ? "कैनेडी संगरोध की घोषणा करते हैं" : y < M.CRISIS.deal ? "संगरोध टिकता है; जहाज़ लौट जाते हैं" : "ख्रुश्चेव मिसाइलें हटाने पर सहमत होते हैं"}
परमाणु हथियार, 1960: अमेरिका ${k(M.interp(M.WARHEADS.us, 1960))} · सोवियत संघ ${k(M.interp(M.WARHEADS.su, 1960))}`;
      case 'viet': return `${M.monthOf(y)} · ${M.latest(M.VIET_STEPS, y)}
वियतनाम में अमेरिकी सैनिक: लगभग ${k(Math.round(M.troopsAt(y)) * 1000)}`;
      case 'great': return `${yr(y)} · ग़रीबी में (${M.point(M.POVERTY, y)[0]}): अमेरिकियों का ${M.point(M.POVERTY, y)[1].toFixed(1)}%; 65 और अधिक आयु (${M.point(M.POVERTY_OLD, y)[0]}): ${M.point(M.POVERTY_OLD, y)[1].toFixed(1)}%
अब तक ग्रेट सोसाइटी के क़ानून: ${M.lawsBy(y)}`;
      case 'vote': return `${M.monthOf(y)} · ${M.latest(M.STRUGGLE, y)}
मिसिसिपी, पंजीकृत अश्वेत वयस्क: अधिनियम से पहले ${M.REG.MS[0]}%, बाद में ${M.REG.MS[1]}% (1967)`;
      case 'expand': return `${yr(y)} · ${M.LANES.flatMap(l => l.marks).filter(m => m[0] <= y).sort((a, b) => a[0] - b[0]).pop()?.[1] ?? "आंदोलन शुरू होते हैं"}`;
      case 'youth': return `${M.monthOf(y)} · ${M.latest(M.YOUTH, y)}
गैलप, ${M.monthOf(M.point(M.MISTAKE, y)[0])}: ${M.point(M.MISTAKE, y)[1]}% इसे ग़लती कहते हैं`;
      case 'env': return `${yr(y)} · ${M.latest(M.ENV, y)}${y >= 1970 ? `
तेल, ${M.point(M.OIL, y)[0]} औसत: $${M.point(M.OIL, y)[1].toFixed(2)} प्रति बैरल` : ''}`;
      case 'era': return `${yr(y)} · ${M.latest(M.SOCIETY, y)}
ERA: ${M.eraCount(y)} राज्य (कुल ${M.ERA.need} में) · सरकार में भरोसा ${M.point(M.TRUST, y)[1]}% (${M.point(M.TRUST, y)[0]})`;
      case 'synth': return `${yr(y)} · ${NOW.pres}`;
      default: return '';
    }
  },
});
