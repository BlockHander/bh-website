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
      case 'map': { const k = M.siteNow(M.U(s, 'map')); return `${M.SITES.length} 處世界遺產
${k < 0 ? "各地依序亮起" : `${M.SITES[k].en}: ${M.SITES[k].year}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀點：福到了，好運已到" : p.b > 0.5 ? "做法：倒著貼" : "產物：福與剪紙"; }
      case 'bars': return `最少：${R[M.LOW][0]}，${R[M.LOW][1]} ${M.VISITS.unit}
最多：${R[M.HIGH][0]}，×${M.TIMES}`;
      case 'trend': return `${M.TREND.rows[0][1]}% → ${M.TREND.rows.at(-1)[1]}%
×${M.DOUBLE}：翻了一番`;
      case 'talk': { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PARTS.length} parts\n${k < 0 ? "演講開始" : `${M.PARTS[k][0]}: ${M.PARTS[k][1]}`}`; }
      case 'link': { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return `${pinyin(l.py)}\n${l.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'shide': { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return `是 + ${e.focus} + 動詞 + 的
${e.en}`; }
      case 'poem': return "押韻：第 1、2、4 行\n對仗：第 3 與第 4 行";
      case 'voice': { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return `${pinyin(M.POEM.py[0].split(' ')[k])}：聲調 ${M.LINE.tones[k]}
兩拍，再三拍`; }
      case 'idiom': { const k = M.turn(s, 'idiom', 4).k; return `${pinyin(M.IDIOM.py[k])}: ${M.IDIOM.en[k]}\n${M.IDIOM.means}`; }
      case 'research': return `${M.RESEARCH.claims.length} 項論點，${M.RESEARCH.sources.length} 個來源
每項論點都有連結`;
      case 'rubric': { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return `${r[0]}：${M.POINTS} 中的第 ${r[1]}
準備 ${M.PREP} 分鐘 · 發表 ${M.SPEAK} 分鐘`; }
      case 'frq': return `${M.FRQ.length} 項任務 · 占分數的 50%
口說 ${M.FRQ[0].weight + M.FRQ[1].weight}% · 書寫 ${M.FRQ[2].weight + M.FRQ[3].weight}%`;
    }
    return '';
  },
});
