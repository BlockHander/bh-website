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
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3개 자료 중 ${n}개가 주장에 연결됨
B행: 2점 중 ${n >= 3 ? 2 : n >= 2 ? 1 : 0}점`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `${M.CONTEXT.words[M.CONTEXT.unknown]} = ${M.CONTEXT.gloss}
이웃 단어로 읽기` : `단서 ${M.CONTEXT.cues.length}개 중 ${p.cue.filter(v => v > 0.5).length}개
모르는 단어: ${M.CONTEXT.words[M.CONTEXT.unknown]}`; }
      case 'parts': { const w = M.PARTS[M.turn(s, 'parts', M.PARTS.length).k]; return `${w.bits.join(' + ')}\n${w.en}`; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "프랑스어 단어 → 영어와 닮은 단어" : `${M.COGNATES[k].fr}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "진짜 동족어" : "faux ami"}`; }
      case 'chart': return `“plus de deux clients sur trois” = ${M.SURVEY.rows[M.CHART_KEY][1]}%
${M.SURVEY.rows[M.CHART_KEY][0]}(가상의 설문)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `${M.INTERVIEW.length}번 중 ${q.k + 1}번째 발언
${M.INTERVIEW[q.k][0] === 'A' ? "진행자가 묻는다" : "엔지니어가 답한다"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "다섯 단계, 순서대로" : `${k + 1}단계: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "부정: 동사를 ne … jamais로 감싼다" : "긍정 tu 명령"}`; }
      case 'commands': { const k = M.turn(s, 'commands', 4).k; return `${M.CMD_ROWS[k]}\n${M.CMDS[k].join(' · ')}`; }
      case 'subj': { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return `${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}\n${t.subj ? 'subjunctive' : 'indicative'}: ${t.why}`; }
      case 'se': { const p = M.seU(M.U(s, 'se')), g = M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join(' ')}\n${g.en}`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "다섯 문단" : `${M.PARAS[k].name}\n${M.PARAS[k].fr}`; }
      case 'cohesion': { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return `${p.c} (${p.en})
이는 ${p.does}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `샘플 에세이: ${M.ESSAY.points}점 중 ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)}점
입장 1 · 자료 2 · 논증 2 · 구성 2 · 언어 3`; }
    }
    return '';
  },
});
