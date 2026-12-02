// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}\nrow ${row}: score ${M.score(row, x.ans)}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `image ${k} of ${M.SI.images}: ${M.WALL[k - 1].kind}\n${M.SI.share}% of the score` : `${M.SI.images} images\n${M.SI.share}% of the score`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : 'theme or topic: row A awards 1'}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `version ${i + 1} of the inquiry (${M.QUESTS[i].when})\nhypothetical`; }
      case 'thumbs': return `${M.THUMBS} possibilities · ${M.RANKED.length} ranked · 1 pursued\nhypothetical`;
      case 'select': return `${M.MATERIAL.name}\nmaterial → questions of process and idea`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}\none variable at a time`;
      case 'doc': return `process and detail images: size N/A\nfinished work: ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `row C: ${k + 1}\n${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}\nvisual evidence only`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `prompts: ${M.SI.prompt} characters each\nper image: ${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}\ngenerative AI ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · non-generative editing allowed`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}: ${M.PLAN_CUM[k]} of ${M.SI.images} images\ndeadline ${M.DEADLINE}`; }
    }
    return '';
  },
});
