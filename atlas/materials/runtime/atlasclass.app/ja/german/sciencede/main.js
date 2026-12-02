// Chapter 4: science and technology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "科学の5つの場所\nドイツ、オーストリア、スイス" : `${M.PLACES[k].name}、${M.PLACES[k].city}
${M.PLACES[k].year}年から`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
隣の語から読み取る` : `${M.CONTEXT.cues.length}個の手がかりのうち${p.cue.filter(v => v > 0.5).length}個
知らない語:bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\n最後の名詞が冠詞を決める" : "2つの名詞、2つの冠詞\n1つの語に閉じる"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "ドイツ語の語 → 英語の似た語" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "本物の同源語" : "まぎらわしい語"}`; }
      case 'chart': return `「vier von fünf」= ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]}(仮の調査)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `${M.INTERVIEW.length}回中${q.k + 1}回目
${M.INTERVIEW[q.k][0] === 'A' ? "司会者が質問する" : "研究者が答える"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "5つの手順を順に" : `手順${k + 1}：${M.STEPS[k].verb}
${M.STEPS[k].neg ? "してはいけないこと" : "Sie の命令"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
接頭辞は文末に` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
不定詞、ひとかたまりで`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\n受動:wird … recycelt" : "Das Werk recycelt das Handy.\n能動"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3つの資料のうち${n}つが主張に結ばれた
行B：2点中${n >= 3 ? 2 : n >= 2 ? 1 : 0}点`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "5つの段落" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "接続詞なし"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `見本の小論文：${M.ESSAY.points}点中${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)}点
立場 1 · 資料 2 · 論証 2 · 構成 2 · 言語 3`; }
    }
    return '';
  },
});
