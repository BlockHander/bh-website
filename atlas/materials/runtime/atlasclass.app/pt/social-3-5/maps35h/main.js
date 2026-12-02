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
      case 'cover': { const d = M.DIRS[M.dirAt(c).k]; return `apontando para ${d[0]} (${d[1]})`; }
      case 'town': { const w = M.walker(c), b = n => `${n} block${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`; return `${b(Math.floor(w.x + 1e-6))} a leste, ${b(Math.floor(w.y + 1e-6))} ao norte
${w.out ? "indo para a escola" : "voltando para casa"}`; }
      case 'scale': { const n = M.laid2(c); return `${n} × ${M.SCALE.miles} milhas = ${n * M.SCALE.miles} milhas`; }
      case 'world': {
        if (!page.look.grid) return `${M.contAt(c)}
${M.CONTINENTS.length} continentes, ${M.OCEANS.length} oceanos`;
        const cy = M.CITIES[M.cityAt(c).k]; return `${cy.name}\n${M.fmtLat(cy.lat)}, ${M.fmtLon(cy.lon)}`;
      }
      case 'themes': { const k = M.themeAt(c); return `tema ${k + 1} de ${M.THEMES.length}: ${M.THEMES[k][0]}
${M.THEMES[k][1]}`; }
    }
    return '';
  },
});
