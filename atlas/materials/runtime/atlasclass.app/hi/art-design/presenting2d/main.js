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
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `कृति ${k + 1} / ${M.SW.works}${(page.look.rel || 0) > 0.5 ? (k < 3 ? ": संबंधित (लाल वृत्त)" : ": असंबंधित") : ''}
Selected Works: स्कोर का ${M.SW.weight}%`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
सामग्री · प्रक्रियाएँ · विचार`;
      case 'rubric': { const c = M.caseAt(s); return `लेखन: ${M.WRITTEN_SHORT[c.written]}
प्रमाण ${c.level} पर → स्कोर ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `${p.strong ? 'strong' : 'weak'} प्रविष्टियाँ (काल्पनिक)
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `उद्धृत करें, और रूपांतरित करें
छवि-संदर्भ: ${M.limit('citation')} अक्षर तक`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `संदर्भ: ${M.CONTEXT.join(', ')}
कृति जो बनी, और देखी गई` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
वर्णन → विश्लेषण → व्याख्या → मूल्यांकन`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `दो लैंप: किनारे केंद्र के ${pc(M.TWO_LAMP)}` : `एक लैंप: दूर का किनारा पास के किनारे का ${pc(M.ONE_LAMP)}`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025: ${M.PASS}% ने 3 या उससे अधिक पाया`;
      case 'choose': return `चुनी गईं: कृतियाँ ${M.CHOSEN.map(i => i + 1).join(', ')}
कौशल + संश्लेषण, विचार दिखाई देता है`;
    }
    return '';
  },
});
