// Chapter 2: life cycles and traits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the chrysalis lived, every kitten born, the plants grown
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': return `etapa ${M.stageAt(c) + 1} de ${M.BUTTERFLY.length}: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.kitShown(c)} de ${M.KITTENS} filhotes
cada um parecido com um dos pais, nenhum exatamente igual`;
      case 'plants': return `semana ${M.weekAt(c)}
regada ${Math.round(M.grow(c) * M.WET_CM)} cm, seca ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH} peixes nadando como um só
${M.hunter(c) > 0.5 ? "um caçador se aproxima" : "seguro no grupo"}`;
      case 'moths': return `mariposas escuras restantes: ${M.alive('dark', c)} de ${M.MOTHS.dark}
mariposas claras restantes: ${M.alive('light', c)} de ${M.MOTHS.light}`;
      case 'fossils': return M.sea(c) > 0.5 ? "há muito tempo: debaixo do mar" : "hoje: terra seca com conchas do mar na rocha";
    }
    return '';
  },
});
