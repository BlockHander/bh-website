// Chapter 8: aquatic and terrestrial pollution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // still frames: the plume mid-river, the oxygen low, both receptor kinds bound, the wave in the forest, the bloom
  // dying, …; one clock for every scene, so pick a moment that reads in most
  state: (clock, reduced) => ({ c: reduced ? 6.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'sources': return "बिंदु स्रोत: एक पाइप\nअबिंदु स्रोत: खेत का पूरा किनारा";
      case 'sag': { const x = M.sagX(c); return `निकास ${x < 0 ? `${F(-x, 0)} km ऊपर` : `${F(x, 0)} km नीचे`}
DO ${F(M.DO(x))} mg/L   BOD ${F(M.bod(x))} mg/L`; }
      case 'endo': { const b = M.boundNow(c); return `जुड़े रिसेप्टर: हार्मोन ${b.hormone}, नकलची ${b.mimic}
दोनों अनुक्रिया को चालू कर देते हैं`; }
      case 'wet': { const w = M.waveAt(c); return `${w.d < 0 ? `वन से ${Math.round(-w.d)} m` : `वन में ${Math.round(Math.min(w.d, M.WAVE.belt))} m भीतर`}
लहर की ऊँचाई ${F(w.H, 2)} m (${F(M.WAVE.H0, 1)} m में से ${pct(w.H / M.WAVE.H0)})`; }
      case 'eutro': { const u = M.eutroU(c), d = M.bottomDO(u); return `तलीय जल O₂ ${F(d)} mg/L${d < M.EUTRO.hypoxic ? ", अल्पऑक्सीय" : ''}
प्रस्फुटन ${pct(M.bloom(u))}   पोषक तत्व ${pct(M.nutrients(u))}`; }
      case 'thermal': { const t = M.thermT(c); return `जल ${F(t)} °C
अधिकतम ${F(M.doSat(t))} mg/L O₂ धारण करता है`; }
      case 'pops': return "जहाँ गर्म हो वहाँ वाष्पित होते हैं, जहाँ ठंडा हो वहाँ संघनित होते हैं\nवे आर्कटिक में पहुँच जाते हैं";
      case 'biomag': return M.CHAIN.map((v, i) => `${v.name.toLowerCase().padEnd(18)} ${String(+M.ppm(i).toPrecision(2)).padStart(5)} ppm`).reverse().join('\n');
      case 'landfill': return "लीचेट नीचे पाइपों तक (नीला)\nमीथेन ऊपर कुओं तक (लाल)";
      case 'msw': return `अमेरिका 2018: ${M.MSW_TOTAL} मिलियन टन
${F(M.LB_PER_DAY)} lb प्रति व्यक्ति प्रति दिन`;
      case 'sewage': return `BOD ${M.STAGES.slice(0, 4).map(s => s.bod).join(' → ')} mg/L
हटाया गया ${pct((M.RAW_BOD - M.STAGES[3].bod) / M.RAW_BOD)}`;
      case 'ld50': { const u = M.testU(c); return `मृत्यु ${M.TEST.n} में से ${M.TEST.deaths.map(k => M.deadNow(k, u)).join(', ')}
LD50 ${M.LD50_TEST} mg/kg`; }
      case 'dose': { const d = 10 ** M.doseLog(c); return `मात्रा ${+d.toPrecision(2)} mg/kg
प्रभाव ${pct(M.resp(d, M.DR.ED50))}   मृत ${pct(M.resp(d, M.DR.LD50))}`; }
      case 'health': return "साँस द्वारा · निगलकर · त्वचा द्वारा";
      case 'vector': { const v = M.infection(M.vecU(c)); return `व्यक्ति A ${v.a > 0.5 ? 'infected' : "संक्रमित नहीं"}   व्यक्ति B ${v.b > 0.5 ? 'infected' : "संक्रमित नहीं"}
मच्छर ${v.load > 0.5 ? "परजीवी ले जा रहा है" : "नहीं ले जा रहा"}`; }
    }
    return '';
  },
});
