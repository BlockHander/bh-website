// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `Mandarim: oficial em ${M.PLACES.filter(p => p.official).length} lugares
${k < 0 ? "os lugares se iluminam em sequência" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produto · prática · perspectiva" : p.c > 0.5 ? "perspectiva: por que fazem" : p.b > 0.5 ? "prática: o que fazem" : "produto: o que fabricam"; }
      case 'read': return `propósito: frase ${M.LETTER.main + 1}
detalhes: frases ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "o propósito primeiro" : `etapa ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} famílias (hipotético)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `tom ${m.tone}, altura ${m.chao}` : "tom neutro"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `escrito ${pinyin(e.py.join(' '))}
dito ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "sujeito · tempo · lugar · com quem · verbo";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
a frase continua` : "sem palavra para isso\ndescreva"; }
      case 'qa': return `pergunta ${M.qaU(M.U(s, 'qa')).k + 1} de ${M.QA.qs.length}
ouvida ${M.QA.plays} vezes · ${M.QA.seconds} s para responder`;
      case 'sets': return `${M.EXAM.sets} conjuntos × ${M.EXAM.per} perguntas
compreensão oral ${M.EXAM.listening.n} · leitura ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
