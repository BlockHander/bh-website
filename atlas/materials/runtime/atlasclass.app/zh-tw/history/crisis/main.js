// Chapter 5 of AP European History: Conflict, crisis and reaction, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const yr = y => Math.floor(y);
const K = { brit: "英國", fr: 'France', dutch: "荷蘭" };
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
      if (page.look.nap && M.marchOn(y)) return `${yr(y)}：大軍團在俄羅斯
約 ${Math.round(M.marchMen(y) / 1000)},000 人（米納爾）`;
      return `${yr(y)}${e ? `\n${e.text}` : ''}`;
    }
    case 'estates': {
      const [a, b, t] = M.ESTATES, p = M.estPhase(c);
      return { people: `法國的人民：每半個百分點一枚棋子
教士 ${a.pop}% · 貴族 ${b.pop}% · 第三等級 ${t.pop}%`, land: `擁有的土地（估計）
教士 約 ${a.land}% · 貴族 約 ${b.land}% · 其餘 約 ${t.land}%`,
        seat: `三級會議，1789 年 5 月
約 ${a.deputies} · ${b.deputies} · ${t.deputies} 名代表`, order: "按等級投票：每個等級一票\n特權階級 2，第三等級 1",
        assembly: "1789 年 6 月 17 日：國民議會\n第三等級，加上許多教士", back: ' ' }[p];
    }
    case 'globe': {
      const y = M.globeYear(c);
      if (page.look.rival) { const r = M.rivalNow(y); return `${yr(y)}${r ? `\n${r.name}, ${yr(r.y)}\n${r.text}` : ''}`; }
      const r = M.overNow(y); return `${yr(y)}${r ? `\n${yr(r.y)}: ${r.o.name} → ${r.k ? K[r.k] : 'lost'}` : ''}`;
    }
    case 'terror': { const y = M.terrorYear(c), e = M.revNow(y), p = M.phaseAt(y); return `${yr(y)}${p ? `\n${p.name}` : ''}${e ? `\n${e.text}` : ''}`; }
    case 'debate': { const y = M.debYear(c), b = M.debNow(y); return `${yr(y)}${b ? `\n${b.who}, ${b.title} (${yr(b.y)})\n${b.side ? 'for' : 'against'}: ${b.idea}` : ''}`; }
    case 'vienna': { const g = M.vienNow(c); return g ? `${g.who}\n${g.what}` : "維也納會議，1814–1815 年"; }
    case 'roman': return "理性：規整的花園\n感受：崇高、廢墟、復興";
    case 'long': { const y = M.longYear(c), e = M.longNow(y); return `${yr(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
