// Chapter 1: forces and magnets, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const best = M.DESIGNS.find(d => d[0] === M.BEST);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the rope pulled right, the magnet pushed away, the door shut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'tug': { const [l, r] = M.pullsAt(c); return `왼쪽으로 ${l}, 오른쪽으로 ${r} 당김
${l === r ? "균형: 줄이 가만히 있다" : "불균형: 줄이 오른쪽으로 움직인다"}`; }
      case 'push': return M.U(c) < M.KICK ? "곧게 구르는 중" : `옆에서 밀림
${M.TURN}° 꺾임`;
      case 'swing': return `그네 한 번: 약 ${M.PERIOD}초
지금까지 흔들린 횟수: ${M.swingsDone(c)}`;
      case 'magnets': return M.attracts(c) ? "S극이 N극을 마주 봄\n다른 극끼리 끌어당김" : "N극이 N극을 마주 봄\n같은 극끼리 밀어냄";
      case 'latch': return `설계 ${M.BEST}: 클립 ${best[2]}개를 붙잡음, 값 $${best[3]}
문 ${M.doorOpen(c) < 0.02 ? 'shut' : 'open'}`;
    }
    return '';
  },
});
