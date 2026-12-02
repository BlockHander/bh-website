// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `普通话：在${M.PLACES.filter(p => p.official).length}个地方是官方语言
${k < 0 ? "各处依次亮起" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "观念：他们为什么这样做" : p.b > 0.5 ? "习俗：他们做什么" : "产品：他们做出什么"; }
      case 'read': return `目的：第${M.LETTER.main + 1}句
细节：第${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}句`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "先说目的" : `第 ${k + 1} 步:${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n}个家庭（假设）
${M.SURVEY.rows[M.CHART_KEY][1]}：${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `声调${m.tone}，音高${m.chao}` : "轻声"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `写作${pinyin(e.py.join(' '))}
念作${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "主语 · 时间 · 地点 · 和谁 · 动词";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
句子还在继续` : "想不起那个词\n就描述它"; }
      case 'qa': return `第${M.qaU(M.U(s, 'qa')).k + 1}题，共${M.QA.qs.length}题
听${M.QA.plays}遍 · 回答${M.QA.seconds}秒`;
      case 'sets': return `${M.EXAM.sets}组 × ${M.EXAM.per}题
听力${M.EXAM.listening.n} · 阅读${M.EXAM.reading.n}`;
    }
    return '';
  },
});
