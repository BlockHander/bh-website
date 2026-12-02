// Chapter 1: families and communities (AP Italian), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.areaNow(M.U(s, 'map')); return `意大利语在 ${M.OFFICIAL.length} 个国家是官方语言
${k < 0 ? "各区域依次亮起" : `${M.AREAS[k].name}: ${M.AREAS[k].it}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "观念：他们为什么这样做" : p.b > 0.5 ? "习俗：他们做什么" : "产品：他们做出什么"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `主旨：第 ${M.ARTICLE.main + 1} 句
${p.det > 0.5 && p.back < 0.5 ? `细节：第 ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1} 句` : "细节：由什么体现"}`; }
      case 'chart': return `${M.SURVEY.n}个家庭（假设）
${M.SURVEY.rows[M.CHART_KEY][0]}：${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
essere:${M.ESSERE[k]} · avere:${M.AVERE[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `从 io:${t.mine}
${t.en}`; }
      case 'piacere': { const p = M.piacereU(M.U(s, 'piacere')), g = M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
句子继续` : `没有“${M.GAP.missing}”这个词
描述它`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}:重音在${w.syl[w.at]}
${w.why}`; }
      case 'qa': return `第${M.qaU(M.U(s, 'qa')).k + 1}题，共${M.QA.qs.length}题
听${M.QA.plays}遍 · 回答${M.QA.seconds}秒`;
      case 'sets': return `${M.EXAM.sets}组 × ${M.EXAM.per}题
听力${M.EXAM.listening.n} · 阅读${M.EXAM.reading.n}`;
    }
    return '';
  },
});
