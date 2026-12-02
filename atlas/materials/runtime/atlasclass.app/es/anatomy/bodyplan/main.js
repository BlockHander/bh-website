// Chapter 1: the body's plan, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'levels': { const l = M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k]; return `${l.name} level\n${l.ex}`; }
      case 'terms': { const t = M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k]; return `${t.a} ↔ ${t.b}\n${t.say}`; }
      case 'planes': { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return `${p.name}
se divide en ${p.cuts}`; }
      case 'cavities': { const c = M.CAVITIES[M.cycle(s, 'cavities', M.CAVITIES.length).k]; return `${c.name} (${c.side})
contiene ${c.holds}`; }
      case 'tissues': { const t = M.TISSUES[M.cycle(s, 'tissues', 4).k]; return `${t.name} tissue\n${t.does}`; }
      case 'negative': { const u = M.U(s, 'negative'); return `${Math.round(M.TEMP.span * u)} min: ${M.tempAt(u).toFixed(1)} °C (punto de ajuste ${M.SET} °C)
${M.effectorAt(u)} (ilustrativo)`; }
      case 'positive': return `${M.laborStep(M.U(s, 'positive'))}
retroalimentación positiva: la respuesta refuerza el cambio`;
      case 'systems': { const x = M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k]; return `${x.name} system\n${x.does}`; }
    }
    return '';
  },
});
