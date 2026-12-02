// Chapter 3: plot and structure, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n0 = n => n.toLocaleString('en-US');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['reveal', 'irony'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'curve': { const k = M.curveAt(M.U(s, 'curve')); return k ? `scene ${k} of ${M.OED.length}: ${M.OED[k - 1].name}\n${k > M.CLIMAX ? 'after the climax: tension falls' : 'tension rising'}` : 'Oedipus the King'; }
      case 'chain': { const p = M.chainP(M.U(s, 'chain')), k = Math.min(Math.round(p), M.NECK.length - 1); return `event ${k + 1} of ${M.NECK.length}: ${M.NECK[k].name}\neach caused by the one before`; }
      case 'expo': return `${M.HOUR.paras.length} paragraphs\nplanted in 1, paid off in ${M.HOUR.end + 1}`;
      case 'conflict': return 'external: the men against the women\ninternal: the law against sympathy';
      case 'order': return M.orderW(M.U(s, 'order')) < 0.5 ? 'order on the page: I, II, III\nPart II is a flashback' : 'order in the story: II, I, III\nIII happens in an instant';
      case 'pace': return `${n0(M.OWL[2].words)} of ${n0(M.OWL_WORDS)} words\nfor the instant of the fall`;
      case 'doors': return 'two doors; one opens\nthe story ends before we see';
      case 'fold': return 'lines 1–8: despair\nline 9, “Yet”: lines 9–14, joy';
      case 'contrast': return `antithesis: ${M.TWO.length} balanced pairs\nparadox: “${M.OXY[M.oxyAt(s).k].join(' ')}”`;
      case 'pattern': return `${M.S130.length} comparisons she loses\nthen “And yet”`;
      case 'lines': { const r = M.linesU(M.U(s, 'lines')); return `line ${r.line + 1}: ends “${M.stopOf(M.FROST[r.line])}”\n${M.FROST.filter(M.FULL).length} full stops in ${M.FROST.length} lines`; }
      case 'sonnet': return `closed: ${M.SON73.length} lines, 4 + 4 + 4 + 2\nopen: ${M.WHIT.length} lines, no set pattern`;
    }
    return '';
  },
});
