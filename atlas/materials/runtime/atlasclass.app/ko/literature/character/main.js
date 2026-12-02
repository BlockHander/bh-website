// Chapter 1: character, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'reveal': { const p = M.revealU(M.U(s, 'reveal')), k = p.fly.filter(f => f > 0.98).length; return `근거: 세부 내용 ${M.EVIDENCE.length}개 중 ${k}개
${k ? `${M.EVIDENCE[k - 1].kind}, ${M.EVIDENCE[k - 1].who}년부터` : "묘사 · 대화 · 행동"}`; }
      case 'cones': { const t = M.turn(s, 'cones', M.VIEWS.length), v = M.VIEWS[t.k]; return `관점 ${M.VIEWS.length}개 중 ${t.k + 1}번째: ${v.who}
${v.shaped}의 영향을 받음`; }
      case 'speaker': { const t = M.turn(s, 'speaker', M.SAYS.length), w = M.SAYS[t.k]; return `그가 하는 말: ${w.said}
그것이 보여 주는 것: ${w.shows}`; }
      case 'pedestal': { const p = M.coryU(M.U(s, 'pedestal')); return p.fall > 0.5 ? "16행: 기대가 깨진다" : `기대: 블록 ${M.CORY.length}개 중 ${p.build.filter(b => b > 0.5).length}개
“we people on the pavement”가 쌓음`; }
      case 'oyster': return M.COMPARE.map(c => `${c.from}: ${c.traits.join(', ')}`).join('\n');
      case 'motive': return `${M.motiveStep(M.U(s, 'motive')) || '…'}
행동이든 무행동이든 둘 다 근거이다`;
      case 'arc': { const x = M.arcX(M.U(s, 'arc')); return `Stave ${Math.min(Math.floor(x), M.STAVES)} / ${M.STAVES}
Scrooge는 변하고 Fred는 변하지 않는다`; }
      case 'shell': { const h = M.hourStep(M.U(s, 'shell')); return `${h.step}${h.outer ? `\noutside: ${h.outer}` : ''}`; }
      case 'epiphany': return M.arabyT(M.U(s, 'epiphany')) >= M.EPIPHANY_T ? "깨달음의 순간: 한 문장" : "탐색이 밝아진다\n페이지를 넘길수록 서서히";
      case 'opponents': { const t = M.turn(s, 'opponents', M.OPPOSE.length); return `antagonist: ${M.OPPOSE[t.k].name}\n${M.OPPOSE[t.k].ex}`; }
      case 'foil': return `공통점: ${M.SHARED.join('; ')}
Laertes ${M.FOILS.laertes.trait}; Hamlet ${M.FOILS.hamlet.trait}`;
      case 'torn': return M.tornU(M.U(s, 'torn')).grip > 0.5 ? "그녀가 하는 일: 난간을 붙잡는다" : "그녀가 생각하는 것: 탈출";
      case 'ring': return M.ringStep(M.U(s, 'ring')).step;
      case 'claim': return M.RUBRIC.map(r => `${r.row} ${r.pts}`).join(' · ') + `
총 ${M.EXAM.points}점`;
    }
    return '';
  },
});
