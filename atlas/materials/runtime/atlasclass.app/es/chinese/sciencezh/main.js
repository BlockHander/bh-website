// Chapter 4: science and technology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `los cuatro grandes inventos
${k < 0 ? "iluminados uno a uno" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "producto · práctica · perspectiva" : p.c > 0.5 ? "perspectiva: la comodidad" : p.b > 0.5 ? "práctica: pagar con un escaneo" : "producto: el código QR"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `la palabra: oración ${M.ARTICLE.word + 1}
la pista: oraciones ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} afirmaciones, ${M.LINK.rows.length} filas
${M.LINK.n} adultos (hipotético)`;
      case 'report': return `en autobús ${M.TRIP.before} h · en tren ${M.TRIP.after} h
${M.TRIP.before - M.TRIP.after} horas ahorradas`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `línea ${k + 1} de ${M.TALK.length}
${M.TALK[k][0] === 'A' ? "la compañera" : "Xiaomei"} hablando`; }
      case 'ad': return `lector: ${M.AD.buyer}
usuario: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "a un director: 您, un título, 此致 敬礼" : "a un amigo: 你, un nombre, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "Sección I: 4 preguntas, 50%\nexpresión oral 35% · escritura 15%";
    }
    return '';
  },
});
