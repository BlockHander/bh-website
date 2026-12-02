// Chapter 4 of US history: the early republic, 1800–1848, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => Math.round(x).toLocaleString('en-US');
const C = (s, k) => s.still ? M.STILL[k] : s.c;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: ['lc', 'mo', 'war'],
  buildWorld,
  // each scene keeps its own still moment for reduced motion (model.js STILL)
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(C(s, 'cover')); return `${Math.floor(y)}   ${M.statesIn(y)} bang
mới nhất: ${M.lastAcq(y).name}`; }
      case 'lc': return M.lcStep(C(s, 'lc'));
      case 'mo': { const c = M.moCount(C(s, 'mo')); return `${M.moStep(C(s, 'mo'))}
bang tự do ${c.free} · bang nô lệ ${c.slave}`; }
      case 'war': { const y = M.warYear(C(s, 'war')), b = M.BATTLES.filter(r => r[0] <= y).pop(); return `${M.fmtMonth(y)}\n${b ? b[1] : "tuyên chiến tháng 6 năm 1812"}`; }
      case 'east': { const y = M.eastYear(C(s, 'east')), t = M.TRAVEL.filter(r => r[0] <= Math.max(y, 1800)).pop(); return `${Math.floor(y)}   đường sắt: ${y < 1830 ? 0 : n(M.lerpSeries(M.RAIL, Math.min(y, 1850)))} dặm
New York → Chicago, ${t[0]}: ${t[1].Chicago} ngày`; }
      case 'mill': return `${M.millStep(C(s, 'mill'))}   tuần làm việc ≈ ${M.MILL.hours} giờ`;
      case 'vote': { const t = M.turnNow(C(s, 'vote')); return `${M.voteStep(C(s, 'vote'))}
tỉ lệ đi bầu ${t[0]}: ${t[1]}%`; }
      case 'removal': { const y = M.remYear(C(s, 'removal')), on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return `${Math.floor(y)}   ${on.length ? 'removed: ' + on.join(', ') : ''}`; }
      case 'culture': { const y = M.cultYear(C(s, 'culture')), w = M.WORKS.filter(r => r[0] <= y).pop(); return `${Math.floor(y)}   ${w ? `${w[1]}, ${w[2]}` : ''}`; }
      case 'revival': return `Giám lý: ${M.REVIVAL.meth0}% số tín đồ (1776) → ${M.REVIVAL.meth1}% (1850)`;
      case 'reform': { const y = M.refYear(C(s, 'reform')), r = M.REFORMS.filter(q => q[0] <= y).pop(); return `${Math.floor(y)}   ${M.alcohol(y).toFixed(1)} gallon rượu mỗi người lớn
${r ? `${r[1]}, ${r[0]}` : ''}`; }
      case 'black': { const r = M.at(M.CENSUS, M.blackYear(C(s, 'black'))); return `điều tra dân số năm ${r[0]}
nô lệ ${n(r[2])}   người tự do ${n(r[1])}`; }
      case 'south': { const y = M.southYear(C(s, 'south')); return `${Math.floor(y)}   bông ${n(M.lerpSeries(M.COTTON, y) * 1000)} kiện
nô lệ ${n(M.lerpSeries(M.CENSUS, y, 2))}`; }
      case 'cause': { const y = M.causeYear(C(s, 'cause')), r = M.CHAINS.filter(q => q[2] <= y).pop(); return `${Math.floor(y)}${r ? `   ${r[1]} → ${r[3]}` : ''}`; }
      default: return '';
    }
  },
});
