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
      case 'mirror': return `imej cermin diputar ${((M.mirrorTurn(t) * 180 / Math.PI) % 360).toFixed(0)}°
boleh ditindihkan: tidak pernah`;
      case 'cip': return `${M.CIP.names.slice(0, 3).join(' → ')}\n${M.cipU(t) > 0.8 ? "lawan arah jam: S" : "H menghala menjauh"}`;
      case 'polar': { const x = M.sampleNow(t), a = M.observed(x.ee); return `${x.name}  ee ${Math.abs(100 * x.ee).toFixed(0)}%
α = ${a < -0.01 ? '−' : a > 0.01 ? '+' : ''}${Math.abs(a).toFixed(1)}° (1 dm)`; }
      case 'tart': return "R,R dan S,S: enantiomer\nR,S: meso, akiral";
      case 'ez': return M.BUTENE.map(b => `${b.name} (${b.ez})  t.d. ${b.bp} °C`).join('\n');
    }
    return '';
  },
});
