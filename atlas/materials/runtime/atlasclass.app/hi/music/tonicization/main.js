// Chapter 7: harmony and voice leading IV, secondary function (tonicization by applied dominants and leading-tone
// chords, and their part writing), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;
const nm = r => r.names.map(n => T.show(n + '4', false)).join(' ');
const plain = num => M.rn(num).replace(/<sup>(\d)<\/sup><sub>(\d)<\/sub>/g, '$1$2').replace(/<\/?su[pb]>/g, '');

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['lt'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const a = M.openAt(s), n = M.OPEN.nums[a.k]; return n ? `C मेजर: ${plain(n)}
${nm(T.roman(M.KEY, n))}` : "I IV V65/V V I\nबास: F, F♯, G"; }
      case 'tonic': return M.tonicAt(s).g > 0.5 ? `F → F♯: G टॉनिक की तरह सुनाई देता है
अब भी C मेजर में` : `C मेजर: कोई शार्प या फ्लैट नहीं
टॉनिक C`;
      case 'ladder': { const l = M.LADDER[M.ladderAt(s).k], lt = (page.look?.lt ?? 0) > 0.5, num = (lt ? 'viio7/' : 'V7/') + l.t; return `${plain(num)} → ${plain(l.t)}\n${nm(T.roman(M.KEY, num))} → ${nm(l.tgt)}`; }
      case 'modul': { const k = M.modulAt(s).k; return `${M.MODUL.modul.nums.length} का कॉर्ड ${Math.min(k + 1, M.MODUL.modul.nums.length)}
टॉनिकाइज़ेशन: G में कोई कैडेंस नहीं`; }
      case 'satb': return `C में V7/V → V
F♯ → G ऊपर · C → B नीचे`;
      case 'bass': return `सोप्रानो ♯4̂ → 5̂: F♯ → G
V/V → V का संकेत`;
      case 'lt': { const a = M.ltAt(s); return a.half ? `viiø7/V: ${nm(M.LT.h7)}
m3 m3 M3` : `vii°7/V: ${nm(M.LT.o7)}
m3 m3 m3`; }
      case 'ltvl': return `C में vii°7/V → V
F♯ → G ऊपर · E♭ → D नीचे`;
      case 'errors': return "सातवाँ स्वर एक सीढ़ी गिरता है\nलीडिंग टोन चढ़ता है";
    }
    return '';
  },
});
