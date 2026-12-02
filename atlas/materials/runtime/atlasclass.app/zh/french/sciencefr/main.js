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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3 份材料中有 ${n} 份连到论点
B 行:${n >= 3 ? 2 : n >= 2 ? 1 : 0} / 2 分`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
从邻近的词读出` : `${p.cue.filter(v => v > 0.5).length} / ${M.CONTEXT.cues.length} 条线索
生词:${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "法语单词 → 外形相近的英语单词" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "真同源词" : "假朋友"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]}(虚构的调查)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `第 ${q.k + 1} 轮,共 ${M.INTERVIEW.length} 轮
${M.INTERVIEW[q.k][0] === 'A' ? "主持人提问" : "工程师回答"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五个步骤,按顺序" : `第 ${k + 1} 步:${M.STEPS[k].verb}
${M.STEPS[k].neg ? "否定:ne … jamais 包住动词" : "tu 的肯定命令式"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五个段落" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c}(${p.en})
它${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `范文:${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} / ${M.ESSAY.points}
立场 1 · 材料 2 · 论证 2 · 组织 2 · 语言 3`; }
    }
    return '';
  },
});
