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
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `obra ${k + 1} de ${M.SW.works}${(page.look.rel || 0) > 0.5 ? (k < 3 ? ": relacionada (o círculo vermelho)" : ": sem relação") : ''}
Selected Works: ${M.SW.weight}% da pontuação`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
materiais · processos · ideias`;
      case 'rubric': { const c = M.caseAt(s); return `texto: ${M.WRITTEN_SHORT[c.written]}
evidência em ${c.level} → nota ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} respostas (hipotético)
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `cite-a e transforme-a
citação da imagem: até ${M.limit('citation')} caracteres`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `contexto: ${M.CONTEXT.join(', ')}
uma obra feita e vista` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
descrever → analisar → interpretar → avaliar`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `duas lâmpadas: bordas a ${pc(M.TWO_LAMP)} do centro` : `uma lâmpada: borda distante a ${pc(M.ONE_LAMP)} da borda próxima`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025: ${M.PASS}% tiraram 3 ou mais`;
      case 'choose': return `escolhidas: obras ${M.CHOSEN.map(i => i + 1).join(', ')}
habilidade + síntese, ideia visível`;
    }
    return '';
  },
});
