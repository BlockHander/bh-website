// Chapter 6: the rhetorical analysis essay (AP English Language, free-response question 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `oración ${c.n}: Roosevelt ${c.name}
por qué: ${c.why}`; }
      case 'prompt': return `contexto → la situación retórica
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "exigencia: la Depresión" : u < 0.6 ? "el autor responde: un mensaje" : "el propósito: confianza y luego acción"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `Fila A: ${t.ok ? "1 punto" : "0 puntos"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `por movimiento: ${M.MOVES.length} etapas, en orden` : "por elección: una elección por párrafo";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `integrada: ${M.EMBED_WORDS} palabras, dentro de tu oración` : "suelta: un bloque, fuera de ella";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `Fila B: ${b.pts} de 4`; }
      case 'tension': return `franqueza ⟷ confianza
bisagra: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length} palabras
cita las oraciones ${p.s.join(', ')}`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.TOTAL} de ${M.EXAM.points}`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
