// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return "términos clave: value · simplifying\ndefínelos y la postura se sigue de ahí";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Fila A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} cajones de evidencia
ahora: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "la base general se agrieta\nla específica aguanta" : "la misma carga sobre ambas bases";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} de ${M.PLAN_MIN}:00
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
más amplia que sus afirmaciones` : `matizada para ajustarse a sus afirmaciones`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Fila B, ${b.pts} de 4: evidencia ${b.evidence}
comentario ${b.commentary}`; }
      case 'context': return "Fila C: sofisticación, 0 o 1\nel argumento en un marco más amplio";
      case 'essay': return `${M.PARTS.length} párrafos en unos ${M.PLAN[1].min} minutos de escritura
la tesis en el primero y, ampliada, en el último`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `el ensayo de muestra: ${n} de ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
