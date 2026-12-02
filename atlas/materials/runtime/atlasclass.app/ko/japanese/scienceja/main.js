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
      case 'map': return `도카이도 신칸센, ${M.OPENED} 개통
${M.KM} km · ${Math.round(M.KM * M.mapU(M.U(s, 'map')).grow)} km 그림`;
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: 왜 하는가" : p.b > 0.5 ? "관행: 무엇을 하는가" : "산물: 무엇을 만드는가"; }
      case 'count': { const n = M.countU(M.U(s, 'count')).n; return n ? `${n}: ${M.COUNTERS.map(c => c.reads[n - 1]).join(' · ')}` : 'counting…'; }
      case 'num': return M.numU(M.U(s, 'num')).split > 0.5 ? `일본어: ${M.jaNum(123456789)}
네 자리씩: 億, 万` : "영어: 123,456,789\n세 자리씩: million, thousand";
      case 'kanji': { const c = M.COMPOUNDS[M.turn(s, 'kanji', M.COMPOUNDS.length).k]; return `${c.w} (${c.read}): ${c.en}
電 + ${c.part} (${c.pen})`; }
      case 'chart': return `학생 ${M.SURVEY.n.toLocaleString('en-US')}명(가상)
2시간 이상: ${M.OVER2}% · 4시간 이상: ${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'steps': { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return k < 0 ? "5단계" : `${k + 1}단계: ${M.STEPS[k].ja}
${M.STEPS[k].en}`; }
      case 'pot': { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return `${v.v} → ${v.p}\n${v.en}`; }
      case 'advice': { const a = M.ADVICE[M.adviceU(M.U(s, 'advice')).k]; return `${a.words.join('')}\n${a.en}`; }
      case 'connect': { const u = M.connectU(M.U(s, 'connect')), k = u.filter(v => v > 0.5).length; return k ? `${M.CONNECT.slice(0, k).map(c => c.c).join(' · ')}\n${M.CONNECT[k - 1].does}` : "연결어 없는 문장 5개"; }
      case 'loan': { const p = M.loanU(M.U(s, 'loan')), l = M.LOAN[p.k]; return `${l.parts.join('')} → ${l.to}\n${l.from}`; }
      case 'mail': return `${M.MAIL.word}: ${M.MAIL.en}\n${M.MAIL.word2}: ${M.MAIL.en2}`;
      case 'pres': { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return k < 0 ? `${M.PRES.parts.length}부분 · ${M.PRES.points}점` : `${M.PRES.parts[k].ja}\n${M.PRES.parts[k].en}`; }
      case 'clock': { const m = M.clockU(M.U(s, 'clock')); return `${m < M.PRES.prep ? 'preparing' : 'presenting'}: ${m.toFixed(1)}분
${M.PRES.prep} + ${M.PRES.talk}분`; }
    }
    return '';
  },
});
