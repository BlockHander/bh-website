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
      case 'map': return `東海道新幹線、${M.OPENED}開業
${M.KM} km · 描かれているのは${Math.round(M.KM * M.mapU(M.U(s, 'map')).grow)} km`;
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "視点：なぜそうするのか" : p.b > 0.5 ? "実践：何をするのか" : "産物：何を作るのか"; }
      case 'count': { const n = M.countU(M.U(s, 'count')).n; return n ? `${n}: ${M.COUNTERS.map(c => c.reads[n - 1]).join(' · ')}` : 'counting…'; }
      case 'num': return M.numU(M.U(s, 'num')).split > 0.5 ? `日本語:${M.jaNum(123456789)}
4桁ずつ:億、万` : "英語:123,456,789\n3桁ずつ:million、thousand";
      case 'kanji': { const c = M.COMPOUNDS[M.turn(s, 'kanji', M.COMPOUNDS.length).k]; return `${c.w}(${c.read}):${c.en}
電 + ${c.part}(${c.pen})`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')}人の生徒(架空)
2時間以上:${M.OVER2}% · 4時間以上:${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'steps': { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return k < 0 ? "5つの手順" : `手順${k + 1}：${M.STEPS[k].ja}
${M.STEPS[k].en}`; }
      case 'pot': { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return `${v.v} → ${v.p}\n${v.en}`; }
      case 'advice': { const a = M.ADVICE[M.adviceU(M.U(s, 'advice')).k]; return `${a.words.join('')}\n${a.en}`; }
      case 'connect': { const u = M.connectU(M.U(s, 'connect')), k = u.filter(v => v > 0.5).length; return k ? `${M.CONNECT.slice(0, k).map(c => c.c).join(' · ')}\n${M.CONNECT[k - 1].does}` : "5つの文、接続表現なし"; }
      case 'loan': { const p = M.loanU(M.U(s, 'loan')), l = M.LOAN[p.k]; return `${l.parts.join('')} → ${l.to}\n${l.from}`; }
      case 'mail': return `${M.MAIL.word}: ${M.MAIL.en}\n${M.MAIL.word2}: ${M.MAIL.en2}`;
      case 'pres': { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return k < 0 ? `${M.PRES.parts.length}つの部分 · ${M.PRES.points}点` : `${M.PRES.parts[k].ja}\n${M.PRES.parts[k].en}`; }
      case 'clock': { const m = M.clockU(M.U(s, 'clock')); return `${m < M.PRES.prep ? 'preparing' : 'presenting'}:${m.toFixed(1)}分目
${M.PRES.prep} + ${M.PRES.talk}分`; }
    }
    return '';
  },
});
