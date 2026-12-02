// Chapter 4: stereochemistry, on the shared book.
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
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'mirror': return `거울상을 ${((M.mirrorTurn(t) * 180 / Math.PI) % 360).toFixed(0)}° 돌림
겹쳐지는가: 결코 아님`;
      case 'cip': return `${M.CIP.names.slice(0, 3).join(' → ')}\n${M.cipU(t) > 0.8 ? "시계 반대 방향: S" : "H가 뒤쪽을 향함"}`;
      case 'polar': { const x = M.sampleNow(t), a = M.observed(x.ee); return `${x.name}  ee ${Math.abs(100 * x.ee).toFixed(0)}%
α = ${a < -0.01 ? '−' : a > 0.01 ? '+' : ''}${Math.abs(a).toFixed(1)}° (1 dm)`; }
      case 'tart': return "R,R과 S,S: 거울상 이성질체\nR,S: 메조, 비키랄";
      case 'ez': return M.BUTENE.map(b => `${b.name} (${b.ez})  끓는점 ${b.bp} °C`).join('\n');
    }
    return '';
  },
});
