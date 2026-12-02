// Chapter 1: the rhetorical situation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: ['appeal'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stage': return `${M.stageStep(M.U(s, 'stage'))}
exigence → 글쓴이 → 메시지 → 청중, 맥락 속에서`;
      case 'spark': return M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "exigence: 사건 하나\n아직 응답받지 못함" : "exigence가 글쓴이에게 닿는다\n텍스트가 시작된다";
      case 'aim': { const t = M.turn(s, 'aim', M.AIMS.length); return `목적 ${M.AIMS.length}개 중 ${t.k + 1}번째: ${M.AIMS[t.k].name}
앞선 목적은 이미 이루어진 상태`; }
      case 'crowd': return page.look.appeal ? `${M.CROWD_N}명 중 ${M.SHARE}명이 호소하는 가치를 지닌다
메시지 쪽으로 돌아선다` : `${M.GROUPS.length}개 집단의 ${M.CROWD_N}명
공유하는 가치와 개인의 가치`;
      case 'context': { const c = M.CONTEXTS[M.ctxAt(s).k]; return `${c.time} · ${c.place}\n${c.occasion}: ${c.form}`; }
      case 'writer': return M.writerStep(M.U(s, 'writer'));
      case 'bridge': { const b = M.BRIDGES[M.bridgeAt(s).k]; return `${b.name}\n${b.holds ? "버틴다: 메시지가 건너간다" : "기댈 곳이 없다: 무너진다"}`; }
      case 'two': return `하나의 주장
${M.AUDS.map(a => `${a.name}: ${a.register}`).join(' · ')}`;
      case 'frame': return M.frameStep(M.U(s, 'frame')) || "그리고 다시";
      case 'objection': { const k = M.objAt(s).k; return `반론 ${M.OBJ.n}개 중 ${k + 1}번째: “${M.OBJECTIONS[k]}”
답변: ${M.ANSWERS[k]}`; }
      case 'fit': { const i = [0, 1, 3, 2][M.fitAt(s).k]; return `시도 중 (${M.CANDS[i]})
${i === M.FIT_KEY ? "목적과 청중에 맞는다" : "좋은 문장이지만, 맡은 일이 다르다"}`; }
    }
    return '';
  },
});
