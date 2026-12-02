// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const lit = r => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'years': { const k = lit(M.yearsU(M.U(s, 'years'))); return `${M.YEARS.from}–${M.YEARS.to}\n${k < 0 ? "los marcadores se alzan por turno" : M.EVENTS[k].en}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "producto · práctica · perspectiva" : p.c > 0.5 ? "perspectiva: por qué lo hacen" : p.b > 0.5 ? "práctica: qué hacen" : "producto: qué crean"; }
      case 'story': return `pistas: oraciones ${M.STORY.clue.map(i => i + 1).join(', ')}
implícito: oración ${M.STORY.infer + 1}`;
      case 'mail': return `la respuesta: oración ${M.MAIL.turn + 1}
suavizada por ${M.MAIL.soft.map(i => i + 1).join(' and ')}`;
      case 'chart': return `${M.SURVEY.n} estudiantes (hipotético)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'guide': { const k = lit(M.guideU(M.U(s, 'guide'))); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "primero el platillo" : `paso ${k + 1}: ${M.GUIDE.steps[k][1]}`}`; }
      case 'dance': return "baile en plazas\nsalud y compañía · ruido";
      case 'aspect': { const a = M.ASPECT.find(x => x.key === page.lit) ?? M.ASPECT[0]; return `${a.p} ${pinyin(a.py)}\n${a.name}`; }
      case 'compare': { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return `${c.form}\n${c.en}`; }
      case 'de': { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return `${pinyin(d.py)}\n${d.en}`; }
      case 'qa': return `pregunta ${M.qaU(M.U(s, 'qa')).k + 1} de ${M.QA.qs.length}
oída ${M.QA.plays} veces · ${M.QA.seconds} s para responder`;
      case 'speak': return `preparar ${M.SPEAK.prep} min · presentar ${M.SPEAK.talk} min
luego 4 respuestas × ${M.SPEAK.answer * 60} s`;
    }
    return '';
  },
});
