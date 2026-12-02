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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.SITES.length} tapak Warisan Dunia semula jadi
${k < 0 ? "dipin mengikut susunan penyenaraian" : `${M.SITES[k].year}: ${M.SITES[k].name}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "produk · amalan · perspektif" : p.c > 0.5 ? "perspektif: もったいない" : p.b > 0.5 ? "amalan: guna semula" : "hasil: 風呂敷"; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} orang dewasa (hipotetikal)
${M.SURVEY.rows[M.CHART_KEY][1]}: ${M.SURVEY.rows[M.CHART_KEY][2]}% · beg dikenakan bayaran dari ${M.BAG}`;
      case 'talk': { const k = M.turn(s, 'talk', M.TALK.length).k, t = M.TALK[k]; return `baris ${k + 1}: ${M.SPEAKERS[t.who].en}
${M.SPEAKERS[t.who].view}`; }
      case 'article': { const u = M.articleU(M.U(s, 'article')), p = M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).at(-1); return p ? `${p.name}\nsentence ${p.lines.map(l => l + 1).join(', ')}` : "masalah · punca · usaha · pandangan"; }
      case 'cite': { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return `${c.src}によると、${c.claim.join('')}そうです。
menurut ${c.en}`; }
      case 'reg': { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return `${l.name}: ${l.ja}
ke ${l.to}`; }
      case 'keigo': { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return `${k.v} (${k.en})
hormat ${k.son} · merendah diri ${k.ken}`; }
      case 'updown': { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return `${d.en}\n${d.form}`; }
      case 'compare': return `${M.PEAKS.map(p => `${p.ja} ${p.m}`).join(' · ')} m\n${M.lit(M.U(s, 'compare')) ? '富士山が一番高い' : "より · のほうが · 一番"}`;
      case 'columns': { const u = M.columnsU(M.U(s, 'columns')), k = u.filter(v => v > 0.9).length; return k ? `${M.COMPARE[k - 1].topic}
Jepun: ${M.COMPARE[k - 1].jp} · AS: ${M.COMPARE[k - 1].us}` : "Jepun dan AS, empat perkara"; }
      case 'opinion': { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return `${o.key}\n${o.en}`; }
      case 'history': { const u = M.historyU(M.U(s, 'history')), k = u.filter(v => v > 0.5).length; return k ? `${M.EVENTS[k - 1].year}: ${M.EVENTS[k - 1].ja}\n${M.EVENTS[k - 1].en}` : "Jepun dan dunia"; }
      case 'qa': return `soalan ${M.qaU(M.U(s, 'qa')).k + 1} daripada ${M.QA.qs.length}
didengar ${M.QA.plays} kali · ${M.QA.seconds} s untuk menjawab`;
    }
    return '';
  },
});
