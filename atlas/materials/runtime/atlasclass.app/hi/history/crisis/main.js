// Chapter 5 of AP European History: Conflict, crisis and reaction, c. 1648–1815, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const yr = y => Math.floor(y);
const K = { brit: "ब्रिटेन", fr: 'France', dutch: "डच" };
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
      if (page.look.nap && M.marchOn(y)) return `${yr(y)}: रूस में ग्रांद आर्मे
लगभग ${Math.round(M.marchMen(y) / 1000)},000 पुरुष (मिनार्ड)`;
      return `${yr(y)}${e ? `\n${e.text}` : ''}`;
    }
    case 'estates': {
      const [a, b, t] = M.ESTATES, p = M.estPhase(c);
      return { people: `फ़्रांस के लोग: हर आधे प्रतिशत पर एक प्यादा
पादरी ${a.pop}% · कुलीन ${b.pop}% · तृतीय एस्टेट ${t.pop}%`, land: `स्वामित्व वाली भूमि (अनुमान)
पादरी ~${a.land}% · कुलीन ~${b.land}% · शेष ~${t.land}%`,
        seat: `एस्टेट्स-जनरल, मई 1789
लगभग ${a.deputies} · ${b.deputies} · ${t.deputies} प्रतिनिधि`, order: "आदेश के अनुसार मतदान: हर एस्टेट का एक मत\nविशेषाधिकार प्राप्त 2, तृतीय एस्टेट 1",
        assembly: "17 जून 1789: राष्ट्रीय सभा\nतृतीय एस्टेट, जिसमें अनेक पादरी शामिल हुए", back: ' ' }[p];
    }
    case 'globe': {
      const y = M.globeYear(c);
      if (page.look.rival) { const r = M.rivalNow(y); return `${yr(y)}${r ? `\n${r.name}, ${yr(r.y)}\n${r.text}` : ''}`; }
      const r = M.overNow(y); return `${yr(y)}${r ? `\n${yr(r.y)}: ${r.o.name} → ${r.k ? K[r.k] : 'lost'}` : ''}`;
    }
    case 'terror': { const y = M.terrorYear(c), e = M.revNow(y), p = M.phaseAt(y); return `${yr(y)}${p ? `\n${p.name}` : ''}${e ? `\n${e.text}` : ''}`; }
    case 'debate': { const y = M.debYear(c), b = M.debNow(y); return `${yr(y)}${b ? `\n${b.who}, ${b.title} (${yr(b.y)})\n${b.side ? 'for' : 'against'}: ${b.idea}` : ''}`; }
    case 'vienna': { const g = M.vienNow(c); return g ? `${g.who}\n${g.what}` : "वियना कांग्रेस, 1814–1815"; }
    case 'roman': return "तर्क: औपचारिक उद्यान\nभावना: उदात्त, खंडहर, पुनरुत्थान";
    case 'long': { const y = M.longYear(c), e = M.longNow(y); return `${yr(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
    default: return '';
  }
}
