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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `2進数 ${M.toBin(c.v, 8)}
10進数 ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} を${M.READS[a.k]}として読むと
${[M.BYTE.v, M.BYTE.char, `灰色 ${M.BYTE.v}（255段階中）`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
ここまでの合計 ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
残り ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `nビット：2ⁿ通り
4ビット：${M.VALUES(4)}   8ビット：${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `4ビットのカウンタ ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} は ${M.stored(x).toFixed(3)} として保存される`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n}個の標本 × ${P.b}ビット
= ${P.total}ビット`; }
      case 'rle': return `${M.RLE.before}バイト → ${M.RLE.after}バイト
可逆：正確に復元`;
      case 'lossy': return `${M.LOSSY.v.length}バイト → ${M.LOSSY.kept.length}バイト
非可逆：${M.LOSSY.changed}個の画素が変化`;
      case 'corr': return `${M.CORR.n}日中${M.corrAt(M.U(s, 'corr')).k}日
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `タグ：${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
変化した画素 0`;
      case 'clean': return `${M.CLEAN.before}通りの表記 → ${M.CLEAN.after}都市
${M.CLEAN.flagged}行に印`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `回答 ${n}：赤 ${n ? pc(M.biasShare(n)) : '—'}
全体 ${pc(M.BIAS.pop)} が赤`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
positives [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `total ${a.total}
most ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
