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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.SITES.length} natural World Heritage sites\n${k < 0 ? 'pinned in order of inscription' : `${M.SITES[k].year}: ${M.SITES[k].name}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? 'product · practice · perspective' : p.c > 0.5 ? 'perspective: もったいない' : p.b > 0.5 ? 'practice: reuse' : 'product: 風呂敷'; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} adults (hypothetical)\n${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}% · bags charged from ${M.BAG}`;
      case 'talk': { const k = M.turn(s, 'talk', M.TALK.length).k, t = M.TALK[k]; return `line ${k + 1}: ${M.SPEAKERS[t.who].en}\n${M.SPEAKERS[t.who].view}`; }
      case 'article': { const u = M.articleU(M.U(s, 'article')), p = M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).at(-1); return p ? `${p.name}\nsentence ${p.lines.map(l => l + 1).join(', ')}` : 'problem · cause · efforts · view'; }
      case 'cite': { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return `${c.src}によると、${c.claim.join('')}そうです。\naccording to ${c.en}`; }
      case 'reg': { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return `${l.name}: ${l.ja}\nto ${l.to}`; }
      case 'keigo': { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return `${k.v} (${k.en})\nhonorific ${k.son} · humble ${k.ken}`; }
      case 'updown': { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return `${d.en}\n${d.form}`; }
      case 'compare': return `${M.PEAKS.map(p => `${p.ja} ${p.m}`).join(' · ')} m\n${M.lit(M.U(s, 'compare')) ? '富士山が一番高い' : 'より · のほうが · 一番'}`;
      case 'columns': { const u = M.columnsU(M.U(s, 'columns')), k = u.filter(v => v > 0.9).length; return k ? `${M.COMPARE[k - 1].topic}\nJapan: ${M.COMPARE[k - 1].jp} · US: ${M.COMPARE[k - 1].us}` : 'Japan and the US, four points'; }
      case 'opinion': { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return `${o.key}\n${o.en}`; }
      case 'history': { const u = M.historyU(M.U(s, 'history')), k = u.filter(v => v > 0.5).length; return k ? `${M.EVENTS[k - 1].year}: ${M.EVENTS[k - 1].ja}\n${M.EVENTS[k - 1].en}` : 'Japan and the world'; }
      case 'qa': return `question ${M.qaU(M.U(s, 'qa')).k + 1} of ${M.QA.qs.length}\nheard ${M.QA.plays} times · ${M.QA.seconds} s to answer`;
    }
    return '';
  },
});
