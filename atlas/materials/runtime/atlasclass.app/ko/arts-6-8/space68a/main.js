// Chapter 3 of Art and Music 6–8: drawing space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const d = M.boxDepth(s); return `유리 뒤 ${d.toFixed(1)} ft의 상자
그려진 폭 ${(M.BOX * M.scaleAt(-d)).toFixed(2)} ft`; }
      case 'cues': { const d = M.walker(s); return `${d.toFixed(1)} ft 뒤의 기둥
${M.POST} ft 중 ${M.drawnHeight(d).toFixed(2)} ft로 그려짐`; }
      case 'one': return "소실점 1개\n지평선 위";
      case 'two': return `소실점 2개
보이는 면: ${M.seen(M.box2y(s))}`;
      case 'air': return `${(M.walkerAir(s) + 1).toFixed(1)}번째 능선의 나무
농도 ${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`;
    }
    return '';
  },
});
