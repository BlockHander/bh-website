// Chapter 5 of AP European History: Conflict, crisis and reaction, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const yr = y => Math.floor(y);
const K = { brit: "Anh", fr: 'France', dutch: "người Hà Lan" };
// long lines wrap at about 46 characters, so the readout stays clear of the hint in the other corner
const wrap = t => t.split('\n').map(l => { const out = []; let cur = ''; for (const w of l.split(' ')) { if (cur && (cur + ' ' + w).length > 46) { out.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w; } out.push(cur); return out.join('\n'); }).join('\n');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['nap', 'trade', 'rival'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // every run is 30 s: 0.53 of each, mid-retreat from Moscow
  readout(st, page) { return wrap(readout(st, page)); },
});

function readout({ c }, page) {
  switch (page.scene) {
    case 'empire': {
      const y = M.empYear(c), e = M.empEvent(y);
      if (page.look.nap && M.marchOn(y)) return `${yr(y)}: Grande Armée ở Nga
khoảng ${Math.round(M.marchMen(y) / 1000)},000 người (Minard)`;
      return `${yr(y)}${e ? `\n${e.text}` : ''}`;
    }
    case 'estates': {
      const [a, b, t] = M.ESTATES, p = M.estPhase(c);
      return { people: `Dân chúng nước Pháp: mỗi quân tốt là nửa phần trăm
giáo sĩ ${a.pop}% · quý tộc ${b.pop}% · Đẳng cấp thứ ba ${t.pop}%`, land: `đất đai sở hữu (ước tính)
giáo sĩ ~${a.land}% · quý tộc ~${b.land}% · phần còn lại ~${t.land}%`,
        seat: `Hội nghị Các đẳng cấp, tháng 5 năm 1789
khoảng ${a.deputies} · ${b.deputies} · ${t.deputies} đại biểu`, order: "bỏ phiếu theo đẳng cấp: mỗi đẳng cấp một phiếu\ncác đẳng cấp đặc quyền 2, Đẳng cấp thứ ba 1",
        assembly: "ngày 17 tháng 6 năm 1789: Quốc hội\nĐẳng cấp thứ ba, cùng nhiều giáo sĩ", back: ' ' }[p];
    }
    case 'globe': {
      const y = M.globeYear(c);
      if (page.look.rival) { const r = M.rivalNow(y); return `${yr(y)}${r ? `\n${r.name}, ${yr(r.y)}\n${r.text}` : ''}`; }
      const r = M.overNow(y); return `${yr(y)}${r ? `\n${yr(r.y)}: ${r.o.name} → ${r.k ? K[r.k] : 'lost'}` : ''}`;
    }
    case 'terror': { const y = M.terrorYear(c), e = M.revNow(y), p = M.phaseAt(y); return `${yr(y)}${p ? `\n${p.name}` : ''}${e ? `\n${e.text}` : ''}`; }
    case 'debate': { const y = M.debYear(c), b = M.debNow(y); return `${yr(y)}${b ? `\n${b.who}, ${b.title} (${yr(b.y)})\n${b.side ? 'for' : 'against'}: ${b.idea}` : ''}`; }
    case 'vienna': { const g = M.vienNow(c); return g ? `${g.who}\n${g.what}` : "Đại hội Wien, 1814–1815"; }
    case 'roman': return "lý trí: khu vườn hình học\ncảm xúc: cái hùng vĩ, tàn tích, sự phục hưng";
    case 'long': { const y = M.longYear(c), e = M.longNow(y); return `${yr(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
