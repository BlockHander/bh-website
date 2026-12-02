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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `${n} / 3 個資料來源已連到主張
B 列：${n >= 3 ? 2 : n >= 2 ? 1 : 0} / 2 分`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
從鄰近的字推測` : `${p.cue.filter(v => v > 0.5).length} / ${M.CONTEXT.cues.length} 條線索
不認識的字：${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "法語字 → 英文相似字" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "真同源字" : "假朋友（faux ami）"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]}（虛構的調查）`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `第 ${q.k + 1} 輪，共 ${M.INTERVIEW.length} 輪
${M.INTERVIEW[q.k][0] === 'A' ? "主持人提問" : "工程師回答"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五個步驟，依序進行" : `步驟 ${k + 1}：${M.STEPS[k].verb}
${M.STEPS[k].neg ? "否定：ne … jamais 包住動詞" : "肯定的 tu 命令句"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "五個段落" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c}（${p.en}）
它 ${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `範例文章：${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)} / ${M.ESSAY.points}
立場 1 · 資料來源 2 · 論證 2 · 組織 2 · 語言 3`; }
    }
    return '';
  },
});
