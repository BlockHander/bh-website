// Chapter 1: maps and the five themes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 3.2,   // open with the pointer turned to the northeast
  lookKeys: ['grid'],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const d = M.DIRS[M.dirAt(c).k]; return `${d[0]}を指している（${d[1]}）`; }
      case 'town': { const w = M.walker(c), b = n => `${n} block${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; return `東へ${b(Math.floor(w.x + 1e-6))}、北へ${b(Math.floor(w.y + 1e-6))}
${w.out ? "学校へ歩く" : "家へ歩く"}`; }
      case 'scale': { const n = M.laid2(c); return `${n} × ${M.SCALE.miles}マイル = ${n * M.SCALE.miles}マイル`; }
      case 'world': {
        if (!page.look.grid) return `${M.contAt(c)}
${M.CONTINENTS.length}の大陸、${M.OCEANS.length}の海洋`;
        const cy = M.CITIES[M.cityAt(c).k]; return `${cy.name}\n${M.fmtLat(cy.lat)}, ${M.fmtLon(cy.lon)}`;
      }
      case 'themes': { const k = M.themeAt(c); return `テーマ${k + 1}／${M.THEMES.length}：${M.THEMES[k][0]}
${M.THEMES[k][1]}`; }
    }
    return '';
  },
});
