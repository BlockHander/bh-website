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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "五个科学重地\n德国、奥地利、瑞士" : `${M.PLACES[k].name}、${M.PLACES[k].city}
自 ${M.PLACES[k].year} 年起`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
从邻近的词读出来` : `${p.cue.filter(v => v > 0.5).length} / ${M.CONTEXT.cues.length} 条线索
生词：bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\n最后一个名词决定冠词" : "两个名词，两个冠词\n它们合成一个词"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "德语单词 → 英语形近词" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "真同源词" : "一个假朋友"}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]}（虚构的调查）`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `第 ${q.k + 1} 轮,共 ${M.INTERVIEW.length} 轮
${M.INTERVIEW[q.k][0] === 'A' ? "主持人提问" : "研究者回答"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五个步骤,按顺序" : `第 ${k + 1} 步:${M.STEPS[k].verb}
${M.STEPS[k].neg ? "不要做的事" : "一条 Sie 命令式"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
前缀在句尾` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
不定式，完整的一个词`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\n被动：wird … recycelt" : "Das Werk recycelt das Handy.\n主动"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3 份材料中有 ${n} 份连到论点
B 行:${n >= 3 ? 2 : n >= 2 ? 1 : 0} / 2 分`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五个段落" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "没有连接词"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `范文:${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} / ${M.ESSAY.points}
立场 1 · 材料 2 · 论证 2 · 组织 2 · 语言 3`; }
    }
    return '';
  },
});
