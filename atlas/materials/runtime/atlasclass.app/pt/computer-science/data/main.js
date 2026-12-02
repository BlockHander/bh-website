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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `binário ${M.toBin(c.v, 8)}
decimal ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} lido como ${M.READS[a.k]}
${[M.BYTE.v, M.BYTE.char, `cinza ${M.BYTE.v} de 255`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
soma até agora ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
restante ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n bits: 2ⁿ padrões
4 bits: ${M.VALUES(4)}   8 bits: ${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `contador de 4 bits ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} armazenado como ${M.stored(x).toFixed(3)}`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} amostras × ${P.b} bits
= ${P.total} bits`; }
      case 'rle': return `${M.RLE.before} bytes → ${M.RLE.after} bytes
sem perdas: decodificado exatamente`;
      case 'lossy': return `${M.LOSSY.v.length} bytes → ${M.LOSSY.kept.length} bytes
com perdas: ${M.LOSSY.changed} pixels alterados`;
      case 'corr': return `${M.corrAt(M.U(s, 'corr')).k} de ${M.CORR.n} dias
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `etiquetas: ${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
pixels alterados 0`;
      case 'clean': return `${M.CLEAN.before} grafias → ${M.CLEAN.after} cidades
${M.CLEAN.flagged} linhas sinalizadas`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `respostas ${n}: ${n ? pc(M.biasShare(n)) : '—'} vermelhas
população ${pc(M.BIAS.pop)} vermelhas`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
positivos [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `total ${a.total}
maior ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
