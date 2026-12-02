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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `perduaan ${M.toBin(c.v, 8)}
perpuluhan ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} dibaca sebagai ${M.READS[a.k]}
${[M.BYTE.v, M.BYTE.char, `kelabu ${M.BYTE.v} daripada 255`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
jumlah setakat ini ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
baki ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n bit: 2ⁿ corak
4 bit: ${M.VALUES(4)}   8 bit: ${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `pembilang 4 bit ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} disimpan sebagai ${M.stored(x).toFixed(3)}`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} sampel × ${P.b} bit
= ${P.total} bit`; }
      case 'rle': return `${M.RLE.before} bait → ${M.RLE.after} bait
tanpa kehilangan: dinyahkod dengan tepat`;
      case 'lossy': return `${M.LOSSY.v.length} bait → ${M.LOSSY.kept.length} bait
dengan kehilangan: ${M.LOSSY.changed} piksel berubah`;
      case 'corr': return `${M.corrAt(M.U(s, 'corr')).k} daripada ${M.CORR.n} hari
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `teg: ${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
piksel berubah 0`;
      case 'clean': return `${M.CLEAN.before} ejaan → ${M.CLEAN.after} bandar
${M.CLEAN.flagged} baris ditandakan`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `jawapan ${n}: ${n ? pc(M.biasShare(n)) : '—'} merah
populasi ${pc(M.BIAS.pop)} merah`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
positif [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `jumlah ${a.total}
terbanyak ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
