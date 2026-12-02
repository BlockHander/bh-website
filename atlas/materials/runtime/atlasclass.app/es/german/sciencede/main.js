// Chapter 4: science and technology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "cinco lugares de la ciencia\nAlemania, Austria, Suiza" : `${M.PLACES[k].name}, ${M.PLACES[k].city}
desde ${M.PLACES[k].year}`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
leída a partir de sus vecinas` : `${p.cue.filter(v => v > 0.5).length} de ${M.CONTEXT.cues.length} pistas
la palabra desconocida: bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\nel último sustantivo fija el artículo" : "dos sustantivos, dos artículos\nse cierran en una sola palabra"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "palabra alemana → parecida en inglés" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "un cognado verdadero" : "un falso amigo"}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]} (encuesta hipotética)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `turno ${q.k + 1} de ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "el presentador pregunta" : "la investigadora responde"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "cinco pasos, en orden" : `paso ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "qué no hacer" : "un mandato con Sie"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
el prefijo al final` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
el infinitivo, en una pieza`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\npasiva: wird … recycelt" : "Das Werk recycelt das Handy.\nactiva"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} de 3 fuentes unidas a una afirmación
Fila B: ${n >= 3 ? 2 : n >= 2 ? 1 : 0} de 2 puntos`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "cinco párrafos" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "sin conector"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `ensayo de muestra: ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} de ${M.ESSAY.points}
postura 1 · fuentes 2 · argumento 2 · organización 2 · lengua 3`; }
    }
    return '';
  },
});
