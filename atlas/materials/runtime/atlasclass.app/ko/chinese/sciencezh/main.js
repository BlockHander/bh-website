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
      case 'four': { const k = M.fourNow(M.U(s, 'four')); return `4대 발명
${k < 0 ? "하나씩 차례로 켜짐" : `${pinyin(M.FOUR[k].py)}: ${M.FOUR[k].en}`}`; }
      case 'qr': { const p = M.qrU(M.U(s, 'qr')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 편리함" : p.b > 0.5 ? "관행: 스캔으로 결제하기" : "산물: QR 코드"; }
      case 'words': { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return `${w.parts.map(p => p[1]).join(' + ')}\n= ${pinyin(w.py)}, ${w.en}`; }
      case 'context': return `단어: ${M.ARTICLE.word + 1}번째 문장
단서: ${M.ARTICLE.clue[0] + 1}–${M.ARTICLE.clue.at(-1) + 1}번째 문장`;
      case 'link': return `주장 ${M.LINK.claims.length}개, 행 ${M.LINK.rows.length}개
성인 ${M.LINK.n}명(가상)`;
      case 'report': return `버스 ${M.TRIP.before}시간 · 열차 ${M.TRIP.after}시간
${M.TRIP.before - M.TRIP.after}시간 절약`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `${M.TALK.length}줄 중 ${k + 1}번째
${M.TALK[k][0] === 'A' ? "반 친구" : "Xiaomei"} 말하기`; }
      case 'ad': return `독자: ${M.AD.buyer}
사용자: ${M.AD.user}`;
      case 'glue': { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'advice': { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return `${pinyin(i.py)}\n${i.en}`; }
      case 'reg': return M.regU(M.U(s, 'reg')).gap > 0.5 ? "교장 선생님께: 您, 호칭, 此致 敬礼" : "친구에게: 你, 이름, 祝好";
      case 'email': return `${M.EMAIL.points} points\n${M.EMAIL.rows.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ')}`;
      case 'exam': return "1영역: 문항 4개, 50%\n말하기 35% · 쓰기 15%";
    }
    return '';
  },
});
