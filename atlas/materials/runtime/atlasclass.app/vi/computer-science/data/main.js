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
      case 'count': { const c = M.countAt(M.U(s, 'count')); return `nhị phân ${M.toBin(c.v, 8)}
thập phân ${c.v}`; }
      case 'abstr': { const a = M.abstrAt(M.U(s, 'abstr')); return `${M.BYTE.bits} đọc như một ${M.READS[a.k]}
${[M.BYTE.v, M.BYTE.char, `xám ${M.BYTE.v} trên 255`][a.k]}`; }
      case 'b2d': { const c = M.scanAt(M.U(s, 'b2d')); return `${M.B2D.bits}
tổng cho tới giờ ${M.b2dSum(c.i, c.p)}`; }
      case 'd2b': { const c = M.scanAt(M.U(s, 'd2b')); return `${M.D2B.v} → ${M.D2B.bits}
còn lại ${M.d2bRem(c.i, c.p)}`; }
      case 'double': return `n bit: 2ⁿ mẫu
4 bit: ${M.VALUES(4)}   8 bit: ${M.VALUES(8)}`;
      case 'limits': { const u = M.U(s, 'limits'), r = M.regAt(u), x = M.fracX(u); return `bộ đếm 4 bit ${M.toBin(r.v, 4)} = ${r.v}
${x.toFixed(3)} được lưu thành ${M.stored(x).toFixed(3)}`; }
      case 'sample': { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return `${P.n} mẫu × ${P.b} bit
= ${P.total} bit`; }
      case 'rle': return `${M.RLE.before} byte → ${M.RLE.after} byte
không mất dữ liệu: giải mã chính xác`;
      case 'lossy': return `${M.LOSSY.v.length} byte → ${M.LOSSY.kept.length} byte
mất dữ liệu: ${M.LOSSY.changed} điểm ảnh bị đổi`;
      case 'corr': return `${M.corrAt(M.U(s, 'corr')).k} trên ${M.CORR.n} ngày
r = ${M.CORR.r.toFixed(2)}`;
      case 'meta': return `thẻ: ${M.metaAt(M.U(s, 'meta')).edit < 0.5 ? M.META.tags0 : M.META.tags1}
điểm ảnh bị đổi 0`;
      case 'clean': return `${M.CLEAN.before} cách viết → ${M.CLEAN.after} thành phố
${M.CLEAN.flagged} hàng bị đánh dấu`;
      case 'bias': { const n = M.biasAt(M.U(s, 'bias')).n; return `số câu trả lời ${n}: ${n ? pc(M.biasShare(n)) : '—'} đỏ
dân số ${pc(M.BIAS.pop)} đỏ`; }
      case 'filter': { const a = M.filterAt(M.U(s, 'filter')); return `n = ${a.i >= 0 ? neg(M.FILTER.data[a.i]) : '—'}
positives [${M.FILTER.out.slice(0, a.n).join(', ')}]`; }
      case 'chart': { const a = M.chartAt(M.U(s, 'chart')); return `total ${a.total}
most ${a.line >= 1 || a.i >= 0 || a.bars > 0 ? M.CHART.weeks[a.best] : '—'}`; }
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/data.mjs
