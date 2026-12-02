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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `華語：在 ${M.PLACES.filter(p => p.official).length} 個地方是官方語言
${k < 0 ? "各地依序亮起" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀念：他們為什麼這樣做" : p.b > 0.5 ? "習俗：他們做什麼" : "產品：他們製作什麼"; }
      case 'read': return `目的：第 ${M.LETTER.main + 1} 句
細節：第 ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1} 句`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "目的在先" : `第 ${k + 1} 步:${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n} 個家庭（假設的）
${M.SURVEY.rows[M.CHART_KEY][1]}：${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `聲調 ${m.tone}，音高 ${m.chao}` : "輕聲"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `寫作 ${pinyin(e.py.join(' '))}
說成 ${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "主語 · 時間 · 地點 · 和誰 · 動詞";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
句子繼續` : "想不到那個詞\n就描述它"; }
      case 'qa': return `第 ${M.qaU(M.U(s, 'qa')).k + 1} 題，共 ${M.QA.qs.length} 題
聽 ${M.QA.plays} 次 · ${M.QA.seconds} 秒作答`;
      case 'sets': return `${M.EXAM.sets} 組 × ${M.EXAM.per} 題
聽力 ${M.EXAM.listening.n} · 閱讀 ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
