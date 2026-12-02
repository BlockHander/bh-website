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
      case 'borges': { const k = Math.min(Math.floor(M.borgesU(M.U(s, 'borges')).go), M.TASTES.length); return `${k} of ${M.TASTES.length} tastes now Borges’s\ndevice: desdoblamiento`; }
      case 'sur': { const p = M.surU(M.U(s, 'sur')); return p.dream > 0.5 ? 'or: a dream in the sanatorium\nthe ambiguous ending' : `Dahlmann: ${M.SUR.stops[Math.min(Math.floor(p.walk * M.SUR.stops.length), M.SUR.stops.length - 1)]}\ncivilización → barbarie`; }
      case 'perros': return M.perrosU(M.U(s, 'perros')).bark > 0.5 ? 'Tonaya: the dogs bark\nIgnacio no longer answers' : 'the road at night\n“¿No oyes ladrar los perros?”';
      case 'chac': { const p = M.chacU(M.U(s, 'chac')); return `water ${Math.round(100 * p.water)}% · ${p.flesh > 0.5 ? 'flesh' : 'stone'}\nthe past returns to the present`; }
      case 'noche': { const p = M.nocheU(M.U(s, 'noche')); return p.swap > 0.5 ? 'the reversal: the jungle is real\nthe city was the dream' : `episode ${p.ep + 1} of ${M.EPISODES.length}: ${M.EPISODES[p.ep]}\n${M.PLANE[p.ep] ? 'the city' : 'the jungle'}`; }
      case 'siesta': return `the town at siesta time\nwatching: ${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`;
      case 'ahogado': return `${Math.round(M.HOUSES * M.ahogadoU(M.U(s, 'ahogado')).paint)} of ${M.HOUSES} houses repainted\nhipérbole · realismo mágico`;
      case 'palabras': return M.palabrasU(M.U(s, 'palabras')).two > 0.3 ? 'two secret words, for him alone\nthe reader never hears them' : 'a speech for the crowd\npublic words, public power';
      case 'compara': return `Q4: two texts, one theme\ncontent 1–5 · language 1–5`;
    }
    return '';
  },
});
