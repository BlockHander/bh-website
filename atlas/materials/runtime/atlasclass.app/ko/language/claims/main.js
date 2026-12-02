// Chapter 2: claims and evidence, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'arch': return `주장 ${M.ARCH.length}개 · 근거 ${M.ARCH.flat().length}개
${M.archStep(M.U(s, 'arch')) || "올라간 순서대로 내려옵니다"}`;
      case 'pillar': return M.pillarStep(M.U(s, 'pillar'));
      case 'kinds': { const e = M.EVIDENCE[M.turn(s, 'kinds', M.EVIDENCE.length).k]; return `${e.name}: 주로 쓰는 목적 ${e.use}
CED의 종류 ${M.EVIDENCE.length}가지 중 ${M.turn(s, 'kinds', M.EVIDENCE.length).k + 1}번째`; }
      case 'sag': return `claim: ${M.SAG.claim}\n${M.sagStep(M.U(s, 'sag'))}`;
      case 'preview': { const r = M.previewU(M.U(s, 'preview')), n = r.filter(v => v > 0.9).length; return `논지가 주장 ${M.PREVIEW.length}개를 순서대로 예고함
제자리에 놓인 것: ${n}`; }
      case 'defend': { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return `prompt: ${M.PROMPT}\n${t.kind}`; }
      case 'para': return `주장 → 근거 → 해설
${M.paraStep(M.U(s, 'para'))}`;
      case 'sources': { const n = Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05); return `자료 ${M.SOURCES.length}개 중 ${Math.min(n, 3)}개를 인용함
${n ? M.SOURCES.slice(0, n).map(x => `${x.name} ${x.mode}`).join(' · ') : "인용하거나, 바꿔 쓰거나, 요약하되 항상 출처를 밝힘"}`; }
      case 'choose': { const c = M.CHOICES[M.turn(s, 'choose', M.CHOICES.length).k]; return `어느 근거가 주장을 가장 잘 뒷받침하는가?
${c.name.toLowerCase()}`; }
      case 'qualify': { const p = M.qualU(M.U(s, 'qualify')); return p.trim > 0.5 && p.back < 0.5 ? "한정함: most, likely, for most teenagers" : "절대적: all, always, every"; }
      case 'counter': return M.counterStep(M.U(s, 'counter'));
      case 'revise': { const p = M.reviseU(M.U(s, 'revise')), n = [p.a, p.b, p.c].filter(v => v > 0.9 && p.back < 0.5).length; return `새 근거: ${n ? M.NEWEV.slice(0, n).map(e => e.name.toLowerCase()).join(', ') : "아직 없음"}
${p.fix > 0.5 && p.back < 0.5 ? "논지를 고침" : "처음 쓴 그대로의 논지"}`; }
    }
    return '';
  },
});
