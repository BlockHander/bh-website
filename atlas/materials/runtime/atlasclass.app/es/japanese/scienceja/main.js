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
      case 'map': return `Shinkansen Tokaido, inaugurado ${M.OPENED}
${M.KM} km · ${Math.round(M.KM * M.mapU(M.U(s, 'map')).grow)} km dibujados`;
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "producto · práctica · perspectiva" : p.c > 0.5 ? "perspectiva: por qué lo hacen" : p.b > 0.5 ? "práctica: qué hacen" : "producto: qué crean"; }
      case 'count': { const n = M.countU(M.U(s, 'count')).n; return n ? `${n}: ${M.COUNTERS.map(c => c.reads[n - 1]).join(' · ')}` : 'counting…'; }
      case 'num': return M.numU(M.U(s, 'num')).split > 0.5 ? `Japonés: ${M.jaNum(123456789)}
de cuatro en cuatro: 億, 万` : "Inglés: 123,456,789\nde tres en tres: million, thousand";
      case 'kanji': { const c = M.COMPOUNDS[M.turn(s, 'kanji', M.COMPOUNDS.length).k]; return `${c.w} (${c.read}): ${c.en}
電 + ${c.part} (${c.pen})`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} estudiantes (hipotético)
2 horas o más: ${M.OVER2}% · 4 o más: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'steps': { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return k < 0 ? "cinco pasos" : `paso ${k + 1}: ${M.STEPS[k].ja}
${M.STEPS[k].en}`; }
      case 'pot': { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return `${v.v} → ${v.p}\n${v.en}`; }
      case 'advice': { const a = M.ADVICE[M.adviceU(M.U(s, 'advice')).k]; return `${a.words.join('')}\n${a.en}`; }
      case 'connect': { const u = M.connectU(M.U(s, 'connect')), k = u.filter(v => v > 0.5).length; return k ? `${M.CONNECT.slice(0, k).map(c => c.c).join(' · ')}\n${M.CONNECT[k - 1].does}` : "cinco oraciones, sin conectores"; }
      case 'loan': { const p = M.loanU(M.U(s, 'loan')), l = M.LOAN[p.k]; return `${l.parts.join('')} → ${l.to}\n${l.from}`; }
      case 'mail': return `${M.MAIL.word}: ${M.MAIL.en}\n${M.MAIL.word2}: ${M.MAIL.en2}`;
      case 'pres': { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return k < 0 ? `${M.PRES.parts.length} partes · ${M.PRES.points} puntos` : `${M.PRES.parts[k].ja}\n${M.PRES.parts[k].en}`; }
      case 'clock': { const m = M.clockU(M.U(s, 'clock')); return `${m < M.PRES.prep ? 'preparing' : 'presenting'}: minuto ${m.toFixed(1)}
${M.PRES.prep} + ${M.PRES.talk} minutos`; }
    }
    return '';
  },
});
