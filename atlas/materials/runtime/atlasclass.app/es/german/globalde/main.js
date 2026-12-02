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
      case 'map': { const p = M.STOPS[M.stopNow(M.U(s, 'map'))]; return `der Rhein · ${M.COUNTRIES} países
${p.de}: ${p.en}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'bike': { const r = M.SHARE.find(x => !x.route); return `con la ruta: la proporción más que se duplicó
${r.area}, sin ruta: ${r.before}% → ${r.after}%`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${n} de ${M.LINKS.length} afirmaciones unidas al gráfico
las dos fuentes, una conclusión`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `Trockenheit = ${M.CONTEXT.en}
${M.CONTEXT.parts.join(' + ')}` : "una palabra desconocida\nlee las palabras que la rodean"; }
      case 'real': return M.realU(M.U(s, 'real')).go > 0.5 ? `${M.REAL.de}
wenn: verbo al final · oración principal: verbo primero` : `${M.REAL.plainDe}
dos oraciones simples`;
      case 'hypo': { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return h ? `${M.HYPO.hypoDe}
hipotético: no es así ahora` : `${M.HYPO.realDe}
real: puede ocurrir`; }
      case 'gen': { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return `${g.prep} ${g.gen.join(' ')}\n${g.en} · ${g.g}`; }
      case 'conn': { const p = M.connU(M.U(s, 'conn')), r = p.b > 0.5 ? 1 : 0, c = M.CONN[r], on = (r ? p.b : p.a) > 0.5 && p.back < 0.5; return `${on ? c.bDe : c.aDe}\n${on ? c.rule : `${c.from}: el orden de palabras no cambia`}`; }
      case 'sources': return `${M.SOURCES.length} fuentes: Hörtext, Artikel, Infografik
usa las tres para 2 puntos`;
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
