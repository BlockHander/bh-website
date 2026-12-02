// World History 6–7, chapter 8: ancient Rome, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: ['hannibal', 'paul', 'emp'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 22 : clock }),   // 22 s: the empire near its height, the arch locked, the West falling
  readout({ c }, page) {
    switch (page.scene) {
      case 'map': { const y = M.growYear(c); return `${M.yr(y)}\nRome: ${M.eraOf(y) === 'kings' ? "राजाओं द्वारा शासित" : `the ${M.eraOf(y)}`}`; }
      case 'hannibal': return `${M.span(M.HANNIBAL.from, M.HANNIBAL.to)}
हैनिबल: स्पेन, आल्प्स, कैने`;
      case 'gov': return `${M.GOV.consuls} कौंसल, ${M.GOV.term} वर्ष के लिए चुने गए
बारह तालिकाएँ: तालिका ${M.TABLET(c) + 1}`;
      case 'emp': return `${M.yr(M.GOV.augustus[0])}: ऑगस्टस
सीनेट बनी रहती है; सम्राट शासन करता है`;
      case 'eng': return `मेहराब: ${M.archStep(c)}
पानी गुरुत्वाकर्षण से नीचे की ओर बहता है`;
      case 'paul': return `लगभग ${M.span(...M.PAUL.years)}
पौलुस, येरुशलम से रोम तक`;
      case 'fall': { const y = M.fallYear(c); return `${M.yr(y)}\n${M.fallEvent(y)}`; }
      default: return '';
    }
  },
});
