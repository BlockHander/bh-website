// Chapter 7: selected works and presenting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['rel', 'ctx'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `obra ${k + 1} de ${M.SW.works}${(page.look.rel || 0) > 0.5 ? (k < 3 ? ": relacionada (el círculo rojo)" : ": sin relación") : ''}
Selected Works: ${M.SW.weight}% de la puntuación`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
materiales · procesos · ideas`;
      case 'rubric': { const c = M.caseAt(s); return `texto: ${M.WRITTEN_SHORT[c.written]}
evidencia en ${c.level} → puntuación ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} entradas (hipotéticas)
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `cítala y transfórmala
cita de la imagen: hasta ${M.limit('citation')} caracteres`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `contexto: ${M.CONTEXT.join(', ')}
una obra hecha, y vista` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
describir → analizar → interpretar → evaluar`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `dos lámparas: bordes a ${pc(M.TWO_LAMP)} del centro` : `una lámpara: borde lejano a ${pc(M.ONE_LAMP)} del borde cercano`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025: ${M.PASS}% obtuvo 3 o más`;
      case 'choose': return `elegidas: obras ${M.CHOSEN.map(i => i + 1).join(', ')}
habilidad + síntesis, idea visible`;
    }
    return '';
  },
});
