// Chapter 4: narration, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['fp', 'lim', 'third', 'reader'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cones': { const L = page.look, u = M.U(s, 'cones'), w = M.modeW(u, L.third ? M.CYCLE_3RD : M.CYCLE_ALL), k = L.fp ? 'fp' : L.lim ? 'lim' : Object.keys(w).reduce((a, b) => w[b] > w[a] ? b : a), m = M.MODES.find(x => x.key === k);
        return `${m.name}: ${m.who}
ve ${m.sees}; sabe ${m.knows}`; }
      case 'voice': return "Poe escribe la página; el narrador la dice\na un “you” que lo cree loco";
      case 'speaker': { const a = M.manAt(M.U(s, 'speaker')); return `verso ${a.i + 1}: ${M.HARDY_MAN.lines[a.i]}
${M.MAN_BEATS[a.i]} pulso${M.MAN_BEATS[a.i] > 1 ? 's' : ''} (${M.MAN_BEATS[a.i] - 1} raya${M.MAN_BEATS[a.i] === 2 ? '' : 'es'})`; }
      case 'distance': return page.look.reader ? "Jane, diez años después de casarse, se dirige al lector" : `distancia: ${M.distName(M.distU(M.U(s, 'distance')))}
detalles mostrados: ${Math.round(M.DETAILS * (1 - 0.85 * M.distU(M.U(s, 'distance'))))} de ${M.DETAILS}`;
      case 'stream': return "un solo flujo continuo de pensamiento\nahora → Bourton → Peter Walsh → ahora";
      case 'dial': { const k = M.dialStep(M.U(s, 'dial')); return `palabras leídas: ${k} de ${M.TONE_WORDS.length}
tono: ${M.dialName(M.dialAt(M.U(s, 'dial')))}`; }
      case 'diction': { const u = M.U(s, 'diction'); return `las palabras del narrador: ${M.tilesIn(u, M.DICTION.gilman.length)}
palabras neutras: ${M.tilesIn(u, M.DICTION.plain.length)}`; }
      case 'syntax': return `${M.SENTENCES} oraciones, ${M.CLAUSES.length} cláusulas, sin verbo principal
“fog” ${M.FOG_ALL} veces; ${M.FOG_OPEN} cláusulas empiezan con ella`;
      case 'omit': { const a = M.dukeAt(M.U(s, 'omit')), d = M.DUKE[Math.max(a.k, 0)]; return `verso ${a.line} de ${M.DUCHESS.lines.length}
en: ${d.name}`; }
      case 'gap': return `dice: calma
muestra: ${M.agitIn(M.U(s, 'gap'))} de ${M.AGIT_N} marcas de agitación`;
      case 'voices': { const i = M.ruinAt(M.U(s, 'voices')); return `verso ${i + 1}: ${M.RUINED_WHO[i] === 'friend' ? "la amiga" : '’Melia'}
la amiga ${M.RUIN_COUNT.friend} versos · ’Melia ${M.RUIN_COUNT.melia}`; }
      case 'shift': return "rojo: el niño, entonces · azul: el hombre, ahora\nuna ilustración, no una medición";
    }
    return '';
  },
});
