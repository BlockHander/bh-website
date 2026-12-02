// Chapter 1: chemistry of life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment (reduced motion): every scene mid-way through something it shows
  state: (clock, reduced) => ({ c: reduced ? 47 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'water': return `दृश्य में हाइड्रोजन बंध  ${LIVE.hb}
अणु  ${M.WATER.n}`;
      case 'cap': return M.CAP.radii.map(r => `r ${r} mm   वृद्धि ${f1(M.capHeight(r) * M.capRise(c))} mm`).join('\n');
      case 'heat': { const t = M.heatTime(c); return `t ${Math.round(t)} s   दी गई ऊष्मा ${Math.round(M.HEAT.P * t)} J प्रत्येक
जल ${f1(M.temp(M.HEAT.cWater, t))} °C   एथेनॉल ${f1(M.temp(M.HEAT.cEthanol, t))} °C`; }
      case 'elem': { const C = M.CLASSES[M.elemClass(c)]; return `${C.name.toLowerCase()}\n${C.els.join('  ')}${C.note ? `   (${C.note})` : ''}`; }
      case 'poly': { const j = M.polyJoined(c); return `${M.polyBuilding(c) ? "निर्जलीकरण संश्लेषण" : 'hydrolysis'}
शृंखला में एकलक ${j + 1}   बंध ${j}   निकला जल ${j}`; }
      case 'carb': return `रैखिक   ${LIVE.lin} शर्कराएँ, 1 सिरा
शाखित ${LIVE.br} शर्कराएँ, ${LIVE.ends} सिरे`;
      case 'fat': return `संतृप्त: 0 C=C, सटकर बैठती हैं, ठोस
असंतृप्त: प्रत्येक में 1 C=C, मुड़ी हुई, द्रव`;
      case 'strand': return `जुड़े न्यूक्लियोटाइड  ${M.strandCycle(c)}
5′ → 3′ दिशा में बढ़ रही है`;
      case 'helix': { const s = M.HELIX.seq; return `${s.length} क्षारक युग्म   ${f1(M.gcPercent(s))}% G–C
हाइड्रोजन बंध ${M.hbTotal(s)}`; }
      case 'peptide': return `जुड़े अमीनो अम्ल  ${M.peptideCycle(c)}
N-सिरा → C-सिरा`;
      case 'fold': { const [a, b] = M.foldAt(c); return a === b ? `${M.FOLD.names[a]} structure` : b === 0 ? 'denaturing' : `${M.FOLD.names[a]} → ${M.FOLD.names[b]}`; }
    }
    return '';
  },
});
