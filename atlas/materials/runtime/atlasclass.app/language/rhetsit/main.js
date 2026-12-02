// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}\nexigence → writer → message → audience, in context`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? 'exigence: an event\nnot yet answered' : 'exigence reaches the writer\na text begins';
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `purpose ${t.k + 1} of ${M.AIMS.length}: ${M.AIMS[t.k].name}\nprevious purposes stay achieved`; }
      case 'crowd': return page.look.appeal ? `${M.SHARE} of ${M.CROWD_N} hold the value appealed to\nthey turn toward the message` : `${M.CROWD_N} people in ${M.GROUPS.length} groups\nshared values and individual ones`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? 'it holds: the message crosses' : 'nothing to rest on: it falls'}`; }
      case 'two': return `one claim\n${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || 'and again';
      case 'objection': { const k = M.objAt(s).k; return `objection ${k + 1} of ${M.OBJ.n}: “${M.OBJECTIONS[k]}”\nanswer: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `trying (${M.CANDS[i]})\n${i === M.FIT_KEY ? 'fits the purpose and the audience' : 'a good sentence, the wrong job'}`; }
    }
    return '';
  },
});
