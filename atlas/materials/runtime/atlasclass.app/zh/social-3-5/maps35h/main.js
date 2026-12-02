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
      case 'cover': { const d = M.DIRS[M.dirAt(c).k]; return `指向${d[0]}（${d[1]}）`; }
      case 'town': { const w = M.walker(c), b = n => `${n} block${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; return `向东 ${b(Math.floor(w.x + 1e-6))}，向北 ${b(Math.floor(w.y + 1e-6))}
${w.out ? "走路去学校" : "走路回家"}`; }
      case 'scale': { const n = M.laid2(c); return `${n} × ${M.SCALE.miles} 英里 = ${n * M.SCALE.miles} 英里`; }
      case 'world': {
        if (!page.look.grid) return `${M.contAt(c)}
${M.CONTINENTS.length} 个大洲，${M.OCEANS.length} 个大洋`;
        const cy = M.CITIES[M.cityAt(c).k]; return `${cy.name}\n${M.fmtLat(cy.lat)}, ${M.fmtLon(cy.lon)}`;
      }
      case 'themes': { const k = M.themeAt(c); return `第 ${k + 1} 个主题，共 ${M.THEMES.length} 个：${M.THEMES[k][0]}
${M.THEMES[k][1]}`; }
    }
    return '';
  },
});
