// Chapter 6: global contexts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `자연 세계유산 ${M.SITES.length}곳
${k < 0 ? "등재된 순서대로 꽂힘" : `${M.SITES[k].year}: ${M.SITES[k].name}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "산물 · 실천 · 관점" : p.c > 0.5 ? "관점: もったいない" : p.b > 0.5 ? "실천: 다시 쓰기" : "산물: 風呂敷"; }
      case 'chart': return `성인 ${M.SURVEY.n.toLocaleString('en-US')}명(가상)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}% · ${M.BAG}부터 봉투 유료`;
      case 'talk': { const k = M.turn(s, 'talk', M.TALK.length).k, t = M.TALK[k]; return `${k + 1}번째 줄: ${M.SPEAKERS[t.who].en}
${M.SPEAKERS[t.who].view}`; }
      case 'article': { const u = M.articleU(M.U(s, 'article')), p = M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).at(-1); return p ? `${p.name}\nsentence ${p.lines.map(l => l + 1).join(', ')}` : "문제 · 원인 · 노력 · 견해"; }
      case 'cite': { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return `${c.src}によると、${c.claim.join('')}そうです。
${c.en}에 따르면`; }
      case 'reg': { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return `${l.name}: ${l.ja}
${l.to}까지`; }
      case 'keigo': { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return `${k.v}(${k.en})
존경어 ${k.son} · 겸양어 ${k.ken}`; }
      case 'updown': { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return `${d.en}\n${d.form}`; }
      case 'compare': return `${M.PEAKS.map(p => `${p.ja} ${p.m}`).join(' · ')} m\n${M.lit(M.U(s, 'compare')) ? '富士山が一番高い' : "より · のほうが · 一番"}`;
      case 'columns': { const u = M.columnsU(M.U(s, 'columns')), k = u.filter(v => v > 0.9).length; return k ? `${M.COMPARE[k - 1].topic}
일본: ${M.COMPARE[k - 1].jp} · 미국: ${M.COMPARE[k - 1].us}` : "일본과 미국, 네 가지 비교"; }
      case 'opinion': { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return `${o.key}\n${o.en}`; }
      case 'history': { const u = M.historyU(M.U(s, 'history')), k = u.filter(v => v > 0.5).length; return k ? `${M.EVENTS[k - 1].year}: ${M.EVENTS[k - 1].ja}\n${M.EVENTS[k - 1].en}` : "일본과 세계"; }
      case 'qa': return `${M.QA.qs.length}문제 중 ${M.qaU(M.U(s, 'qa')).k + 1}번
${M.QA.plays}번 듣고 · 답하는 시간 ${M.QA.seconds}초`;
    }
    return '';
  },
});
