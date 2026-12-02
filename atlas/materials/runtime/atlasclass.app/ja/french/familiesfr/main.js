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
      case 'map': { const u = M.U(s, 'map'), k = M.regionNow(u); return `フランス語は${M.COUNTRIES}か国で公用語
${M.wideU(u) > 0.5 ? "青: 広く話されているが、公用語ではない" : k < 0 ? "地域が順に光る" : `${M.REGIONS[k].name}: ${M.REGIONS[k].fr}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "視点：なぜそうするのか" : p.b > 0.5 ? "実践：何をするのか" : "産物：何を作るのか"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `主旨: ${M.ARTICLE.main + 1}文目
${p.det > 0.5 && p.back < 0.5 ? `細部: ${M.ARTICLE.details[0] + 1}〜${M.ARTICLE.details.at(-1) + 1}文目` : "細部: それを示すもの"}`; }
      case 'chart': return `${M.SURVEY.n}家族（架空）
${M.SURVEY.rows[M.CHART_KEY][0]}：${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
être: ${M.ETRE[k]} · avoir: ${M.AVOIR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `moi から: ${t.fr}
${t.en}`; }
      case 'opinion': { const p = M.likeU(M.U(s, 'opinion')), g = M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
文は続く` : `「${M.GAP.missing}」を表す言葉がない
説明する`; }
      case 'sound': { const w = M.SOUNDS[M.turn(s, 'sound', M.SOUNDS.length).k]; return `${w.word}: ${w.rule}\n${w.why}`; }
      case 'qa': return `${M.QA.qs.length}問中${M.qaU(M.U(s, 'qa')).k + 1}問目
${M.QA.plays}回聞く · 答えるのに${M.QA.seconds}秒`;
      case 'sets': return `${M.EXAM.sets}組 × ${M.EXAM.per}問
聞き取り${M.EXAM.listening.n} · 読解${M.EXAM.reading.n}`;
    }
    return '';
  },
});
