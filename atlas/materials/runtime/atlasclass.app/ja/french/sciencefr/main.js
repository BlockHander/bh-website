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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3つの資料のうち${n}つが主張に結ばれた
行B：2点中${n >= 3 ? 2 : n >= 2 ? 1 : 0}点`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
まわりの語から読み取る` : `手がかり${M.CONTEXT.cues.length}個中${p.cue.filter(v => v > 0.5).length}個
知らない語：${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "フランス語の語 → 英語の似た語" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "本物の同源語" : "faux ami（まぎらわしい語）"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]}（架空の調査）`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `${M.INTERVIEW.length}回中${q.k + 1}回目
${M.INTERVIEW[q.k][0] === 'A' ? "司会者が質問する" : "技師が答える"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "5つの手順を順に" : `手順${k + 1}：${M.STEPS[k].verb}
${M.STEPS[k].neg ? "否定：動詞を ne … jamais ではさむ" : "肯定の tu の命令"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "5つの段落" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c}（${p.en}）
それは${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `見本の小論文：${M.ESSAY.points}点中${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)}点
立場 1 · 資料 2 · 論証 2 · 構成 2 · 言語 3`; }
    }
    return '';
  },
});
