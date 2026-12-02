// Chapter 5: the synthesis essay, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['score'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'table': return page.look.score ? `पंक्ति A 1 · पंक्ति B 4 · पंक्ति C 1
${M.EXAM.points} में से ${M.EXAM.points}` : `${M.SOURCES.length} में से ${M.tableN(M.U(s, 'table'))} स्रोत पक्ष से जुड़े
कम से कम ${M.EXAM.minSources} चाहिए`;
      case 'prompt': { const t = M.TOPICS[M.promptAt(s).k]; return t.from; }
      case 'timing': { const m = M.timeMin(M.U(s, 'timing')); return `मिनट ${Math.floor(m)} / ${M.EXAM.sectionMin}: ${M.SEGS[M.segAt(m)].name}
${M.planAt(m)}`; }
      case 'sources': { const t = M.SOURCES[M.srcAt(s).k]; return `स्रोत ${t.key}: ${t.short}`; }
      case 'sort': return ['for', 'complicates', 'against'].map(st => `${M.STANCE[st]}: ${M.SOURCES.filter(x => x.stance === st).map(x => x.key).join(', ')}`).join('\n');
      case 'pin': { const t = M.THESES[M.pinAt(s).k]; return `${t.name}: ${t.pts} ${t.pts === 1 ? 'point' : 'points'}`; }
      case 'threads': return M.threadsU(M.U(s, 'threads')).tie < 0.5 ? "सारांश: साक्ष्य ढीला लटकता है" : "टिप्पणी: साक्ष्य दावे को थामे रखता है";
      case 'cite': { const c = M.CITE[M.citeAt(s).k]; return `${c.name}, उद्धृत: ${c.tag}`; }
      case 'line': { const u = M.U(s, 'line'); return `${M.LINE_N} में से ${M.lineShown(u)} धागे
${M.lineSources(u)} स्रोत उद्धृत · ${M.EXAM.minSources} चाहिए`; }
      case 'chart': return M.CHART.cats.map((c, i) => `${c}: ${M.n0(M.CHART.before[i])} → ${M.n0(M.CHART.during[i])}, +${M.pct(M.CH_PCT[i])}`).join('\n');
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'stair': { const b = M.ROWB[M.stairAt(s).k]; return `पंक्ति B: 4 में से ${b.pts}`; }
      case 'context': return "अधिक आगंतुक (B) बनाम पहुँच का रास्ता (F)\nसार्वजनिक सड़क किसके लिए है";
    }
    return '';
  },
});
