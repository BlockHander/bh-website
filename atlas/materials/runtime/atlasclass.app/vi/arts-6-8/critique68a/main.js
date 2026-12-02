// Chapter 4 of Art and Music 6–8: art across cultures and time (describe, analyze, interpret, judge), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'steps': { const [k, q] = M.STEPS[M.stepAt(s).k]; return `bước ${M.stepAt(s).k + 1}: ${k}
${q}`; }
      case 'wave': { const [a, b] = M.SEE[M.seeAt(s).k]; return `${a}\n${b}`; }
      case 'path': return "chuyển động: đường cong\ndẫn mắt đến núi Phú Sĩ";
      case 'context': { const [, r] = M.CONTEXT[M.contextAt(s).k]; return `dữ kiện ${M.contextAt(s).k + 1} trên ${M.CONTEXT.length}
${r ? 'relevant' : "không liên quan"}`; }
      case 'judge': return `${M.CRITERIA.length} tiêu chí, mỗi tiêu chí trên ${M.MAXR}
ví dụ của một người xem`;
      case 'time': { const [, n, , d] = M.TIMELINE[M.timeAt(s).k]; return `${n}\n${d}`; }
    }
    return '';
  },
});
