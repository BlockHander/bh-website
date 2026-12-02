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
      case 'steps': { const [k, q] = M.STEPS[M.stepAt(s).k]; return `第 ${M.stepAt(s).k + 1} 步:${k}
${q}`; }
      case 'wave': { const [a, b] = M.SEE[M.seeAt(s).k]; return `${a}\n${b}`; }
      case 'path': return "运动感：曲线\n把视线引向富士山";
      case 'context': { const [, r] = M.CONTEXT[M.contextAt(s).k]; return `第 ${M.contextAt(s).k + 1} 条事实，共 ${M.CONTEXT.length} 条
${r ? 'relevant' : "无关"}`; }
      case 'judge': return `${M.CRITERIA.length} 条标准，每条满分 ${M.MAXR}
一位观者的示例`;
      case 'time': { const [, n, , d] = M.TIMELINE[M.timeAt(s).k]; return `${n}\n${d}`; }
    }
    return '';
  },
});
