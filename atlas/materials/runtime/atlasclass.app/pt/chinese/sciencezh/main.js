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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `as quatro grandes invenções
${k < 0 ? "acesas uma de cada vez" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "produto · prática · perspectiva" : p.c > 0.5 ? "perspectiva: conveniência" : p.b > 0.5 ? "prática: pagar com escaneamento" : "produto: o código QR"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `a palavra: frase ${M.ARTICLE.word + 1}
a pista: frases ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}`;
      case 'link': return `${M.LINK.claims.length} afirmações, ${M.LINK.rows.length} linhas
${M.LINK.n} adultos (hipotético)`;
      case 'report': return `de ônibus ${M.TRIP.before} h · de trem ${M.TRIP.after} h
${M.TRIP.before - M.TRIP.after} horas economizadas`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `linha ${k + 1} de ${M.TALK.length}
${M.TALK[k][0] === 'A' ? "a colega" : "Xiaomei"} fala`; }
      case 'ad': return `leitor: ${M.AD.buyer}
usuário: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "a um diretor: 您, um título, 此致 敬礼" : "a um amigo: 你, um nome, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "Seção I: 4 questões, 50%\nfala 35% · escrita 15%";
    }
    return '';
  },
});
