// Chapter 5 of AP European History: Conflict, crisis and reaction, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const yr = y => Math.floor(y);
const K = { brit: "イギリス", fr: 'France', dutch: "オランダ" };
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
      if (page.look.nap && M.marchOn(y)) return `${yr(y)}:ロシアの大陸軍
約${Math.round(M.marchMen(y) / 1000)},000人(ミナール)`;
      return `${yr(y)}${e ? `\n${e.text}` : ''}`;
    }
    case 'estates': {
      const [a, b, t] = M.ESTATES, p = M.estPhase(c);
      return { people: `フランスの人口:ポーン1つが半パーセント
聖職者${a.pop}% · 貴族${b.pop}% · 第三身分${t.pop}%`, land: `所有する土地(推計)
聖職者約${a.land}% · 貴族約${b.land}% · その他約${t.land}%`,
        seat: `全国三部会、1789年5月
約${a.deputies} · ${b.deputies} · ${t.deputies}人の代表`, order: "身分ごとの投票:各身分に1票\n特権身分2票、第三身分1票",
        assembly: "1789年6月17日:国民議会\n第三身分に、多くの聖職者が加わる", back: ' ' }[p];
    }
    case 'globe': {
      const y = M.globeYear(c);
      if (page.look.rival) { const r = M.rivalNow(y); return `${yr(y)}${r ? `\n${r.name}, ${yr(r.y)}\n${r.text}` : ''}`; }
      const r = M.overNow(y); return `${yr(y)}${r ? `\n${yr(r.y)}: ${r.o.name} → ${r.k ? K[r.k] : 'lost'}` : ''}`;
    }
    case 'terror': { const y = M.terrorYear(c), e = M.revNow(y), p = M.phaseAt(y); return `${yr(y)}${p ? `\n${p.name}` : ''}${e ? `\n${e.text}` : ''}`; }
    case 'debate': { const y = M.debYear(c), b = M.debNow(y); return `${yr(y)}${b ? `\n${b.who}, ${b.title} (${yr(b.y)})\n${b.side ? 'for' : 'against'}: ${b.idea}` : ''}`; }
    case 'vienna': { const g = M.vienNow(c); return g ? `${g.who}\n${g.what}` : "ウィーン会議、1814〜1815年"; }
    case 'roman': return "理性:整形式庭園\n感情:崇高、廃墟、リヴァイヴァル";
    case 'long': { const y = M.longYear(c), e = M.longNow(y); return `${yr(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
