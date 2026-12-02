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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return `標準中国語：${M.PLACES.filter(p => p.official).length}か所で公用語
${k < 0 ? "場所が順に光る" : `${M.PLACES[k].name}: ${M.PLACES[k].says} (${M.PLACES[k].en})`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "視点：なぜそうするのか" : p.b > 0.5 ? "実践：何をするのか" : "産物：何を作るのか"; }
      case 'read': return `目的：${M.LETTER.main + 1}文目
細部：${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1}文目`;
      case 'guide': { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return `${M.GUIDE.steps.length} steps\n${k < 0 ? "目的が先" : `ステップ ${k + 1}：${M.GUIDE.steps[k][1]}`}`; }
      case 'chart': return `${M.SURVEY.n}家族（架空）
${M.SURVEY.rows[M.CHART_KEY][1]}：${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'tones': { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return `${pinyin(m.py)}: ${m.en}\n${m.tone ? `声調${m.tone}、音の高さ${m.chao}` : "軽声"}`; }
      case 'sandhi': { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return `書かれた${pinyin(e.py.join(' '))}
発音される${pinyin(e.said)}`; }
      case 'kin': { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return `${pinyin(t.py)}\n${t.en}`; }
      case 'measure': { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return `${pinyin(m.py)}\n${m.en}`; }
      case 'order': return "主語 · 時 · 場所 · だれと · 動詞";
      case 'circ': { const p = M.circU(M.U(s, 'circ')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.en}
文は続く` : "ことばがない\n説明する"; }
      case 'qa': return `${M.QA.qs.length}問中${M.qaU(M.U(s, 'qa')).k + 1}問目
${M.QA.plays}回聞く · 答えるのに${M.QA.seconds}秒`;
      case 'sets': return `${M.EXAM.sets}組 × ${M.EXAM.per}問
聞き取り${M.EXAM.listening.n} · 読解${M.EXAM.reading.n}`;
    }
    return '';
  },
});
