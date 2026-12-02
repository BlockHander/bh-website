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
      case 'map': { const u = M.U(s, 'map'), k = M.regionNow(u); return `法語在 ${M.COUNTRIES} 個國家是官方語言
${M.wideU(u) > 0.5 ? "藍色：廣泛使用，但非官方" : k < 0 ? "各地區依序亮起" : `${M.REGIONS[k].name}: ${M.REGIONS[k].fr}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀念：他們為什麼這樣做" : p.b > 0.5 ? "習俗：他們做什麼" : "產品：他們製作什麼"; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `主旨：第 ${M.ARTICLE.main + 1} 句
${p.det > 0.5 && p.back < 0.5 ? `細節：第 ${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1} 句` : "細節：由什麼展現出來"}`; }
      case 'chart': return `${M.SURVEY.n} 個家庭（假設的）
${M.SURVEY.rows[M.CHART_KEY][0]}：${M.SURVEY.rows[M.CHART_KEY][1]}%`;
      case 'agree': { const f = M.FORMS[M.turn(s, 'agree', M.FORMS.length).k]; return `${f.words.join(' ')}\n${f.g === 'f' ? 'feminine' : 'masculine'} · ${f.n === 'p' ? 'plural' : 'singular'}`; }
      case 'board': { const k = M.turn(s, 'board', 6).k; return `${M.PERSONS[k]}
être: ${M.ETRE[k]} · avoir: ${M.AVOIR[k]}`; }
      case 'tree': { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return `來自 moi：${t.fr}
${t.en}`; }
      case 'opinion': { const p = M.likeU(M.U(s, 'opinion')), g = M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join(' ')}
句子繼續` : `沒有「${M.GAP.missing}」這個詞
描述它`; }
      case 'sound': { const w = M.SOUNDS[M.turn(s, 'sound', M.SOUNDS.length).k]; return `${w.word}: ${w.rule}\n${w.why}`; }
      case 'qa': return `第 ${M.qaU(M.U(s, 'qa')).k + 1} 題，共 ${M.QA.qs.length} 題
聽 ${M.QA.plays} 次 · ${M.QA.seconds} 秒作答`;
      case 'sets': return `${M.EXAM.sets} 組 × ${M.EXAM.per} 題
聽力 ${M.EXAM.listening.n} · 閱讀 ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
