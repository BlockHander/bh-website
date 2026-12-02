// World History 6–7, chapter 7: ancient Greece, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: ['war'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16 : clock }),   // 16 s: hands up, Xerxes at Thermopylae, the Parthenon roofed, Alexander in Central Asia
  readout({ c }, page) {
    switch (page.scene) {
      case 'sea': return `${M.POLEIS.length} नगर-राज्य और ${M.COLONIES.length} उपनिवेश दिखाए गए
यूनानी बसने वाले नए नगरों की ओर रवाना होते हैं`;
      case 'war': { const b = [...M.BATTLES].reverse().find(x => M.battleOn(x, c) > 0.5); return `${M.yr(M.warYear(c))}\n${b ? `${b.name}: ${b.win}` : M.warU(c) < 0.4 ? "दारा का बेड़ा एथेंस की ओर रवाना होता है" : "ज़ेरक्सीज़ की सेना दक्षिण की ओर बढ़ती है"}`; }
      case 'athens': { const v = M.voteCount(c); return v ? `मत: ${v.yes} पक्ष में, ${v.no} विपक्ष में
${v.yes > v.no ? "प्रस्ताव पारित होता है" : "प्रस्ताव गिर जाता है"}` : "सभा में बहस होती है\nकेवल नागरिक मतदान कर सकते हैं"; }
      case 'sparta': return `${M.SPARTA.kings} राजा · ${M.SPARTA.elders} बुज़ुर्ग · ${M.SPARTA.ephors} एफ़ोर
हेलट स्पार्टावासियों से कहीं ज़्यादा हैं`;
      case 'golden': return `खड़े स्तंभ: ${M.COLS} में से ${M.colsUp(c)}
निर्माण ${M.span(...M.PARTH.built)}`;
      case 'alex': { const s = M.stopAt(M.marchU(c)); return `${M.yr(s[3])}
सिकंदर ${s[0]} पर`; }
      default: return '';
    }
  },
});
