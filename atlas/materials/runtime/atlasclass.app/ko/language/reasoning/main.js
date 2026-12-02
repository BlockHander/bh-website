// Chapter 3: reasoning and organization, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'path': { const k = Math.min(Math.floor(M.walkAt(M.U(s, 'path'))), M.STEPS - 1), kind = M.PATH[k]; return `${M.STEPS}단계 중 ${k + 1}단계: ${kind === 'e' ? 'evidence' : kind === 'c' ? "주장 하나" : "논지"}
주장 ${M.CLAIMS}개, 논지 하나`; }
      case 'twoways': return "위: 논지가 먼저, 그다음 이유들\n아래: 이유들이 논지에 이름";
      case 'commentary': { const p = M.comU(M.U(s, 'commentary')); return `해설: 널빤지 ${M.PLANKS}개 중 ${Math.round(M.PLANKS * p.build)}개
${p.climb >= 1 ? "독자가 주장에 이름" : "요약은 제자리를 돌고 머묾"}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 ? "빠진 단계를 말로 쓰면:\nwhat helped once will always help" : `${M.GAP.stones}단계 중 ${M.GAP.missing + 1}단계: 빠짐
독자가 더 나아갈 수 없음`; }
      case 'levels': { const l = M.LEVELS[M.part(s, 'levels', 3).k]; return `${l.name.toLowerCase()}:\n${l.text}`; }
      case 'threads': return `문장 ${M.FREEDOMS.length}개, 틀은 하나
되풀이됨: “… in the world”`;
      case 'bridges': { const t = M.TRANS[M.transAt(s).k]; return `${t.name.toLowerCase()}: ${t.words.slice(0, 3).join(', ')}\n${t.rel}`; }
      case 'shelf': return `전개 방식 ${M.METHODS.length}가지
CED가 꼽은 것은 ${M.METHODS.filter(m => m.core).length}가지(REO-1.H)`;
      case 'induct': { const p = M.indU(M.U(s, 'induct')); return p.a3 > 0.5 ? "연역: 법칙 → 이 사과\n“I will not have that apple”" : `귀납: 사례 ${M.APPLES.tried}개 → 법칙
“${M.APPLES.law}”`; }
      case 'arrange': return M.arrW(M.U(s, 'arrange')) < 0.5 ? `chronological\n${M.FLOOD.map(f => f.year).join(' → ')}` : `중요도 순서
가장 강한 것이 마지막`;
      case 'insert': { const p = M.insU(M.U(s, 'insert')); return p.move > 0.5 ? `문장 ${M.DRAFT.right} 뒤: 알맞음
앞 문장을 설명함` : `문장 ${M.DRAFT.wrong} 뒤?
설명할 것이 없음`; }
    }
    return '';
  },
});
