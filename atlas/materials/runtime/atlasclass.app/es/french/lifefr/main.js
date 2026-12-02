// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'day': { const h = M.hourAt(M.U(s, 'day')); return `${M.clock(h)}
${M.MEALS.fr.name}: déjeuner ${M.clock(M.MEALS.fr.meals[1][1])} · ${M.MEALS.us.name}: almuerzo ${M.clock(M.MEALS.us.meals[1][1])}`; }
      case 'infer': return `dicho: ${M.STORY.infer[0].says}
inferido: ${M.STORY.infer[0].means}`;
      case 'chart': return `${M.SPORT.rows[0][0]}: ${M.SPORT.rows[0][1]}% → ${M.SPORT.rows.at(-1)[0]}: ${M.SPORT.rows.at(-1)[1]}%
${M.SPORT.n} jóvenes (hipotético)`;
      case 'guide': { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return `${n} de ${M.STEPS.length} pasos
${n > M.STEP_INFER ? "paso 3: inferir la razón" : "mandatos, en orden"}`; }
      case 'doubt': { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return `${d.t} ${M.CLAUSE.subj} ${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${d.mood === 'subj' ? "duda o negación: subjuntivo" : "certeza: indicativo"}`; }
      case 'emotion': { const p = M.emoU(M.U(s, 'emotion')); return p.b > 0.5 ? `${M.EMOTION.one.words.join(' ')}
un solo sujeto: infinitivo` : `${M.EMOTION.two.words.join(' ')}
dos sujetos: que + subjuntivo`; }
      case 'future': return `futuro: ${M.FUT[0]} · condicional: ${M.COND[0]}
planes en la línea, una hipótesis encima`;
      case 'depuis': return "pendant: terminado · il y a: hace · depuis: aún en curso\nen años, ahora en 0";
      case 'register': { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return `${t.who}\n${t.form}`; }
      case 'fix': { const p = M.fixU(M.U(s, 'fix')); return p.repair > 0.5 && p.back < 0.5 ? `${M.FIX.words.join(' ')}\nrepaired` : "un desliz\noído y luego reparado"; }
      case 'cite': return `${M.CITES[M.citeU(M.U(s, 'cite')).k][0]}
nombra cada fuente al usarla`;
      case 'compare': return `${M.COMPARE.left} · ${M.COMPARE.right}
producto · práctica · perspectiva`;
      case 'qa': { const q = M.qaU(M.U(s, 'qa')); return `pregunta ${q.k + 1} de ${M.QA.qs.length} · ${Math.round(M.QA.seconds * q.sweep)} de ${M.QA.seconds} s
oída ${M.QA.plays} veces`; }
    }
    return '';
  },
});
