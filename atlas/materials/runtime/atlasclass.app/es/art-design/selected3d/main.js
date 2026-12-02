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
      case 'shelf': { const a = M.shotAt(s); return `${a.taken} de ${M.IMAGES} imágenes
${M.SW.works} obras × ${M.SW.views} vistas, ${M.pc(M.SW.weight)} de la calificación`; }
      case 'choose': { const S = M.SETS[M.setAt(s).k], n = S.fam.reduce((a, b) => a + b); return `${S.name}: ${n} de ${M.SW.works} de una misma familia
${S.si.length} también en la Sustained Investigation`; }
      case 'views': { const d = M.view2(M.U(s, 'views')); return `vista 2: a ${Math.round(d)}° de la vista 1
el lado visto con sen ${Math.round(d)}° = ${M.pc(M.sideShare(d))} de su profundidad`; }
      case 'photo': { const u = M.U(s, 'photo'); return `${M.photoStep(u)}
la obra ocupa ${M.pc(M.fill(u))} del ancho del encuadre`; }
      case 'fields': { const f = M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)], i = M.FIELDS.indexOf(f); return `${f.name}: ${Math.round(M.LEN[f.key] * M.typed(s, i))} de ${f.max} caracteres
${M.PER_WORK} por obra, ${M.ALL_WORKS} para las ${M.SW.works}`; }
      case 'twig': { const t = M.twigU(M.U(s, 'twig')).swap < 0.5 ? M.TWIG.plain : M.TWIG.specific; return `materials: ${t.materials} (${t.materials.length})
processes: ${t.processes} (${t.processes.length})`; }
      case 'synth': { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return `${t.name}
rúbrica C: ${t.c.toLowerCase()} (${t.pts})`; }
      case 'rubric': { const c = M.CASES[M.caseAt(s).k]; return `evidencia visual: columna ${c.level}
${M.capped(c) ? `una regla de decisión lo limita: máximo ${M.CAP}` : "elegible para los cinco"} → ${M.best(c)}`; }
      case 'integrity': { const p = M.integU(M.U(s, 'integrity')); return `fuente: ${p.cite > 0.5 && p.out < 0.5 ? 'cited' : "aún sin citar"}
transformadas: ${Math.round(p.rise * M.LAYERS)} de ${M.LAYERS} capas`; }
      case 'submit': return `${M.uploaded(M.U(s, 'submit'))} de ${M.IMAGES} imágenes subidas
fecha límite ${M.SUBMIT.due}, ${M.SUBMIT.time}`;
    }
    return '';
  },
});
