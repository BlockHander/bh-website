// Chapter 5 of AP European History: Conflict, crisis and reaction, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const yr = y => Math.floor(y);
const K = { brit: "영국", fr: 'France', dutch: "네덜란드" };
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
      if (page.look.nap && M.marchOn(y)) return `${yr(y)}: 러시아의 대육군
약 ${Math.round(M.marchMen(y) / 1000)},000명 (Minard)`;
      return `${yr(y)}${e ? `\n${e.text}` : ''}`;
    }
    case 'estates': {
      const [a, b, t] = M.ESTATES, p = M.estPhase(c);
      return { people: `프랑스 사람들: 폰 하나가 반 퍼센트
성직자 ${a.pop}% · 귀족 ${b.pop}% · 제3신분 ${t.pop}%`, land: `소유한 땅(추정)
성직자 ~${a.land}% · 귀족 ~${b.land}% · 나머지 ~${t.land}%`,
        seat: `삼부회, 1789년 5월
약 ${a.deputies} · ${b.deputies} · ${t.deputies}명의 대표`, order: "신분별 투표: 신분마다 한 표\n특권층 2, 제3신분 1",
        assembly: "1789년 6월 17일: 국민의회\n제3신분과 합류한 많은 성직자", back: ' ' }[p];
    }
    case 'globe': {
      const y = M.globeYear(c);
      if (page.look.rival) { const r = M.rivalNow(y); return `${yr(y)}${r ? `\n${r.name}, ${yr(r.y)}\n${r.text}` : ''}`; }
      const r = M.overNow(y); return `${yr(y)}${r ? `\n${yr(r.y)}: ${r.o.name} → ${r.k ? K[r.k] : 'lost'}` : ''}`;
    }
    case 'terror': { const y = M.terrorYear(c), e = M.revNow(y), p = M.phaseAt(y); return `${yr(y)}${p ? `\n${p.name}` : ''}${e ? `\n${e.text}` : ''}`; }
    case 'debate': { const y = M.debYear(c), b = M.debNow(y); return `${yr(y)}${b ? `\n${b.who}, ${b.title} (${yr(b.y)})\n${b.side ? 'for' : 'against'}: ${b.idea}` : ''}`; }
    case 'vienna': { const g = M.vienNow(c); return g ? `${g.who}\n${g.what}` : "빈 회의, 1814–1815"; }
    case 'roman': return "이성: 정형 정원\n감정: 숭고, 폐허, 부흥";
    case 'long': { const y = M.longYear(c), e = M.longNow(y); return `${yr(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
