// Chapter 6 of US history: the Gilded Age (Period 6, 1865–1898), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld, LIVE } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`, k = n => M.thousands(n);
const yr = y => `${Math.floor(y + 1e-3)}`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: ['west'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, still: reduced }),
  readout(s, page) {
    const T = key => M.T(s, key);
    switch (page.scene) {
      case 'rail': { const y = M.railYear(T('rail')); return `${yr(y)} · लगभग ${k(Math.round(M.trackAt(y) / 1000) * 1000)} मील रेलवे`; }
      case 'west': { const y = M.railYear(T('rail')); return `${yr(y)} · ${k(Math.round(M.trackAt(y) / 1000) * 1000)} मील रेलवे
पशुधन उत्तर में रेल-टर्मिनलों तक · खदानें और तेज़ी से बसे क़स्बे`; }
      case 'bison': { const y = M.bisonYear(T('bison')), d = M.dawesYear(T('bison')), L = LIVE.bison ? LIVE.bison() : null;
        const herd = y < 1830 ? "30–60 मिलियन (अनुमान)" : y >= M.BISON.y1 ? `लगभग 1,000 (${M.BISON.y1} की गिनती)` : "घटते हुए (गिने नहीं गए)";
        return `बाइसन, ${yr(y)}: ${herd}
आवंटन, ${yr(d)}: आरक्षित क्षेत्र का ${pct(M.dawesKeep(T('bison')))} अब भी भारतीयों के हाथ में${L ? ` (${L.total} में से ${L.left} भूखंड)` : ''}`; }
      case 'south': { const u = M.cropU(T('south')); const st = u < 0.28 ? "कपास उग रही है" : u < 0.5 ? `चुनी गई: ${M.CROP.bales} गाँठें` : u < 0.65 ? `${M.CROP.bales * M.CROP.owner} गाँठें ज़मींदार को (आधी)` : u < 0.86 ? `${M.CROP.lien} गाँठें गिरवी के लिए व्यापारी को` : "कुछ नहीं बचा: क़र्ज़ आगे बढ़ जाता है";
        return `${st}
लुइज़ियाना: ${k(M.LA_REG[0][1])} अश्वेत मतदाता (${M.LA_REG[0][0]}) → ${k(M.LA_REG[1][1])} (${M.LA_REG[1][0]})`; }
      case 'steel': return `${M.bessStep(T('steel'))}
अमेरिकी इस्पात: ${(M.STEEL[0][1] / 1e6).toFixed(2)} → ${(M.STEEL[3][1] / 1e6).toFixed(2)} मिलियन टन, ${M.STEEL[0][0]}–${M.STEEL[3][0]}`;
      case 'trust': { const y = M.stdYear(T('trust')); return `${yr(y)}: स्टैंडर्ड ऑयल अमेरिका के लगभग ${pct(M.stdShare(y))} तेल का शोधन करता है
कार्नेगी: अयस्क से पटरियों तक एक ही मालिक`; }
      case 'labor': { const y = M.laborYear(T('labor')), st = M.latest(M.STRIKES, y); return `${yr(y)}${st && y < st.y + 2.2 ? ` · ${st.name}: ${st.why}\n${st.end}` : ''}`; }
      case 'immig': { const d = Math.min(4, Math.floor(M.immD(T('immig')))); return `${M.DECADES[d]}: ${k(M.IMM.total[d])} आप्रवासी
पुराने ${k(M.oldN(d))} · नए ${k(M.newN(d))}`; }
      case 'chinese': { const d = M.chnDecade(T('chinese')); return `${M.CHN_DEC[d]}: चीन से ${k(M.CHN[d])} · जापान से ${k(M.JPN[d])}
एक्सक्लूज़न एक्ट ${M.EXCL.y}; हल हाउस ${M.HULL}`; }
      case 'city': return `${M.cityStep(T('city'))}
कॉलेज के विद्यार्थी: ${k(M.COLLEGE[0][1])} (${M.COLLEGE[0][0]}) → ${k(M.COLLEGE[1][1])} (${M.COLLEGE[1][0]})`;
      case 'tenement': return `निवासी: ${M.tenN(T('tenement'))} (${M.TEN.floors} मंज़िलें × ${M.TEN.apts} फ़्लैट)
रीस, ${M.RIIS.y}: न्यूयॉर्क के तीन-चौथाई लोग चॉलों में रहते हैं`;
      case 'world': { const y = M.govYear(T('world')), e = M.latest(M.GOV, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      case 'vote': { const v = LIVE.vote ? LIVE.vote() : { ev: { B: 0, M: 0 }, oz: 0 }; return `इलेक्टोरल वोट: Bryan ${Math.round(v.ev.B)} · McKinley ${Math.round(v.ev.M)} (जीतने के लिए 224)
1 औंस सोना बनाम ${v.oz} औंस चाँदी: संतुलन ${Math.round(M.MARKET_RATIO)} के पास बनता है, ${M.MINT_RATIO} पर नहीं`; }
      case 'time': { const y = M.tlYear(T('time')), e = M.latest(M.EVENTS, y); return `${yr(y)}${e ? ` · ${e.what}` : ''}`; }
      default: return '';
    }
  },
});
