// Chapter 2: language and culture, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const last = (arr, f) => { let k = -1; arr.forEach((v, i) => { if (f(v)) k = i; }); return k; };

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')); return p.back > 0.5 || p.sep < 0.5 ? "70 और 90, दो तरह से कहे गए" : p.soi > 0.5 ? "septante, nonante: बेल्जियम, स्विट्ज़रलैंड\nsoixante-dix, quatre-vingt-dix: फ़्रांस" : "septante, nonante: बेल्जियम, स्विट्ज़रलैंड"; }
      case 'reg': { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return `${x.en}: ${x.form}\n${x.fr}`; }
      case 'nums': { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return `${n.v}\n${M.PLACES_N.map((p, i) => `${p}: ${n.w[i]}`).join(' · ')}`; }
      case 'article': return `श्रोता: मॉन्ट्रियल आने वाले छात्र
माता-पिता से « vous »: ${M.CHART.rows[4][1]}% (काल्पनिक)`;
      case 'report': { const p = M.reportU(M.U(s, 'report')); return p.tie > 0.5 && p.back < 0.5 ? `वे सहमत हैं: ${M.AGREE}` : M.VIEWS.map(v => `${v.en}: ${v.tone}`).join('\n'); }
      case 'poem': { const p = M.poemU(M.U(s, 'poem')); return `${M.POEM.who}, ${M.POEM.year}\n${p.heart > 0.5 && p.out < 0.5 ? "il pleure: दिल" : "il pleut: बारिश"}`; }
      case 'line': { const p = M.lineU(M.U(s, 'line')), k = last(p.points, v => v > 0.5); return k < 0 ? "दृश्य: imparfait\nजो चल रहा था" : `घटनाएँ: passé composé
${M.STORY.filter(x => x.at !== undefined)[k].verb}`; }
      case 'past': { const k = M.turn(s, 'past', 6).k; return `${M.PERSONS[k]}\n${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`; }
      case 'idioms': { const d = M.IDIOMS[M.turn(s, 'idioms', M.IDIOMS.length).k]; return `${d.fr.join(' ')}\n${d.means}`; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.en}\n${M.PLACES.map((p, i) => `${p}: ${w.w[i]}`).join(' · ')}`; }
      case 'marks': { const k = last(M.marksU(M.U(s, 'marks')).fix, v => v > 0.5); return k < 0 ? M.MARKS.wrong.join(' ') : `${M.MARKS.right.join(' ')}\n${M.MARKS.fixes[k][1]}`; }
      case 'essay': { const k = last(M.essayU(M.U(s, 'essay')), v => v > 0.5); return k < 0 ? `${M.ESSAY.length} paragraphs` : `${M.ESSAY[k].part}
शुरू होता है: ${M.ESSAY[k].fr} से`; }
      case 'sources': { const k = last(M.sourcesU(M.U(s, 'sources')), v => v > 0.5); return k < 0 ? "तीन स्रोत, तीन दावे" : `${M.SOURCES[k].name} (${M.SOURCES[k].kind})\n${M.SOURCES[k].cite}`; }
      case 'compare': { const k = last(M.compareU(M.U(s, 'compare')), v => v > 0.5); return k < 0 ? "दो उत्सव" : `${M.COMPARE.rows[k].aspect}\n${M.COMPARE.rows[k].l} · ${M.COMPARE.rows[k].r}`; }
    }
    return '';
  },
});
