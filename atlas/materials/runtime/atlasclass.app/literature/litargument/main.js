// Chapter 6: literary argument, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return page.lit === 'bare' ? 'evidence without commentary\ndoes not hold a claim up' : 'thesis ← claims ← evidence\ncommentary ties each to the next';
      case 'claim': return M.U(s, 'claim') < 0.44 ? 'summary: retells, line after line' : `claim: built from ${M.CHARIOT_EV.length} details, in combination`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `sentence ${n + 1} of ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? 'the text resists the reading' : 'evidence → a first reading → back to the text') : 'reading revised; the evidence fits'; }
      case 'thesis': return 'left: names devices\nright: a claim whose parts lead on';
      case 'path': return `${M.PATH.length} claims in order → the thesis`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `evidence can ${u.key}:\n${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : 'and, but: equal · although, because: unequal';
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `minute ${Math.floor(m)} of ${M.CLOCK_MIN}\n${c.name} (${c.min} min)`; }
      case 'prompt': return `prose passage: ${M.LEN.prose[0]}–${M.LEN.prose[1]} words\nred: what changes each year`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? 'a summary: and then … and then …' : `${M.WHOLE.length} moments → one interpretation of the whole`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.total(e)} of ${M.MAX}\nthesis ${e.s[0]} · evidence and commentary ${e.s[1]} · sophistication ${e.s[2]}`; }
    }
    return '';
  },
});
