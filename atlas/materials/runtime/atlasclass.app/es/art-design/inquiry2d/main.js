// Chapter 6: the sustained investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const rule = (s, row) => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k], n = M.stopAt(x.ans); return `${x.ans.slice(0, n + 1).map(a => a ? 'yes' : 'no').join(' → ')}
fila ${row}: puntuación ${M.score(row, x.ans)}`; };

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['tags'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.wallShown(M.U(s, 'wall')); return k ? `imagen ${k} de ${M.SI.images}: ${M.WALL[k - 1].kind}
${M.SI.share}% de la puntuación` : `${M.SI.images} imágenes
${M.SI.share}% de la puntuación`; }
      case 'sort': { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return `${st.inquiry ? 'inquiry' : "tema o tópico: la fila A otorga 1"}\n${st.why}`; }
      case 'qtree': { const i = Math.min(Math.floor(M.U(s, 'qtree') / 0.3), M.QUESTS.length - 1); return `versión ${i + 1} de la indagación (${M.QUESTS[i].when})
hipotético`; }
      case 'thumbs': return `${M.THUMBS} posibilidades · ${M.RANKED.length} clasificadas · 1 elegida
hipotético`;
      case 'select': return `${M.MATERIAL.name}
material → preguntas de proceso y de idea`;
      case 'per': return `${M.perPhase(M.U(s, 'per'))}
una variable a la vez`;
      case 'doc': return `imágenes de proceso y de detalle: tamaño N/A
obra terminada: ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`;
      case 'mpi': { const k = M.mpiAt(M.U(s, 'mpi')).k; return `fila C: ${k + 1}
${M.MPI_STATES[k]}`; }
      case 'rowA': return rule(s, 'A');
      case 'rowB': return rule(s, 'B');
      case 'rowCD': return `${rule(s, 'C').split('\n')[1]} · ${rule(s, 'D').split('\n')[1]}
solo evidencia visual`;
      case 'weights': { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return `${M.ROWS.map(r => `${r} ${p.s[r]}`).join('  ')}\nweights ${M.ROWS.map(r => `${M.WEIGHT[r]}%`).join(' · ')}`; }
      case 'write': return `indicaciones: ${M.SI.prompt} caracteres cada una
por imagen: ${M.FIELDS.filter(f => f.max).map(f => f.max).join(' · ')}`;
      case 'ai': { const i = Math.round(Math.min(Math.max((M.U(s, 'ai') - 0.04) / 0.76, 0), 1) * (M.PHASES.length - 1)); return `${M.PHASES[i]}
IA generativa ${M.genAllowed(i) ? 'allowed' : 'prohibited'} · se permite la edición no generativa`; }
      case 'year': { const k = M.yearMonth(M.U(s, 'year')); return `${M.PLAN[k].m}: ${M.PLAN_CUM[k]} de ${M.SI.images} imágenes
fecha límite ${M.DEADLINE}`; }
    }
    return '';
  },
});
