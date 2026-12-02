// Chapter 5: impact of computing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['sym', 'ca'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pk': { const p = M.pkAt(M.U(s, 'pk')), locked = p.shut > 0.5 && p.reveal < 0.5;
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "एक साझा कुंजी, या कुंजी की एक जोड़ी" : page.look.ca ? "सार्वजनिक कुंजी जिसे एक अथॉरिटी ने प्रमाणित किया है" : "ताला: सार्वजनिक कुंजी   खोलना: निजी कुंजी"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `प्रभाव पहुँचे ${M.EFFECTS.length} में से ${shown.length}
लाभकारी ${shown.filter(e => e.kind === 'good').length}   हानिकारक ${shown.filter(e => e.kind === 'bad').length}   दोनों ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `उपयोगकर्ता ${M.USERS} में से ${M.sharedAt(M.U(s, 'spread'))}
हर एक ${M.SHARE.fan} से साझा करता है`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\nऑनलाइन घर"; }
      case 'bias': return `प्रशिक्षण डेटा: ${M.TRAIN.a} A, ${M.TRAIN.b} B
सही: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `रिपोर्टें ${M.CROWD_TOTAL} में से ${M.crowdCount(M.U(s, 'crowd'))}
${M.CROWD.devices} स्वयंसेवक × ${M.CROWD.each}`;
      case 'ip': return `प्रतियाँ ${M.COPIES}   उद्धृत ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `प्रति ${M.PLAGIARIZED + 1}: साहित्यिक चोरी` : "सब उद्धृत"}`;
      case 'lic': return `${M.licAt(M.U(s, 'lic')).build} बार आगे बनाया गया
साझा करें · संशोधित करें · खुलकर पढ़ें`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `रीडिंग ${t}
प्रति घंटे ${M.PER_HOUR.toLocaleString('en-US')}`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `डेटा के टुकड़े ${M.CLUES.length} में से ${c}
मेल खाते लोग ${M.TOWN} में से ${M.LEFT[c]}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `स्वामी: ${M.LAYERS.length} में से ${Math.min(M.LAYERS.length, Math.floor(a.own))} परतें पार कीं
` : `हमलावर: ${M.LAYERS.length} में से ${a.att >= 1 ? 1 : 0} परतें पार कीं
केवल चुराया हुआ पासवर्ड`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `संक्रमित प्रोग्राम ${M.PROGS.length} में से ${n}`; }
      case 'net': return `एक्सेस पॉइंट “${M.NET.name}”: रोग
पैकेट पढ़े और बदले गए`;
    }
    return '';
  },
});
export const PRACTICE = {};
