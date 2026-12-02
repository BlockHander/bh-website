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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `四大発明
${k < 0 ? "一つずつ光る" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "見方：便利さ" : p.b > 0.5 ? "慣習：スキャンして支払う" : "産物：QRコード"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `語：${M.ARTICLE.word + 1} 文目
手がかり：${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1} 文目`;
      case 'link': return `主張 ${M.LINK.claims.length}、行 ${M.LINK.rows.length}
成人 ${M.LINK.n} 人（架空）`;
      case 'report': return `バス ${M.TRIP.before} 時間・電車 ${M.TRIP.after} 時間
${M.TRIP.before - M.TRIP.after} 時間短縮`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `${M.TALK.length} 行中 ${k + 1} 行目
${M.TALK[k][0] === 'A' ? "クラスメート" : "Xiaomei"} が話す`; }
      case 'ad': return `読み手：${M.AD.buyer}
使い手：${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "校長先生へ：您、肩書き、此致 敬礼" : "友達へ：你、名前、祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "セクション I：4問、50%\n話す 35% · 書く 15%";
    }
    return '';
  },
});
