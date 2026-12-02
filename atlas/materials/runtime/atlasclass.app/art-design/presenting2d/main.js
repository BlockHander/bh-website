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
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `work ${k + 1} of ${M.SW.works}${(page.look.rel || 0) > 0.5 ? (k < 3 ? ': related (the red circle)' : ': unrelated') : ''}\nSelected Works: ${M.SW.weight}% of the score`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}\nmaterials · processes · ideas`;
      case 'rubric': { const c = M.caseAt(s); return `writing: ${M.WRITTEN_SHORT[c.written]}\nevidence at ${c.level} → score ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} entries (hypothetical)\n${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `cite it, and transform it\nimage citation: up to ${M.limit('citation')} characters`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `context: ${M.CONTEXT.join(', ')}\na work made, and viewed` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}\ndescribe → analyze → interpret → evaluate`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `two lamps: edges ${pc(M.TWO_LAMP)} of center` : `one lamp: far edge ${pc(M.ONE_LAMP)} of near edge`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%\n2025: ${M.PASS}% scored 3 or higher`;
      case 'choose': return `chosen: works ${M.CHOSEN.map(i => i + 1).join(', ')}\nskill + synthesis, idea visible`;
    }
    return '';
  },
});
