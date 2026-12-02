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
      case 'map': { const p = M.STOPS[M.stopNow(M.U(s, 'map'))]; return `der Rhein · ${M.COUNTRIES}개 나라
${p.de}: ${p.en}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'bike': { const r = M.SHARE.find(x => !x.route); return `노선이 있는 곳: 비율이 두 배 넘게 늘었음
${r.area}, 노선 없음: ${r.before}% → ${r.after}%`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `차트와 이어진 주장 ${M.LINKS.length}개 중 ${n}개
두 자료, 하나의 결론`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `Trockenheit = ${M.CONTEXT.en}
${M.CONTEXT.parts.join(' + ')}` : "모르는 단어\n주변의 단어를 읽기"; }
      case 'real': return M.realU(M.U(s, 'real')).go > 0.5 ? `${M.REAL.de}
wenn: 동사 끝 · 주절: 동사 첫째` : `${M.REAL.plainDe}
평범한 두 절`;
      case 'hypo': { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return h ? `${M.HYPO.hypoDe}
가정: 지금은 그렇지 않음` : `${M.HYPO.realDe}
실제: 일어날 수 있음`; }
      case 'gen': { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return `${g.prep} ${g.gen.join(' ')}\n${g.en} · ${g.g}`; }
      case 'conn': { const p = M.connU(M.U(s, 'conn')), r = p.b > 0.5 ? 1 : 0, c = M.CONN[r], on = (r ? p.b : p.a) > 0.5 && p.back < 0.5; return `${on ? c.bDe : c.aDe}\n${on ? c.rule : `${c.from}: 어순은 그대로`}`; }
      case 'sources': return `${M.SOURCES.length} 자료: Hörtext, Artikel, Infografik
2점을 받으려면 셋 모두 사용하세요`;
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
