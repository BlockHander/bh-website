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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `Mandarín: oficial en ${M.PLACES.filter(p => p.official).length} lugares
${k < 0 ? "los lugares se iluminan por turnos" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "producto · práctica · perspectiva" : p.c > 0.5 ? "perspectiva: por qué lo hacen" : p.b > 0.5 ? "práctica: qué hacen" : "producto: qué crean"; }
      case 'read': return `propósito: oración ${M.LETTER.main + 1}
detalles: oraciones ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "el propósito primero" : `paso ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} familias (hipotético)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `tono ${m.tone}, altura ${m.chao}` : "tono neutro"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `escrito ${pinyin(e.py.join(' '))}
dicho ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "sujeto · tiempo · lugar · con quién · verbo";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
la oración continúa` : "no hay palabra para eso\ndescríbela"; }
      case 'qa': return `pregunta ${M.qaU(M.U(s, 'qa')).k + 1} de ${M.QA.qs.length}
oída ${M.QA.plays} veces · ${M.QA.seconds} s para responder`;
      case 'sets': return `${M.EXAM.sets} series × ${M.EXAM.per} preguntas
comprensión auditiva ${M.EXAM.listening.n} · lectura ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
