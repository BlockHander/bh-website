// Chapter 7: the argument essay (free-response question 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const mm = m => `${Math.floor(m)}`.padStart(2, '0') + ':' + `${Math.floor(60 * (m % 1))}`.padStart(2, '0');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'building': return M.windStep(M.U(s, 'building'));
      case 'prompt': return `${M.STABLE}\n${M.PROMPTS[M.turn(s, 'prompt', M.PROMPTS.length).k].subject}`;
      case 'terms': return "핵심어: value · simplifying\n이것을 정의하면 입장이 따라옵니다";
      case 'roofs': { const t = M.THESES[M.turn(s, 'roofs', M.THESES.length).k]; return `“${t.text}”
A항목: ${t.verdict}`; }
      case 'sources': return `근거 서랍 ${M.SOURCES.length}개
현재: ${M.SOURCES[M.turn(s, 'sources', M.SOURCES.length).k].name}`;
      case 'footing': return M.footU(M.U(s, 'footing')).crack > 0.5 && M.footU(M.U(s, 'footing')).back < 0.5 ? "일반적인 기초는 갈라지고\n구체적인 기초는 버팀" : "두 기초에 같은 하중";
      case 'plan': { const m = M.planMin(M.U(s, 'plan')); return `${M.PLAN_MIN}:00 중 ${mm(m)}
${M.planStep(m)}`; }
      case 'column': return M.colStep(M.U(s, 'column'));
      case 'trim': { const p = M.trimU(M.U(s, 'trim')); return p.wide > 0.2 ? `“${M.QUAL.absolute}”
주장보다 범위가 넓음` : `주장에 맞게 한정함`; }
      case 'bands': { const b = M.BANDS[M.turn(s, 'bands', M.BANDS.length).k]; return `B항목 ${b.pts}/4: 근거 ${b.evidence}
해설 ${b.commentary}`; }
      case 'context': return "C항목: 정교함(sophistication), 0 또는 1\n더 넓은 틀 속의 논증";
      case 'essay': return `약 ${M.PLAN[1].min}분 동안 문단 ${M.PARTS.length}개를 씀
논지는 첫 문단에, 확장된 형태로 마지막 문단에`;
      case 'score': { const n = M.scoreN(M.U(s, 'score')); return `예시 에세이: ${M.MAX}점 중 ${n}점
A ${M.SAMPLE.A} · B ${M.SAMPLE.B} · C ${M.SAMPLE.C}`; }
    }
    return '';
  },
});
