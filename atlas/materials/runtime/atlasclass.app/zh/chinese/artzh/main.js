// Chapter 3: art and creativity, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

const R = M.VISITS.rows;
startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.siteNow(M.U(s, 'map')); return `${M.SITES.length} 处世界遗产
${k < 0 ? "各处依次亮起" : `${M.SITES[k].en}: ${M.SITES[k].year}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "产品 · 实践 · 观念" : p.c > 0.5 ? "观念:福到了,福已经到了" : p.b > 0.5 ? "实践:倒着贴" : "产品:福和剪纸"; }
      case 'bars': return `最少:${R[M.LOW][0]},${R[M.LOW][1]} ${M.VISITS.unit}
最多:${R[M.HIGH][0]},×${M.TIMES}`;
      case 'trend': return `${M.TREND.rows[0][1]}% → ${M.TREND.rows.at(-1)[1]}%
×${M.DOUBLE}: 翻了一番`;
      case 'talk': { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PARTS.length} parts\n${k < 0 ? "演讲开始" : `${M.PARTS[k][0]}: ${M.PARTS[k][1]}`}`; }
      case 'link': { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return `${pinyin(l.py)}\n${l.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'shide': { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return `是 + ${e.focus} + 动词 + 的
${e.en}`; }
      case 'poem': return "押韵:第 1、2、4 行\n对仗:第 3、4 行";
      case 'voice': { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return `${pinyin(M.POEM.py[0].split(' ')[k])}:声调 ${M.LINE.tones[k]}
两拍,再三拍`; }
      case 'idiom': { const k = M.turn(s, 'idiom', 4).k; return `${pinyin(M.IDIOM.py[k])}: ${M.IDIOM.en[k]}\n${M.IDIOM.means}`; }
      case 'research': return `${M.RESEARCH.claims.length} 个论断,${M.RESEARCH.sources.length} 个来源
每个论断都有来源`;
      case 'rubric': { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return `${r[0]}:${M.POINTS} 分中的 ${r[1]} 分
准备 ${M.PREP} 分钟 · 讲 ${M.SPEAK} 分钟`; }
      case 'frq': return `${M.FRQ.length} 项任务 · 占总分的 50%
口头 ${M.FRQ[0].weight + M.FRQ[1].weight}% · 书面 ${M.FRQ[2].weight + M.FRQ[3].weight}%`;
    }
    return '';
  },
});
