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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "五個科學重地\n德國、奧地利、瑞士" : `${M.PLACES[k].name}，${M.PLACES[k].city}
自 ${M.PLACES[k].year} 年`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
由它的鄰近詞判讀` : `${M.CONTEXT.cues.length} 條線索中的 ${p.cue.filter(v => v > 0.5).length} 條
生字：bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\n最後一個名詞決定冠詞" : "兩個名詞，兩個冠詞\n合成一個詞"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "德語詞 → 英語的相似詞" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "真同源字" : "一個假朋友"}`; }
      case 'chart': return `「vier von fünf」= ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]}（虛構的調查）`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `第 ${q.k + 1} 輪，共 ${M.INTERVIEW.length} 輪
${M.INTERVIEW[q.k][0] === 'A' ? "主持人提問" : "研究者回答"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五個步驟，依序進行" : `步驟 ${k + 1}：${M.STEPS[k].verb}
${M.STEPS[k].neg ? "不要做什麼" : "一個 Sie 命令句"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
字首在句尾` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
不定式，合在一起`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\n被動：wird … recycelt" : "Das Werk recycelt das Handy.\n主動"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} / 3 個資料來源已連到主張
B 列：${n >= 3 ? 2 : n >= 2 ? 1 : 0} / 2 分`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五個段落" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "沒有連接詞"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `範例文章：${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} / ${M.ESSAY.points}
立場 1 · 資料來源 2 · 論證 2 · 組織 2 · 語言 3`; }
    }
    return '';
  },
});
