// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `O espanhol é oficial em ${M.COUNTRIES} países e em Porto Rico
${k < 0 ? "as regiões se acendem uma a uma" : `${M.REGIONS[k].name}: ${M.REGIONS[k].es}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produto · prática · perspectiva" : p.c > 0.5 ? "perspectiva: por que fazem" : p.b > 0.5 ? "prática: o que fazem" : "produto: o que fabricam"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `ideia principal: frase ${M.ARTICLE.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `detalhes: frases ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : "detalhes: o que a mostra"}`; }
      case 'chart': return `${M.SURVEY.n} famílias (hipotético)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
ser: ${M.SER[k]} · estar: ${M.ESTAR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `a partir de yo: ${t.es}
${t.en}`; }
      case 'gustar': { const p = M.gustarU(M.U(s, 'gustar')), g = M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
a frase continua` : `sem palavra para “${M.GAP.missing}”
descreva`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}: acento em ${w.syl[w.at]}
${w.why}`; }
      case 'qa': return `pergunta ${M.qaU(M.U(s, 'qa')).k + 1} de ${M.QA.qs.length}
ouvida ${M.QA.plays} vezes · ${M.QA.seconds} s para responder`;
      case 'sets': return `${M.EXAM.sets} conjuntos × ${M.EXAM.per} perguntas
compreensão oral ${M.EXAM.listening.n} · leitura ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
