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
      case 'mirror': return `鏡像轉了 ${((M.mirrorTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
可重疊:永遠不會`;
      case 'cip': return `${M.CIP.names.slice(0, 3).join(' → ')}\n${M.cipU(t) > 0.8 ? "逆時針:S" : "H 朝向遠離視線的方向"}`;
      case 'polar': { const x = M.sampleNow(t), a = M.observed(x.ee); return `${x.name}  ee ${Math.abs(100 * x.ee).toFixed(0)}%
α = ${a < -0.01 ? '−' : a > 0.01 ? '+' : ''}${Math.abs(a).toFixed(1)}°(1 dm)`; }
      case 'tart': return "R,R 與 S,S:鏡像異構物\nR,S:內消旋,非掌性";
      case 'ez': return M.BUTENE.map(b => `${b.name}(${b.ez})  沸點 ${b.bp} °C`).join('\n');
    }
    return '';
  },
});
