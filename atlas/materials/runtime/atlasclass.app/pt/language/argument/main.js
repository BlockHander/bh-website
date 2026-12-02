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
      case 'terms': return "termos-chave: value · simplifying\ndefina-os e a posição vem em seguida";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
Linha A: ${t.verdict}`; }
      case 'sources': return `${M.SOURCES.length} gavetas de evidências
agora: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "a base geral racha\na específica aguenta" : "a mesma carga nas duas bases";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${mm(m)} de ${M.PLAN_MIN}:00
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
mais largo que suas afirmações` : `qualificado para caber nas afirmações`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `Linha B, ${b.pts} de 4: evidência ${b.evidence}
comentário ${b.commentary}`; }
      case 'context': return "Linha C: sofisticação (sophistication), 0 ou 1\no argumento em um quadro mais amplo";
      case 'essay': return `${M.PARTS.length} parágrafos em cerca de ${M.PLAN[1].min} minutos de escrita
a tese no primeiro e, ampliada, no último`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `o ensaio de exemplo: ${n} de ${M.MAX}
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
