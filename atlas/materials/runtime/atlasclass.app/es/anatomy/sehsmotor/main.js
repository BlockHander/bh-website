// Chapter 13: motor learning, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 13, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ability': { const k = M.SKILLS[M.cycle(s, 'ability', M.SKILLS.length).k]; return `${k.name}
se apoya en ${k.uses.map(i => M.ABILITIES[i].toLowerCase()).join(', ')}`; }
      case 'classify': { const k = M.CSKILLS[M.cycle(s, 'classify', M.CSKILLS.length).k]; return `${k.name}\n${M.CONTINUA.map((c, i) => k.at[i] < 0.5 ? c.ends[0] : c.ends[1]).join(' · ')}`; }
      case 'ipm': return "entrada → percepción → decisión → salida\nla retroalimentación regresa a la entrada";
      case 'hick': { const n = Math.round(M.hickN(M.U(s, 'hick'))); return `N = ${n}: TR = ${M.HICK.a} + ${M.HICK.b} × ${f(Math.log2(n), 2)} = ${f(M.rt(n), 2)} s
TR simple ${f(M.rt(1), 2)} s`; }
      case 'memory': return `sensorial: menos de un segundo · MCP: ${M.STM_ITEMS} ± 2 elementos, 20–30 s
MLP: prácticamente ilimitada`;
      case 'stages': { const n = M.SESSIONS * 0.999 * M.smooth(0.04, 0.88, M.U(s, 'stages')); return `${f(n)} sesiones: etapa ${M.STAGES[M.stageOf(n)].name.toLowerCase()}
rendimiento ${f(100 * M.perfAt(n))}% del máximo (ilustrativo)`; }
      case 'practice': return `masiva ${M.total(M.MASSED)} min · distribuida ${M.DIST.blocks} × ${M.DIST.work} min
con descansos de ${M.DIST.rest} min (${M.total(M.DIST)} min en total)`;
      case 'transfer': { const t = M.TRANSFER[M.cycle(s, 'transfer', 3).k]; return `${t.name} transfer\n${t.is}`; }
      case 'feedback': return `CR: ${f(100 * M.PUTT.short)} cm corto
CD: cara abierta ${M.PUTT.face}° en el impacto`;
      case 'curves': { const c = M.CURVES[M.cycle(s, 'curves', M.CURVES.length).k]; return `${c.name}\n${c.is}`; }
      case 'selective': return `pasan ${M.CUES.filter(c => c.on).length} señales relevantes
${M.CUES.filter(c => !c.on).length} señales irrelevantes filtradas`;
      case 'nideffer': { const n = M.NIDEFFER[M.cycle(s, 'nideffer', 4).k]; return `${n.name}\n${n.ex}`; }
    }
    return '';
  },
});
