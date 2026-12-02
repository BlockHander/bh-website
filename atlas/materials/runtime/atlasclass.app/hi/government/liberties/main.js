// Chapter 3: civil liberties and civil rights, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'bill': { const b = M.billAt(M.clk(s, 'bill')), a = M.AMEND[b.k]; return `संशोधन ${a[0]}: ${a[1].toLowerCase()}
अनुसमर्थन ${M.RATIFIED}`; }
      case 'relig': { const r = M.RELIG[M.relAt(M.clk(s, 'relig')).k]; return `${r.name}, ${r.year}\n${r.out}`; }
      case 'gate': return `Tinker v. Des Moines, ${M.TINKER.year}, ${M.TINKER.vote}
बाँह-पट्टियाँ ${M.TINKER.n} में से ${M.TINKER.bands.length}: कोई महत्वपूर्ण व्यवधान नहीं`;
      case 'tests': { const v = M.testYear(M.clk(s, 'tests')), r = M.testR(v); return `${y(v)}: ${M.testName(v)}
दंडनीय: भाषण के ${M.PEGS.length} प्रकारों में से ${M.PEGS.filter(p => p.r < r).length}`; }
      case 'press': { const p = M.pressPhase(M.clk(s, 'press')); return `${M.PRESS.dates[p]}\n${["टाइम्स प्रकाशित करता है", "अदालत इसे रोकने का आदेश देती है", `Supreme Court, ${M.PRESS.vote}: प्रकाशन फिर शुरू`][p]}`; }
      case 'guns': { const v = M.gunYear(M.clk(s, 'guns')), k = M.gunCase(v); return `${y(v)}${k ? `   ${k.name}, ${k.year}, ${k.vote}` : ''}\n${k ? k.what : "Heller से पहले: किसी व्यक्तिगत अधिकार पर Supreme Court का कोई निर्णय नहीं"}`; }
      case 'balance': { const b = M.balAt(M.clk(s, 'balance')), k = M.BAL[b.k]; return `${k.name}, ${k.year}
${k.t}: ${k.w} प्रबल होता है`; }
      case 'incorp': { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return `${y(v)}   दिखाए गए ${M.INC.length} में से ${M.incCount(v)} समाविष्ट
${l ? `नवीनतम: ${l.right}, ${l.kase} (${l.year})` : "Bill of Rights केवल राष्ट्रीय सरकार को बाँधता है"}`; }
      case 'accused': { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return `${st.at}: संशोधन ${st.am}
${st.what}`; }
      case 'privacy': { const v = M.privYear(M.clk(s, 'privacy')), k = M.PRIV.filter(p => p.year <= v).at(-1); return `${y(v)}${k ? `   ${k.name}, ${k.year}` : ''}\n${k ? k.t : "Griswold से पहले: निजता के किसी अधिकार की मान्यता नहीं"}`; }
      case 'brown': { const b = M.brownAt(M.clk(s, 'brown')); return b.wall < 0.5 ? `Plessy v. Ferguson, ${M.BROWN.plessy}: “पृथक् पर समान”
पृथक् विद्यालयों की अनुमति` : `Brown v. Board of Education, ${M.BROWN.year}, ${M.BROWN.vote}
पृथक् विद्यालय स्वभावतः असमान हैं`; }
      case 'chain': { const c = M.chainAt(M.clk(s, 'chain')), e = M.CHAIN[c.k]; return `${e.move} → ${e.law}\n${e.court}`; }
      case 'long': { const v = M.longYear(M.clk(s, 'long')), e = M.LONG.filter(q => q.year <= v).at(-1); return `${y(v)}\n${e ? `नवीनतम: ${e.t}, ${e.year}` : ''}`; }
      case 'districts': { const u = M.distU(M.clk(s, 'districts')); return `${u < 0.5 ? "सुसंगठित ज़िला" : "नस्ल के आधार पर बनाया गया ज़िला"}: ${pc(u < 0.5 ? M.SH_COMPACT : M.SH_SNAKE)} नीला
पूरा राज्य: ${pc(M.SH_ALL)} नीला (काल्पनिक)`; }
      case 'seats': { const a = M.seatsAt(M.clk(s, 'seats')); return `${a.year}\n${M.seatEra(a.year)}`; }
    }
    return '';
  },
});
