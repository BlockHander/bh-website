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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `二进制 ${M.toBin(c.v, 8)}
十进制 ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} 读作${M.READS[a.k]}
${[M.BYTE.v, M.BYTE.char, `灰度 ${M.BYTE.v} / 255`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
目前的和 ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
剩余 ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n 位：2ⁿ 种模式
4 位：${M.VALUES(4)}   8 位：${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `4 位计数器 ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} 存为 ${M.stored(x).toFixed(3)}`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} 个样本 × ${P.b} 位
= ${P.total} 位`; }
      case 'rle': return `${M.RLE.before} 字节 → ${M.RLE.after} 字节
无损：精确解码`;
      case 'lossy': return `${M.LOSSY.v.length} 字节 → ${M.LOSSY.kept.length} 字节
有损：${M.LOSSY.changed} 个像素发生变化`;
      case 'corr': return `${M.CORR.n} 天中的 ${M.corrAt(M.U(s, 'corr')).k} 天
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `标签：${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
发生变化的像素 0`;
      case 'clean': return `${M.CLEAN.before} 种拼写 → ${M.CLEAN.after} 个城市
${M.CLEAN.flagged} 行被标记`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `回答 ${n}：红色 ${n ? pc(M.biasShare(n)) : '—'}
总体：红色 ${pc(M.BIAS.pop)}`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
positives [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `total ${a.total}
most ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
