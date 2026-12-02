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
      case 'map': { const k = M.areaNow(M.U(s, 'map')); return `義大利語是 ${M.OFFICIAL.length} 個國家的官方語言
${k < 0 ? "各區域依序亮起" : `${M.AREAS[k].name}: ${M.AREAS[k].it}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀念：他們為什麼這樣做" : p.b > 0.5 ? "習俗：他們做什麼" : "產品：他們製作什麼"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `主旨：第 ${M.ARTICLE.main + 1} 句
${p.det > 0.5 && p.back < 0.5 ? `細節：第 ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1} 句` : "細節：由什麼展現出來"}`; }
      case 'chart': return `${M.SURVEY.n} 個家庭（假設的）
${M.SURVEY.rows[M.CHART_KEY][0]}：${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
essere：${M.ESSERE[k]} · avere：${M.AVERE[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `從 io 開始：${t.mine}
${t.en}`; }
      case 'piacere': { const p = M.piacereU(M.U(s, 'piacere')), g = M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
句子繼續` : `沒有「${M.GAP.missing}」這個詞
描述它`; }
      case 'stress': { const w = M.STRESS[M.turn(s, 'stress', M.STRESS.length).k]; return `${w.syl.join('-')}：重音在 ${w.syl[w.at]}
${w.why}`; }
      case 'qa': return `第 ${M.qaU(M.U(s, 'qa')).k + 1} 題，共 ${M.QA.qs.length} 題
聽 ${M.QA.plays} 次 · ${M.QA.seconds} 秒作答`;
      case 'sets': return `${M.EXAM.sets} 組 × ${M.EXAM.per} 題
聽力 ${M.EXAM.listening.n} · 閱讀 ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
