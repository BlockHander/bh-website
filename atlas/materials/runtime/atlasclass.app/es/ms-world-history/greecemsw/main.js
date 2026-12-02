// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `${M.POLEIS.length} ciudades-estado y ${M.COLONIES.length} colonias en la figura
Los colonos griegos zarpan hacia nuevas ciudades`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "La flota de Darío zarpa hacia Atenas" : "El ejército de Jerjes marcha hacia el sur"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `votos: ${v.yes} a favor, ${v.no} en contra
${v.yes > v.no ? "la propuesta se aprueba" : "la propuesta es rechazada"}` : "la Asamblea debate\nsolo los ciudadanos pueden votar"; }
      case 'sparta': return `${M.SPARTA.kings} reyes · ${M.SPARTA.elders} ancianos · ${M.SPARTA.ephors} éforos
los ilotas superan por mucho a los espartanos`;
      case 'golden': return `columnas levantadas: ${M.colsUp(c)} de ${M.COLS}
construido ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
Alejandro en ${s[0]}`; }
      default: return '';
    }
  },
});
