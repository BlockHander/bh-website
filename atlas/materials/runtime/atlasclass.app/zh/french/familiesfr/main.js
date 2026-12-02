// Chapter 1: families and communities, on the shared book.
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
      case 'map': { const u = M.U(s, 'map'), k = M.regionNow(u); return `法语是 ${M.COUNTRIES} 个国家的官方语言
${M.wideU(u) > 0.5 ? "蓝色：广泛使用，非官方" : k < 0 ? "各个地区依次亮起" : `${M.REGIONS[k].name}: ${M.REGIONS[k].fr}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "观念：他们为什么这样做" : p.b > 0.5 ? "习俗：他们做什么" : "产品：他们做出什么"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `主旨：第 ${M.ARTICLE.main + 1} 句
${p.det > 0.5 && p.back < 0.5 ? `细节：第 ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1} 句` : "细节：由什么体现"}`; }
      case 'chart': return `${M.SURVEY.n}个家庭（假设）
${M.SURVEY.rows[M.CHART_KEY][0]}：${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
être：${M.ETRE[k]} · avoir：${M.AVOIR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `从 moi 出发：${t.fr}
${t.en}`; }
      case 'opinion': { const p = M.likeU(M.U(s, 'opinion')), g = M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
句子继续` : `没有“${M.GAP.missing}”这个词
描述它`; }
      case 'sound': { const w = M.SOUNDS[M.turn(s, 'sound', M.SOUNDS.length).k]; return `${w.word}: ${w.rule}\n${w.why}`; }
      case 'qa': return `第${M.qaU(M.U(s, 'qa')).k + 1}题，共${M.QA.qs.length}题
听${M.QA.plays}遍 · 回答${M.QA.seconds}秒`;
      case 'sets': return `${M.EXAM.sets}组 × ${M.EXAM.per}题
听力${M.EXAM.listening.n} · 阅读${M.EXAM.reading.n}`;
    }
    return '';
  },
});
