// Chapter 6 of Discrete Math: graphs and trees, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 14,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return `차수 ${M.KDEG.join(', ')}
홀수 ${M.KODD}개: 오일러 경로 없음`;
      case 'degree': { const k = M.reveal(t(s, 'degree'), 'degree', M.HE.length).k; return `변 ${k}개
차수의 합 ${2 * k}`; }
      case 'euler': return `그린 변 ${M.eulerAt(t(s, 'euler')).k} / ${M.EE.length}`;
      case 'trees': { const st = M.treesAt(t(s, 'trees')); return `꼭짓점 ${M.TN}개, 변 ${st.k + (st.extra > 0.5 ? 1 : 0)}개
${st.extra > 0.5 ? "사이클이 있음: 트리가 아님" : "트리"}`; }
      case 'mst': { const k = M.mstAt(t(s, 'mst')).k; return `트리 가중치 ${M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((a, [e]) => a + M.WE[e][2], 0)} (최종 ${M.MST_W})`; }
      case 'dijkstra': { const k = M.dijkAt(t(s, 'dijkstra')).k, v = M.DIJK.order[k - 1]; return v === undefined ? "A에서" : `${M.WN[v]}: 거리 ${M.DIJK.dist[v]}`; }
      case 'color': return `χ = ${M.CHROMATIC}
V − E + F = ${M.CV - M.CEN + M.CF}`;
    }
    return '';
  },
});
