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
      case 'map': { const r = M.mapU(M.U(s, 'map')); let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.SITES.length} 处自然世界遗产
${k < 0 ? "按列入顺序标出" : `${M.SITES[k].year}: ${M.SITES[k].name}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "perspective: もったいない" : p.b > 0.5 ? "实践:重复使用" : "product: 風呂敷"; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} 名成年人(假设)
${M.SURVEY.rows[M.CHART_KEY][1]}:${M.SURVEY.rows[M.CHART_KEY][2]}% · 自 ${M.BAG} 起购物袋收费`;
      case 'talk': { const k = M.turn(s, 'talk', M.TALK.length).k, t = M.TALK[k]; return `第 ${k + 1} 行:${M.SPEAKERS[t.who].en}
${M.SPEAKERS[t.who].view}`; }
      case 'article': { const u = M.articleU(M.U(s, 'article')), p = M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).at(-1); return p ? `${p.name}\nsentence ${p.lines.map(l => l + 1).join(', ')}` : "问题 · 原因 · 努力 · 看法"; }
      case 'cite': { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return `${c.src}によると、${c.claim.join('')}そうです。
根据 ${c.en}`; }
      case 'reg': { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return `${l.name}:${l.ja}
到 ${l.to}`; }
      case 'keigo': { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return `${k.v}(${k.en})
尊敬语 ${k.son} · 谦让语 ${k.ken}`; }
      case 'updown': { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return `${d.en}\n${d.form}`; }
      case 'compare': return `${M.PEAKS.map(p => `${p.ja} ${p.m}`).join(' · ')} m\n${M.lit(M.U(s, 'compare')) ? '富士山が一番高い' : "より · のほうが · 一番"}`;
      case 'columns': { const u = M.columnsU(M.U(s, 'columns')), k = u.filter(v => v > 0.9).length; return k ? `${M.COMPARE[k - 1].topic} 日本:${M.COMPARE[k - 1].jp} · 美国:${M.COMPARE[k - 1].us}` : "日本和美国,4 个方面"; }
      case 'opinion': { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return `${o.key}\n${o.en}`; }
      case 'history': { const u = M.historyU(M.U(s, 'history')), k = u.filter(v => v > 0.5).length; return k ? `${M.EVENTS[k - 1].year}: ${M.EVENTS[k - 1].ja}\n${M.EVENTS[k - 1].en}` : "日本与世界"; }
      case 'qa': return `第${M.qaU(M.U(s, 'qa')).k + 1}题，共${M.QA.qs.length}题
听${M.QA.plays}遍 · 回答${M.QA.seconds}秒`;
    }
    return '';
  },
});
