// Chapter 6: global contexts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { pinyin } from '../hant.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'rivers': return M.RIVERS.map(r => `${r.en}：约${r.km.toLocaleString('en-US')}公里`).join('\n');
      case 'chart': { const r = M.POWER.rows[M.CHART_KEY]; return `${r[1]}：${r[2]}% → ${r[3]}%
${M.POWER.years.join(' → ')}（假设）`; }
      case 'read': return `主旨：第${M.ARTICLE.main + 1}句
细节：第${M.ARTICLE.details[0] + 1}–${M.ARTICLE.details.at(-1) + 1}句`;
      case 'talk': { const k = M.talkU(M.U(s, 'talk')).k; return `第${k + 1}行，共${M.TALK.length}行
甲${M.STANCE[k][0] ? 'for' : 'against'} · 乙${M.STANCE[k][1] ? 'for' : 'against'}`; }
      case 'synth': return `骑车上班：${M.SYNTH.s2.map(r => `${r[1]}%`).join(' → ')}
${M.SYNTH.s2[0][0]}–${M.SYNTH.s2.at(-1)[0]}`;
      case 'infer': return `隐含：第${M.NOTICE.implied + 1}行
${M.NOTICE.said}`;
      case 'build': return M.BUILD.parts.map(p => p[1].split(':')[0]).join(' → ');
      case 'pairs': { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return `${pinyin(g.py)}\n${g.en}`; }
      case 'bei': return M.BEI.en[M.beiU(M.U(s, 'bei')).move > 0.5 && M.beiU(M.U(s, 'bei')).back < 0.5 ? 1 : 0];
      case 'seq': return "开头 · 中间 · 结尾\n转折：突然、没想到";
      case 'story': return `${M.STORY.pictures.length}幅图，一个故事
8分`;
      case 'rubric': return M.RUBRIC.map(([r, n]) => `${r.split(' ')[0].toLowerCase()} ${n}`).join(' · ');
      case 'type': { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return `${pinyin(t.py)}: ${t.cands.join(' ')}\n${t.why}`; }
      case 'exam': return `第一部分50% · 第二部分50%
听力${M.MC.listening.n}题${M.MC.listening.minutes}分钟 · 阅读${M.MC.reading.n}题${M.MC.reading.minutes}分钟`;
    }
    return '';
  },
});
