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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `四大发明
${k < 0 ? "一次点亮一个" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "文化观念：方便" : p.b > 0.5 ? "文化实践：扫码付款" : "文化产品：二维码"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `词：第 ${M.ARTICLE.word + 1} 句
线索：第 ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1} 句`;
      case 'link': return `${M.LINK.claims.length} 个论点，${M.LINK.rows.length} 行
${M.LINK.n} 名成年人（假设数据）`;
      case 'report': return `坐大巴 ${M.TRIP.before} 小时 · 坐火车 ${M.TRIP.after} 小时
节省 ${M.TRIP.before - M.TRIP.after} 小时`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `第 ${k + 1} 行，共 ${M.TALK.length} 行
${M.TALK[k][0] === 'A' ? "同学" : "小美"} 在说话`; }
      case 'ad': return `读者：${M.AD.buyer}
使用者：${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "对校长：您，头衔，此致 敬礼" : "对朋友：你，名字，祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "第一部分：4 道题，50%\n口语 35% · 写作 15%";
    }
    return '';
  },
});
