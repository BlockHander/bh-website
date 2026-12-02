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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `binary ${M.toBin(c.v, 8)}\ndecimal ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} read as a ${M.READS[a.k]}\n${[M.BYTE.v, M.BYTE.char, `gray ${M.BYTE.v} of 255`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}\nsum so far ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}\nremaining ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n bits: 2ⁿ patterns\n4 bits: ${M.VALUES(4)}   8 bits: ${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `4-bit counter ${M.toBin(r.v, 4)} = ${r.v}\n${x.toFixed(3)} stored as ${M.stored(x).toFixed(3)}`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} samples × ${P.b} bits\n= ${P.total} bits`; }
      case 'rle': return `${M.RLE.before} bytes → ${M.RLE.after} bytes\nlossless: decoded exactly`;
      case 'lossy': return `${M.LOSSY.v.length} bytes → ${M.LOSSY.kept.length} bytes\nlossy: ${M.LOSSY.changed} pixels changed`;
      case 'corr': return `${M.corrAt(M.U(s, 'corr')).k} of ${M.CORR.n} days\nr = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `tags: ${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}\npixels changed 0`;
      case 'clean': return `${M.CLEAN.before} spellings → ${M.CLEAN.after} cities\n${M.CLEAN.flagged} rows flagged`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `answers ${n}: ${n ? pc(M.biasShare(n)) : '—'} red\npopulation ${pc(M.BIAS.pop)} red`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}\npositives [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `total ${a.total}\nmost ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
