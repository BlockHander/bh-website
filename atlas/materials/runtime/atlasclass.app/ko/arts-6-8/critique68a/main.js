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
      case 'steps': { const [k, q] = M.STEPS[M.stepAt(s).k]; return `${M.stepAt(s).k + 1}단계: ${k}
${q}`; }
      case 'wave': { const [a, b] = M.SEE[M.seeAt(s).k]; return `${a}\n${b}`; }
      case 'path': return "움직임: 곡선이\n시선을 후지산으로 이끈다";
      case 'context': { const [, r] = M.CONTEXT[M.contextAt(s).k]; return `사실 ${M.CONTEXT.length}개 중 ${M.contextAt(s).k + 1}번
${r ? 'relevant' : "관련 없음"}`; }
      case 'judge': return `기준 ${M.CRITERIA.length}개, 각 ${M.MAXR}점 만점
한 감상자의 예`;
      case 'time': { const [, n, , d] = M.TIMELINE[M.timeAt(s).k]; return `${n}\n${d}`; }
    }
    return '';
  },
});
