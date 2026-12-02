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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `二進位 ${M.toBin(c.v, 8)}
十進位 ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} 讀成 ${M.READS[a.k]}
${[M.BYTE.v, M.BYTE.char, `灰階 ${M.BYTE.v}（最大 255）`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
目前總和 ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
剩餘 ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n 位元：2ⁿ 種型樣
4 位元：${M.VALUES(4)}   8 位元：${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `4 位元計數器 ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} 存成 ${M.stored(x).toFixed(3)}`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} 個樣本 × ${P.b} 位元
= ${P.total} 位元`; }
      case 'rle': return `${M.RLE.before} 位元組 → ${M.RLE.after} 位元組
無損：完全還原`;
      case 'lossy': return `${M.LOSSY.v.length} 位元組 → ${M.LOSSY.kept.length} 位元組
有損：${M.LOSSY.changed} 個像素改變`;
      case 'corr': return `${M.corrAt(M.U(s, 'corr')).k} / ${M.CORR.n} 天
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `標籤：${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
改變的像素 0`;
      case 'clean': return `${M.CLEAN.before} 種拼法 → ${M.CLEAN.after} 個城市
${M.CLEAN.flagged} 列被標記`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `${n} 份回答：${n ? pc(M.biasShare(n)) : '—'} 為紅
母體 ${pc(M.BIAS.pop)} 為紅`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
positives [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `total ${a.total}
most ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
