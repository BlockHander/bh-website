// Chapter 4: inquiry and investigation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = M.pathK(M.U(s, 'path')); return `작품 ${M.PATH.length}점 중 ${k + 1}번째: ${pc(M.removed(M.PATH[k].v))} 열림
모두를 관통하는 하나의 탐구`; }
      case 'doc': { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return `${M.FORMATS.length}가지 중 ${n}가지 방식으로 기록함
${n ? M.FORMATS[n - 1] : "하나의 경험"}`; }
      case 'theme': return `주제: ‘${M.THEME.name}’, 순서 없음
탐구: 받침 ${M.INQ.contact.map(pc).join(' → ')}`;
      case 'rank': return `${M.rankStep(M.U(s, 'rank'))}
맨 위: 15개 중 ${M.QS[M.TOP].pot}번째, ‘${M.QS[M.TOP].short}’`;
      case 'cycle': { const c = M.cycleAt(s); return `지점: ${M.STATIONS[c.k]}
${M.LAPS}바퀴 중 ${c.lap + 1}바퀴째`; }
      case 'context': { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return `같은 작품, ×${c.scale}
관람 ${c.where}`; }
      case 'trad': { const d = M.TRAD[M.turn(s, 'trad', M.TRAD.length).k]; return `${d.name}와(과) 비교
${d.rel}`; }
      case 'select': { const p = M.PICKS[M.turn(s, 'select', M.PICKS.length).k]; return `${M.SEL.materials[p.m]} → ${M.SEL.processes[p.p]} → ${M.SEL.ideas[p.i]}
${M.COMBOS}가지 조합 중 하나`; }
      case 'evaluate': return `${M.evalStep(M.U(s, 'evaluate'))}
구성 요소 ${M.COMP.length}개, 연결 ${M.LINKS}개`;
    }
    return '';
  },
});
