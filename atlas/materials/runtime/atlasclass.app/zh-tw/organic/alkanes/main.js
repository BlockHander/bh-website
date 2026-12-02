// Chapter 3: alkanes and cycloalkanes, on the shared book.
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
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'name': return `${M.NAMED.name}\n${M.NAMED.formula}`;
      case 'newman': { const p = M.phiAt(t); return `φ ${p.toFixed(0)}°  ${M.confName(p)}
E ${M.butaneE(p).toFixed(1)} kJ/mol`; }
      case 'rings': { const r = M.ringNow(t); return `${r.name}  平面時的角度 ${M.planarAngle(r.n)}°
張力 ${(r.kcal * M.KCAL).toFixed(1)} kJ/mol`; }
      case 'chair': return M.flipU(t) < 0.5 ? "紅色:直立   藍色:平伏" : "紅色:平伏   藍色:直立";
      case 'methyl': { const sh = M.share(M.AVAL.Me); return `${M.flipU(t) < 0.5 ? "甲基在平伏位置" : "甲基在直立位置"}
25 °C 時:${(100 * sh.eq).toFixed(0)}% 平伏 · ${(100 * (1 - sh.eq)).toFixed(0)}% 直立`; }
    }
    return '';
  },
});
