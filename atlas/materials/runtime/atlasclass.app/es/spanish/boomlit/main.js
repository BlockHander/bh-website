// Chapter 7: El Boom latinoamericano, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'boom': { const w = M.WORKS[M.boomK(M.U(s, 'boom'))]; return `${w.author}, “${w.title}”\n${w.book}, ${w.year} · ${w.country}`; }
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} de ${M.TASTES.length} gustos ya son de Borges
recurso: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? "o: un sueño en el sanatorio\nel final ambiguo" : `Dahlmann: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}
civilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? "Tonaya: los perros ladran\nIgnacio ya no contesta" : "el camino de noche\n“¿No oyes ladrar los perros?”";
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `agua ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}
el pasado vuelve al presente`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? "la inversión: la selva es real\nla ciudad era el sueño" : `episodio ${p.ep + 1} de ${M.EPISODES.length}: ${M.EPISODES[p.ep]}
${M.PLANE[p.ep] ? "la ciudad" : "la selva"}`; }
      case 'siesta': return `el pueblo a la hora de la siesta
mirando: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} de ${M.HOUSES} casas repintadas
hipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? "dos palabras secretas, solo para él\nel lector nunca las oye" : "un discurso para la multitud\npalabras públicas, poder público";
      case 'compara': return `P4: dos textos, un tema
contenido 1–5 · lengua 1–5`;
    }
    return '';
  },
});
