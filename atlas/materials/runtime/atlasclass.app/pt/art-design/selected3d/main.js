// Chapter 6: Selected Works and presenting, on the shared book.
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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} de ${M.IMAGES} imagens
${M.SW.works} obras × ${M.SW.views} vistas, ${M.pc(M.SW.weight)} da nota`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${n} de ${M.SW.works} de uma mesma família
${S.si.length} também no Sustained Investigation`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `vista 2: ${Math.round(d)}° da vista 1
lado visto a sen ${Math.round(d)}° = ${M.pc(M.sideShare(d))} da sua profundidade`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
a obra ocupa ${M.pc(M.fill(u))} da largura do enquadramento`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${Math.round(M.LEN[f.key] * M.typed(s, i))} de ${f.max} caracteres
${M.PER_WORK} por obra, ${M.ALL_WORKS} para todas as ${M.SW.works}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `materials: ${t.materials} (${t.materials.length})
processes: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
rubrica C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `evidência visual: coluna ${c.level}
${M.capped(c) ? `uma regra de decisão limita: no máximo ${M.CAP}` : "elegível para os cinco"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `fonte: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "ainda não citada"}
transformada: ${Math.round(p.rise * M.LAYERS)} de ${M.LAYERS} camadas`; }
      case 'submit': return `${M.uploaded(M.U(s, 'submit'))} de ${M.IMAGES} imagens enviadas
prazo ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
