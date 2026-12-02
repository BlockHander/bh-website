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
      case 'map': { const k = M.placeNow(M.U(s, 'map')); return k < 0 ? "과학의 장소 다섯 곳\n독일, 오스트리아, 스위스" : `${M.PLACES[k].name}, ${M.PLACES[k].city}
${M.PLACES[k].year}년부터`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 ? `bewässern = ${M.CONTEXT.gloss}
이웃 단어로 읽기` : `단서 ${M.CONTEXT.cues.length}개 중 ${p.cue.filter(v => v > 0.5).length}개
모르는 단어: bewässern`; }
      case 'compound': { const p = M.compoundU(M.U(s, 'compound')); return p.art > 0.5 ? M.COMPOUNDS.map(c => `${c.art} ${c.word}`).join(' · ') + "\n마지막 명사가 관사를 정합니다" : "명사 둘, 관사 둘\n하나의 단어로 닫힙니다"; }
      case 'cognates': { const t = M.cognatesU(M.U(s, 'cognates')), k = t.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "독일어 단어 → 영어의 비슷한 단어" : `${M.COGNATES[k].de}: ${M.COGNATES[k].means}\n${M.COGNATES[k].true ? "진짜 동족어" : "가짜 친구"}`; }
      case 'chart': return `“vier von fünf” = ${M.SURVEY.rows[M.CHART_KEY][1]} %
${M.SURVEY.rows[M.CHART_KEY][0]}(가상의 설문 조사)`;
      case 'interview': { const q = M.interviewU(M.U(s, 'interview')); return `${M.INTERVIEW.length}번 중 ${q.k + 1}번째 발언
${M.INTERVIEW[q.k][0] === 'A' ? "진행자가 묻는다" : "연구자가 대답합니다"}`; }
      case 'steps': { const f = M.stepsU(M.U(s, 'steps')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "다섯 단계, 순서대로" : `${k + 1}단계: ${M.STEPS[k].verb}
${M.STEPS[k].neg ? "하지 말아야 할 것" : "Sie 명령문"}`; }
      case 'imper': { const k = M.turn(s, 'imper', 3).k; return `${M.IMP_ROWS[k]}\n${M.IMPS[k].join(' · ')}`; }
      case 'split': { const p = M.splitU(M.U(s, 'split')); return p.s > 0.5 ? `${M.SPLIT[0].sentence}
접두사는 끝에` : `${M.SPLIT.map(v => v.infinitive).join(' · ')}
부정사, 한 덩어리로`; }
      case 'passive': { const p = M.passiveU(M.U(s, 'passive')); return p.s > 0.5 ? "Das Handy wird im Werk recycelt.\n수동태: wird … recycelt" : "Das Werk recycelt das Handy.\n능동태"; }
      case 'sources': { const n = M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length; return `3개 자료 중 ${n}개가 주장에 연결됨
B행: 2점 중 ${n >= 3 ? 2 : n >= 2 ? 1 : 0}점`; }
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return k < 0 ? "다섯 문단" : `${M.PARAS[k].name}\n${M.PARAS[k].de}`; }
      case 'cohesion': { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return `${t.text}\n${t.c ? `after ${t.c}` : "접속어 없음"}`; }
      case 'rubric': { const f = M.rubricU(M.U(s, 'rubric')); return `샘플 에세이: ${M.ESSAY.points}점 중 ${f.reduce((a, v, r) => a + (v > 0.5 ? M.SCORED[r] : 0), 0)}점
입장 1 · 자료 2 · 논증 2 · 구성 2 · 언어 3`; }
    }
    return '';
  },
});
