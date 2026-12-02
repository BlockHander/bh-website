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
      case 'map': { const k = M.siteNow(M.U(s, 'map')); return `世界遺産${M.SITES.length}件
${k < 0 ? "場所が順に光る" : `${M.SITES[k].en}: ${M.SITES[k].year}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "視点:福到了、福が来た" : p.b > 0.5 ? "慣習:逆さまに貼る" : "産物:福と切り紙"; }
      case 'bars': return `最少:${R[M.LOW][0]}、${R[M.LOW][1]} ${M.VISITS.unit}
最多:${R[M.HIGH][0]}、×${M.TIMES}`;
      case 'trend': return `${M.TREND.rows[0][1]}% → ${M.TREND.rows.at(-1)[1]}%
×${M.DOUBLE}: 翻了一番`;
      case 'talk': { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.PARTS.length} parts\n${k < 0 ? "講演が始まる" : `${M.PARTS[k][0]}: ${M.PARTS[k][1]}`}`; }
      case 'link': { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return `${pinyin(l.py)}\n${l.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'shide': { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return `是 + ${e.focus} + 動詞 + 的
${e.en}`; }
      case 'poem': return "韻:1、2、4行目\n対句:3行目と4行目";
      case 'voice': { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return `${pinyin(M.POEM.py[0].split(' ')[k])}:声調${M.LINE.tones[k]}
2つの拍、そして3つ`; }
      case 'idiom': { const k = M.turn(s, 'idiom', 4).k; return `${pinyin(M.IDIOM.py[k])}: ${M.IDIOM.en[k]}\n${M.IDIOM.means}`; }
      case 'research': return `主張${M.RESEARCH.claims.length}件、資料${M.RESEARCH.sources.length}件
すべての主張が結びつく`;
      case 'rubric': { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return `${r[0]}:${M.POINTS}のうち${r[1]}
準備${M.PREP}分 · 発表${M.SPEAK}分`; }
      case 'frq': return `課題${M.FRQ.length}つ · 得点の50%
話す${M.FRQ[0].weight + M.FRQ[1].weight}% · 書く${M.FRQ[2].weight + M.FRQ[3].weight}%`;
    }
    return '';
  },
});
