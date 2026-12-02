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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} de 3 fuentes unidas a una afirmación
Fila B: ${n >= 3 ? 2 : n >= 2 ? 1 : 0} de 2 puntos`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
leído a partir de sus vecinas` : `${p.cue.filter(v => v > 0.5).length} de ${M.CONTEXT.cues.length} pistas
la palabra desconocida: ${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "palabra francesa → parecida en inglés" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "un cognado verdadero" : "un faux ami"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]} (encuesta hipotética)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `turno ${q.k + 1} de ${M.INTERVIEW.length}
${M.INTERVIEW[q.k][0] === 'A' ? "el presentador pregunta" : "la ingeniera responde"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "cinco pasos, en orden" : `paso ${k + 1}: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "negativo: ne … jamais alrededor del verbo" : "mandato afirmativo con tu"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "cinco párrafos" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c} (${p.en})
él ${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `ensayo de muestra: ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} de ${M.ESSAY.points}
postura 1 · fuentes 2 · argumento 2 · organización 2 · lengua 3`; }
    }
    return '';
  },
});
