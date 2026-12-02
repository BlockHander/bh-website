// Chapter 7: selected works and presenting, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['rel', 'ctx'], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'wall': { const k = M.cycle(s, 'wall', M.SW.works).k; return `작품 ${M.SW.works}점 중 ${k + 1}번째${(page.look.rel || 0) > 0.5 ? (k < 3 ? ": 관련됨(붉은 원)" : ": 관계없음") : ''}
Selected Works: 점수의 ${M.SW.weight}%`; }
      case 'synth': return `${M.STAGES[M.synthStage(M.U(s, 'synth'))]}
재료 · 과정 · 아이디어`;
      case 'rubric': { const c = M.caseAt(s); return `글: ${M.WRITTEN_SHORT[c.written]}
${c.level}에서의 증거 → 점수 ${c.score}${c.capped ? ' (capped)' : ''}`; }
      case 'fields': { const p = M.fieldsAt(M.U(s, 'fields')), e = p.strong ? M.STRONG : M.WEAK; return `입력 ${p.strong ? 'strong' : 'weak'}개(가상의 예)
${M.SW_FIELDS.slice(0, 3).map(f => `${f.key} ${M.LEN(e[f.key])}/${f.max}`).join(' · ')}`; }
      case 'source': return `출처를 밝히고 변형하세요
이미지 출처 표기: 최대 ${M.limit('citation')}자`;
      case 'critique': return (page.look.ctx || 0) > 0.5 ? `맥락: ${M.CONTEXT.join(', ')}
작품이 만들어지고 감상된 곳` : `${M.STEPS[M.cycle(s, 'critique', M.STEPS.length).k].name}
묘사 → 분석 → 해석 → 평가`;
      case 'photo': { const p = M.photoU(M.U(s, 'photo')); return `${M.photoStep(M.U(s, 'photo'))}\n${p.two > 0.5 ? `조명 둘: 가장자리가 중앙의 ${pc(M.TWO_LAMP)}` : `조명 하나: 먼 가장자리가 가까운 가장자리의 ${pc(M.ONE_LAMP)}`}`; }
      case 'score': return `Selected Works ${M.SW.weight}% · Sustained Investigation ${M.SI.weight}%
2025년: ${M.PASS}%가 3점 이상`;
      case 'choose': return `고른 것: 작품 ${M.CHOSEN.map(i => i + 1).join(', ')}
기능 + 통합, 아이디어가 보임`;
    }
    return '';
  },
});
