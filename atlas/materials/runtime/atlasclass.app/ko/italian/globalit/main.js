// Chapter 6: global contexts, on the shared book.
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
      case 'map': { const p = M.PLACES[M.mapAt(M.U(s, 'map')).k]; return `${p.it}\n${p.has.join(' and ')}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'cable': { const r = M.COMMUTE.find(x => !x.cable); return `역이 있는 곳: 시간이 약 절반
${r.quarter}, 역 없음: ${r.before} → ${r.after}분`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `차트와 이어진 주장 ${M.LINKS.length}개 중 ${n}개
두 자료, 하나의 결론`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `siccità = ${M.CONTEXT.en}
“mesi di”와 “razionare l’acqua”에서` : "모르는 단어\n주변의 단어를 읽기"; }
      case 'real': return `se + 현재 → 미래
${M.REAL.en}`;
      case 'hypo': { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return `${h.words.join(' ')}\n${h.mood}`; }
      case 'imperf': { const k = M.turn(s, 'imperf', 6).k; return `${M.PERSONS[k]}\n${M.VERBS.map(v => M.imperf(v, k)).join(' · ')}`; }
      case 'conn': { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return `${c.a} ${c.c} ${c.b}\n${c.rel}`; }
      case 'sources': return `자료 ${M.SOURCES.length}개: 음성, 기사, 차트
세 개를 모두 쓰면 2점`;
      case 'claims': return `주장 ${M.CLAIMS.length}개, 각각 근거 포함
세 번째는 양보한 뒤 답함`;
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return `${M.PARAS.length} paragraphs\n${k < 0 ? "쌓인 문단" : M.PARAS[k].name}`; }
      case 'rubric': { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return `${r.row} · ${r.name}: ${M.TOTAL}개 중 ${r.pts}개
${r.need}`; }
      case 'timing': { const m = M.timingAt(M.U(s, 'timing')); let a = 0; const p = M.PLAN.find(x => (a += x.min) > m) ?? M.PLAN.at(-1); return `${M.MINUTES}분 중 ${Math.floor(m)}분
${p.name}`; }
    }
    return '';
  },
});
