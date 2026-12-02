// Chapter 2: data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = v => `${Math.round(v * 100)}%`;
const neg = v => `${v}`.replace('-', '−');

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `이진수 ${M.toBin(c.v, 8)}
십진수 ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits}을(를) ${M.READS[a.k]}(으)로 읽음
${[M.BYTE.v, M.BYTE.char, `회색 ${M.BYTE.v} (255 중)`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
지금까지의 합 ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
남은 값 ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n비트: 2ⁿ가지 패턴
4비트: ${M.VALUES(4)}   8비트: ${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `4비트 카운터 ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)}은(는) ${M.stored(x).toFixed(3)}(으)로 저장됨`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `표본 ${P.n}개 × ${P.b}비트
= ${P.total}비트`; }
      case 'rle': return `${M.RLE.before}바이트 → ${M.RLE.after}바이트
무손실: 정확히 복원됨`;
      case 'lossy': return `${M.LOSSY.v.length}바이트 → ${M.LOSSY.kept.length}바이트
손실: 픽셀 ${M.LOSSY.changed}개가 바뀜`;
      case 'corr': return `${M.CORR.n}일 중 ${M.corrAt(M.U(s, 'corr')).k}일
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `태그: ${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
바뀐 픽셀 0`;
      case 'clean': return `${M.CLEAN.before}가지 표기 → 도시 ${M.CLEAN.after}곳
${M.CLEAN.flagged}개 행에 표시`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `응답 ${n}: 빨강 ${n ? pc(M.biasShare(n)) : '—'}
전체 모집단 빨강 ${pc(M.BIAS.pop)}`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
양수 [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `합계 ${a.total}
최댓값 ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
