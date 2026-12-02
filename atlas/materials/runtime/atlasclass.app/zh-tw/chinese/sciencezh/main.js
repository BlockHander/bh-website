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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `四大發明
${k < 0 ? "一次點亮一個" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀念：方便" : p.b > 0.5 ? "習俗：掃碼付款" : "產品：二維碼"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `詞：第 ${M.ARTICLE.word + 1} 句
線索：第 ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1} 句`;
      case 'link': return `${M.LINK.claims.length} 項主張，${M.LINK.rows.length} 列
${M.LINK.n} 位成年人（假設資料）`;
      case 'report': return `搭公車 ${M.TRIP.before} 小時 · 搭火車 ${M.TRIP.after} 小時
省下 ${M.TRIP.before - M.TRIP.after} 小時`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `第 ${k + 1} 行，共 ${M.TALK.length} 行
${M.TALK[k][0] === 'A' ? "同學" : "小美"} 口說`; }
      case 'ad': return `讀者：${M.AD.buyer}
使用者：${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "對校長：您，頭銜，此致 敬礼" : "對朋友：你，名字，祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "第一部分：4 題，50%\n口說 35% · 寫作 15%";
    }
    return '';
  },
});
