// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.mapU(M.U(s, 'map')); let k = -1; p.forEach((v, i) => { if (v > 0.5) k = i; }); return k < 0 ? "5 处世界遗产\n依次标出" : `${M.SITES[k].name}\ninscribed ${M.SITES[k].year}`; }
      case 'tea': { const p = M.teaU(M.U(s, 'tea')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "观念:一期一会" : p.b > 0.5 ? "实践:茶道" : "产品:茶碗"; }
      case 'survey': return `${M.SURVEY.n}名学生（假设）
${M.SURVEY.rows[M.SURVEY_KEY][1]}：${M.SURVEY.rows[M.SURVEY_KEY][2]}%`;
      case 'museum': return `峰值:${M.MUSEUM.en_m[M.PEAK]},${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}
最低点:${M.MUSEUM.en_m[M.LOW]},${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}`;
      case 'article': { const k = M.articleU(M.U(s, 'article')).k; return `${M.ARTICLE.parts[k][0]}\nsentence ${M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')}`; }
      case 'haiku': return `${M.HAIKU.kana.map(r => r.length).join(' · ')} 个音拍
${M.HAIKU.poet},${M.HAIKU.year}`;
      case 'kanji': return `${M.KANJI.map(k => k.k).join(' ')}
2 个部件,1 个字`;
      case 'adj': { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return `${a.a} (${a.kind}): ${a.en}\n${a.forms.join(' · ')}`; }
      case 'clause': { const c = M.CLAUSES[M.clauseU(M.U(s, 'clause')).k]; return `${c.clause.join('')}${c.noun}\n${c.en}`; }
      case 'conn': { const v = M.connU(M.U(s, 'conn')); const k = v.filter(x => x > 0.5).length; return `${k} / ${M.CONN.length} 句
${M.CONN.filter(c => c.c).map(c => c.c).join(' · ')}`; }
      case 'research': { const n = M.researchU(M.U(s, 'research')).ties.filter(u => u > 0.99).length; return `${n} / ${M.RESEARCH.length} 个因素
已连到材料`; }
      case 'pres': { const k = M.presU(M.U(s, 'pres')).k; return `${M.PRES.parts[k].ja}:${M.PRES.parts[k].name}
${M.PRES.talk} 分钟 · ${M.PRES.points} 分`; }
      case 'clock': { const t = M.clockU(M.U(s, 'clock')).t, c = M.CLOCK.find(x => t >= x.from && t < x.to) ?? M.CLOCK.at(-1); return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')} / 3:00
${c.name}`; }
      case 'tone': return M.toneU(M.U(s, 'tone')).k ? "そうですか ↗ 是吗?" : "そうですか ↘ 原来如此";
    }
    return '';
  },
});
