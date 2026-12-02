// Chapter 6: the rhetorical analysis essay (AP English Language, free-response question 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'strip': { const c = M.CHOICES[M.beat(s, 'strip', M.CHOICES.length).k]; return `${c.n}번째 문장: 루스벨트는 ${c.name}
이유: ${c.why}`; }
      case 'prompt': return `배경 → 수사적 상황
${M.FACTS.map(f => f.name).join(' · ')}`;
      case 'situation': { const u = M.U(s, 'situation'); return u < 0.24 ? "exigence(계기): 대공황" : u < 0.6 ? "글쓴이의 응답: 하나의 메시지" : "목적: 확신, 그다음 행동"; }
      case 'thesis': { const t = M.THESES[M.beat(s, 'thesis', 3).k]; return `A행: ${t.ok ? "1점" : "0점"}
${t.why}`; }
      case 'organize': return M.orgW(M.U(s, 'organize')) < 0.5 ? `흐름별: ${M.MOVES.length}단계, 순서대로` : "선택별: 문단마다 선택 하나";
      case 'evidence': return M.U(s, 'evidence') < 0.5 ? `삽입: ${M.EMBED_WORDS}단어, 내 문장 안에` : "따로 둠: 문장 밖에 한 덩어리로";
      case 'chain': { const k = Math.min(3, Math.floor(Math.max(0, M.U(s, 'chain') - 0.08) / 0.2)); return M.CHAIN.slice(0, k + 1).map(c => c.name).join(' → '); }
      case 'bands': { const b = M.BANDS[M.beat(s, 'bands', M.BANDS.length).k]; return `B행: 4점 중 ${b.pts}점`; }
      case 'tension': return `솔직함 ⟷ 확신
경첩: “${M.TENSION.hinge}”`;
      case 'essay': { const p = M.ESSAY[M.beat(s, 'essay', M.ESSAY.length).k]; return `${p.text.split(/\s+/).length}단어
문장 ${p.s.join(', ')} 인용`; }
      case 'score': return `A ${M.SCORE[0].pts} + B ${M.SCORE[1].pts} + C ${M.SCORE[2].pts} = ${M.EXAM.points}점 중 ${M.TOTAL}점`;
      case 'traps': { const t = M.TRAPS[M.beat(s, 'traps', M.TRAPS.length).k]; return `${t.name}\nfix: ${t.fix}`; }
    }
    return '';
  },
});
