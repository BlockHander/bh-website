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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `बाइनरी ${M.toBin(c.v, 8)}
दशमलव ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} को ${M.READS[a.k]} के रूप में पढ़ा गया
${[M.BYTE.v, M.BYTE.char, `ग्रे ${M.BYTE.v} / 255`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
अब तक का योग ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
शेष ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n बिट: 2ⁿ पैटर्न
4 बिट: ${M.VALUES(4)}   8 बिट: ${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `4-बिट काउंटर ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} का भंडारण ${M.stored(x).toFixed(3)} के रूप में`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} सैंपल × ${P.b} बिट
= ${P.total} बिट`; }
      case 'rle': return `${M.RLE.before} बाइट → ${M.RLE.after} बाइट
लॉसलेस: ठीक वैसा ही डिकोड`;
      case 'lossy': return `${M.LOSSY.v.length} बाइट → ${M.LOSSY.kept.length} बाइट
लॉसी: ${M.LOSSY.changed} पिक्सेल बदले`;
      case 'corr': return `${M.CORR.n} में से ${M.corrAt(M.U(s, 'corr')).k} दिन
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `टैग: ${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
बदले पिक्सेल 0`;
      case 'clean': return `${M.CLEAN.before} वर्तनियाँ → ${M.CLEAN.after} शहर
${M.CLEAN.flagged} पंक्तियाँ चिह्नित`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `उत्तर ${n}: ${n ? pc(M.biasShare(n)) : '—'} लाल
जनसंख्या ${pc(M.BIAS.pop)} लाल`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
धनात्मक [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `कुल ${a.total}
सबसे अधिक ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
