// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return 'key terms: value · simplifying\ndefine them, and the position follows';
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”\nRow A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} drawers of evidence\nnow: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? 'the general footing cracks\nthe specific one holds' : 'the same load on both footings';
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} of ${M.PLAN_MIN}:00\n${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”\nwider than its claims` : `qualified to fit its claims`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Row B, ${b.pts} of 4: evidence ${b.evidence}\ncommentary ${b.commentary}`; }
      case 'context': return 'Row C: sophistication, 0 or 1\nthe argument in a wider frame';
      case 'essay': return `${M.PARTS.length} paragraphs in about ${M.PLAN[1].min} minutes of writing\nthe thesis in the first and, extended, in the last`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `the sample essay: ${n} of ${M.MAX}\nA ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
