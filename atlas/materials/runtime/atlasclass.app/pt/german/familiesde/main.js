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
      case 'map': { const k = M.stepNow(M.U(s, 'map')); return `O alemão é oficial em ${M.COUNTRIES} países e no Tirol do Sul
${k < 0 ? "os lugares se iluminam em sequência" : `${M.placeOf(k).name}: ${M.placeOf(k).de}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produto · prática · perspectiva" : p.c > 0.5 ? "perspectiva: por que fazem" : p.b > 0.5 ? "prática: o que fazem" : "produto: o que fabricam"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `ideia principal: frase ${M.ARTICLE.main + 1}
${p.det > 0.5 && p.back < 0.5 ? `detalhes: frases ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}` : "detalhes: o que a mostra"}`; }
      case 'chart': return `${M.SURVEY.n} famílias (hipotético)
${M.SURVEY.rows[M.CHART_KEY][0]}: ${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${M.GENDER[f.g]}`; }
      case 'cases': { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}: ${M.CASE_EN[r.c]}\n${r.role}`; }
      case 'v2': { const k = M.turn(s, 'v2', M.V2.orders.length).k; return `${M.V2.orders[k].map(i => M.V2.words[i]).join(' ')}
primeiro: ${M.V2.first[k]} · verbo na posição 2`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `a partir de ich: ${t.de}
${t.en}`; }
      case 'gefallen': { const p = M.gefallenU(M.U(s, 'gefallen')), g = M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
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
