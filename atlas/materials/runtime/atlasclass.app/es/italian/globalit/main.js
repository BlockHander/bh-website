// Chapter 6: global contexts, on the shared book.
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
      case 'map': { const p = M.PLACES[M.mapAt(M.U(s, 'map')).k]; return `${p.it}\n${p.has.join(' and ')}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'cable': { const r = M.COMMUTE.find(x => !x.cable); return `con estación: casi la mitad del tiempo
${r.quarter}, sin estación: ${r.before} → ${r.after} min`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${n} de ${M.LINKS.length} afirmaciones unidas al gráfico
las dos fuentes, una conclusión`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `siccità = ${M.CONTEXT.en}
de “mesi di” y “razionare l’acqua”` : "una palabra desconocida\nlee las palabras que la rodean"; }
      case 'real': return `se + presente → futuro ${M.REAL.en}`;
      case 'hypo': { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return `${h.words.join(' ')}\n${h.mood}`; }
      case 'imperf': { const k = M.turn(s, 'imperf', 6).k; return `${M.PERSONS[k]}\n${M.VERBS.map(v => M.imperf(v, k)).join(' · ')}`; }
      case 'conn': { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return `${c.a} ${c.c} ${c.b}\n${c.rel}`; }
      case 'sources': return `${M.SOURCES.length} fuentes: audio, artículo, gráfico
usa las tres para ganar 2 puntos`;
      case 'claims': return `${M.CLAIMS.length} afirmaciones, cada una con su evidencia
la tercera concede y luego responde`;
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return `${M.PARAS.length} paragraphs\n${k < 0 ? "la pila" : M.PARAS[k].name}`; }
      case 'rubric': { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return `${r.row} · ${r.name}: ${r.pts} de ${M.TOTAL}
${r.need}`; }
      case 'timing': { const m = M.timingAt(M.U(s, 'timing')); let a = 0; const p = M.PLAN.find(x => (a += x.min) > m) ?? M.PLAN.at(-1); return `minuto ${Math.floor(m)} de ${M.MINUTES}
${p.name}`; }
    }
    return '';
  },
});
