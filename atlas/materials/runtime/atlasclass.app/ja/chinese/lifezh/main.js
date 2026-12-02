// Chapter 5: contemporary life, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const lit = r => { let k = -1; r.forEach((v, i) => { if (v > 0.5) k = i; }); return k; };

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'years': { const k = lit(M.yearsU(M.U(s, 'years'))); return `${M.YEARS.from}–${M.YEARS.to}\n${k < 0 ? "印が順に立ち上がる" : M.EVENTS[k].en}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "視点：なぜそうするのか" : p.b > 0.5 ? "実践：何をするのか" : "産物：何を作るのか"; }
      case 'story': return `手がかり：${M.STORY.clue.map(i => i + 1).join(', ')}文目
暗示：${M.STORY.infer + 1}文目`;
      case 'mail': return `答え：${M.MAIL.turn + 1}文目
${M.MAIL.soft.map(i => i + 1).join(' and ')}でやわらげる`;
      case 'chart': return `${M.SURVEY.n}人の生徒（架空）
${M.SURVEY.rows[M.CHART_KEY][1]}：${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'guide': { const k = lit(M.guideU(M.U(s, 'guide'))); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "まず料理" : `ステップ ${k + 1}：${M.GUIDE.steps[k][1]}`}`; }
      case 'dance': return "広場ダンス\n健康と仲間 · 騒音";
      case 'aspect': { const a = M.ASPECT.find(x => x.key === page.lit) ?? M.ASPECT[0]; return `${a.p} ${pinyin(a.py)}\n${a.name}`; }
      case 'compare': { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return `${c.form}\n${c.en}`; }
      case 'de': { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return `${pinyin(d.py)}\n${d.en}`; }
      case 'qa': return `${M.QA.qs.length}問中${M.qaU(M.U(s, 'qa')).k + 1}問目
${M.QA.plays}回聞く · 答えるのに${M.QA.seconds}秒`;
      case 'speak': return `準備${M.SPEAK.prep}分 · 発表${M.SPEAK.talk}分
そして答え4つ × ${M.SPEAK.answer * 60}秒`;
    }
    return '';
  },
});
