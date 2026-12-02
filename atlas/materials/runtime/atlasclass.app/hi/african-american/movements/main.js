// Chapter 4 of AP African American Studies: Movements and Debates, 1940s–2000s, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const n = x => x.toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 24 : clock }),   // every run is 30 s: 0.8 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'world': { const y = M.worldYear(c), l = M.linkNow(y); return `${Math.round(y)} · 1950 से स्वतंत्र: ${M.independentBy(y)}${l ? `\n${l.y}: ${l.what}` : ''}`; }
      case 'war': return `VA ऋण, मिसिसिपी के 13 शहर, ${M.LOANS.year}: ${n(M.LOANS.total)} में से ${n(M.loansShown(c))}
अश्वेत सैनिकों को: ${M.LOANS.black}`;
      case 'brown': { const y = M.brownYear(c), e = M.lawAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'city': return "A “Best” · B “Still Desirable”\nC “Definitely Declining” · D “Hazardous”";
      case 'orgs': { const y = M.orgYear(c), r = M.REG.find(q => q.st === 'Miss.'); return `${Math.round(y)}
मिसिसिपी, अश्वेत पंजीकरण: ${r.before}% (1965) → ${r.after}% (1967)`; }
      case 'women': return `न्यूयॉर्क शहर का स्कूल बहिष्कार, ${M.WOMEN.boycott}
${n(M.WOMEN.boycotters)} में से ${n(M.boycottShown(c) * M.BOYCOTT_PER)} छात्र`;
      case 'songs': return M.callU(c) < 0.5 ? "आह्वान: नेता पद की पंक्ति गाता है" : "प्रत्युत्तर: समूह कोरस में जवाब देता है";
      case 'power': { const r = M.rowNow(c); return `${r.name}
नागरिक अधिकार: ${r.cr}
Black Power: ${r.bp}`; }
      case 'inter': return M.meet(c) > 0.95 ? "नस्ल × लिंग × वर्ग: जहाँ ये मिलते हैं" : "नस्ल, लिंग, वर्ग";
      case 'data': return `औसत पारिवारिक संपत्ति, ${M.WEALTH.y}: $${n(M.WEALTH.black)} (अश्वेत), $${n(M.WEALTH.white)} (श्वेत)
अश्वेत निर्वाचित अधिकारी: ~${n(M.OFFICIALS[0][1])} (${M.OFFICIALS[0][0]}) → ~${n(M.OFFICIALS[1][1])} (${M.OFFICIALS[1][0]})`;
      case 'culture': { const y = M.musicYear(c), g = M.GENRES.filter(q => q.y <= y).pop(); return `${Math.round(y)}${g ? `\nnewest: ${g.name}` : ''}`; }
      case 'future': { const y = M.futureYear(c), e = M.sciAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
