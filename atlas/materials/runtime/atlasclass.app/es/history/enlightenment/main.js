// Chapter 4 of AP European History: scientific, philosophical and political developments, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),   // every run is 30 s; 24 s is late in each period, all drawn, Mars mid-loop
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.yearOf(c), a = M.ACADEMIES.filter(v => v.y <= y).pop(); return `${Math.round(y)}
${M.academiesBy(y)} de ${M.ACADEMIES.length} academias fundadas${a ? `
última: ${a.name}, ${a.city} (${a.y})` : ''}`; }
      case 'context': { const y = M.yearOf(c, M.STRIP.from, M.STRIP.to), w = M.workIn(y); return `${Math.round(y)}${w ? `\n${w.y}: ${w.text}` : ''}`; }
      case 'science': return `Año ${1 + Math.floor(M.frac((c - M.SKY.t0) / M.RUN) * M.RUN / M.SKY.earth)} de ${M.RUN / M.SKY.earth} de la Tierra
Marte, visto desde la Tierra: ${M.retrograde(c) ? "describiendo un bucle hacia atrás (retrógrado)" : "moviéndose hacia el este entre las estrellas"}`;
      case 'salon': { const y = M.yearOf(c, M.ENCY_RUN.from, M.ENCY_RUN.to), e = M.encyBy(y); return `Encyclopédie, ${Math.round(y)}
${e.text} de ${M.ENCY.textVols} volúmenes de texto · ${e.plates} de ${M.ENCY.plateVols} de láminas`; }
      case 'society': { const f = M.farmNow(c), y = M.yearOf(c, M.TOWN.from, M.TOWN.to), e = M.latest(M.ENGLAND, y); return `año ${f.k + 1} de 4: ${f.crops.map(k => M.CROPS[k].key).join(' · ')}
${e ? `Inglaterra, ${e[0]}: ${e[1]} millones` : ''}`; }
      case 'arts': return `Francia, capaces de firmar (${M.LITERACY.periods.join(' → ')})
hombres ${M.LITERACY.men.join('% → ')}% · mujeres ${M.LITERACY.women.join('% → ')}%`;
      case 'power': { const y = M.yearOf(c, M.POWER.from, M.POWER.to), r = M.rulersAt(y); return `${Math.round(y)}\n${r.map(m => `${m.name}`).join(' · ')}`; }
      case 'cause': { const { k } = M.causeNow(c); return ["cambios anteriores → la Revolución científica", "la Revolución científica → la Ilustración", "la Ilustración → sus efectos"][k]; }
      default: return '';
    }
  },
});
