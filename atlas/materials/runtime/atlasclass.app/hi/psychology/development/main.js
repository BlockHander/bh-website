// Chapter 3: development and learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f0 = x => `${Math.floor(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stairs': { const a = M.stairAge(M.U(s, 'stairs')); return `आयु ${f0(a)}
अवस्था: ${M.PIAGET[M.piagetAt(a)].name.toLowerCase()}`; }
      case 'methods': { const p = M.methU(M.U(s, 'methods')); return p.long > 0.02 ? `दीर्घकालिक: जन्म ${M.METH.born}
परीक्षण ${M.METH.tests.join(', ')}` : `अनुप्रस्थ-काट: परीक्षण ${M.METH.year}
आयु ${M.METH.ages.join(', ')}`; }
      case 'prenatal': { const w = M.preWeek(M.U(s, 'prenatal')), p = M.PRENATAL[M.preStage(w)]; return `सप्ताह ${f0(w)}: ${p.name.toLowerCase()}
${p.text}`; }
      case 'motor': { const m = M.motorMonth(M.U(s, 'motor')); return `${m.toFixed(1)} माह
खुली खिड़कियाँ: ${M.MOTOR.length} में से ${M.MOTOR.filter(x => x.from <= m).length}`; }
      case 'brain': return `आयु ${f0(M.brainAge(M.U(s, 'brain')))}
योजनात्मक, मापा हुआ नहीं`;
      case 'gender': return "जीव-विज्ञान · सामाजिक अधिगम · जेंडर स्कीमा\n→ लिंग-पहचान";
      case 'piaget': { const k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, M.U(s, 'piaget')))), p = M.PIAGET[k]; return `${p.name}, ${p.to ? `${p.from}–${p.to}` : `${p.from}+`} वर्ष
${p.text}`; }
      case 'conserve': { const p = M.consU(M.U(s, 'conserve')); return p.pour < 0.02 ? "पानी से भरे दो समान गिलास" : p.pour < 0.98 ? 'pouring' : `वही पानी, ${M.CONS_RATIO}× ऊँचा`; }
      case 'zpd': return "अकेले · सहायता से (ZPD) · अभी नहीं\nकौशल बढ़ने पर सहारा हटता जाता है";
      case 'fluid': return `आयु ${f0(M.fluidAge(M.U(s, 'fluid')))}
योजनात्मक, मापा हुआ नहीं`;
      case 'language': { const m = M.langMonth(M.U(s, 'language')), k = M.langAt(m); return `${f0(m)} months\n${k < 0 ? "गूँ-गूँ करना, रोना" : M.LANG[k].name.toLowerCase()}`; }
      case 'eco': return "माता-पिता का काम (बाह्य-प्रणाली)\n→ परिवार (सूक्ष्म-प्रणाली) → बच्चा";
      case 'attach': { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return t > 0.5 ? "तार वाली माँ से दूध पीना" : p.fright > 0.3 ? "डरा हुआ: कपड़े वाली माँ से चिपका हुआ" : "कपड़े वाली माँ के साथ"; }
      case 'erikson': { const e = M.ERIKSON[M.eriksonAt(s).k]; return `${e.name}\n${e.age}`; }
      case 'pavlov': return M.trialText(M.TRIALS[M.pavAt(s).k]);
      case 'acq': return `${M.acqPhase(M.acqT(M.U(s, 'acq')))}\nillustrative`;
      case 'quad': return "कोई उद्दीपक जोड़ें (+) या हटाएँ (−)\nव्यवहार बढ़े: पुनर्बलन · घटे: दंड";
      case 'sched': { const t = M.schedT(M.U(s, 'sched')); return `${f0(t)} s · ${Object.entries(M.SCH).map(([k, c]) => `${k} ${f0(c.y(t))}`).join(' · ')}
संचयी अनुक्रियाएँ (उदाहरणार्थ)`; }
      case 'bandura': return M.banU(M.U(s, 'bandura')).walk > 0.5 ? "बच्चा मॉडल की नकल करता है" : "बच्चा मॉडल को देखता है";
      case 'latent': { const d = M.latDay(M.U(s, 'latent')); return `दिन ${f0(d)} · त्रुटियाँ: हर दिन ${M.latRewarded(d).toFixed(1)}, कभी नहीं ${M.latNever(d).toFixed(1)}
दिन ${M.LAT.rewardDay} से ${M.latDelayed(d).toFixed(1)} (उदाहरणार्थ)`; }
    }
    return '';
  },
});
