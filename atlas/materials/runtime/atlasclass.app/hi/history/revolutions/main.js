// Chapter 5 of AP World History: Revolutions, c. 1750–1900, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${x.toFixed(1)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: ['rev', 'net'],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s: 0.85 of each, all drawn
  readout({ c }, page) {
    switch (page.scene) {
      case 'atl': { const y = M.atlYear(c), e = M.eventAt(y, ['rev']); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      case 'revs': { const y = M.atlYear(c), r = M.revAt(y); return `${Math.round(y)}${r ? `\n${r.name}, ${r.y}: ${r.text}` : ''}`; }
      case 'books': { const y = M.bookYear(c), b = M.bookNow(y); return `${Math.round(y)}${b ? `\n${b.who}, ${b.title} (${b.y})\n${b.idea}` : ''}`; }
      case 'engine': { const r = M.coalShown(c); return `${M.ENGINE.strokes / M.RUN * 60} स्ट्रोक प्रति मिनट (दर्शाया गया)
${r ? `ब्रिटेन का कोयला, ${r[0]}: लगभग ${r[1]} मिलियन टन` : ' '}`; }
      case 'world': { const y = M.shareYear(c); return `${Math.round(y)}: विश्व विनिर्माण में हिस्सा
ब्रिटेन ${pc(M.shareAt('uk', y))} · अमेरिका ${pc(M.shareAt('usa', y))}
चीन ${pc(M.shareAt('china', y))} · भारत ${pc(M.shareAt('india', y))}`; }
      case 'net': { const y = M.netYear(c), r = M.routeNow(y); return `${Math.round(y)}${r ? `\n${r.y}: ${r.name}` : ''}`; }
      case 'state': { const y = M.stateYear(c); return `${Math.round(y)}\n${y < M.EGYPT.to + 1 && y >= M.EGYPT.from ? "मिस्र: मुहम्मद अली की सरकारी मिलें" : y >= M.MEIJI.y ? "जापान: मीजी राज्य औद्योगीकरण करता है" : ' '}${y >= M.WITTE.transsib ? `
ट्रांस-साइबेरियन: ${Math.round(100 * M.transsibU(y))}% बना` : ''}`; }
      case 'capital': return "पूँजी: शेयरधारक → शेयर बाज़ार → कंपनी\nलाभ: लाभांश के रूप में शेयरधारकों को वापस";
      case 'labor': { const y = M.labYear(c), h = M.hoursAt(y); return `${Math.round(y)}: 13–18 वर्ष की आयु के लिए वैध सप्ताह, ${h ? `${h} hours` : "कोई सीमा नहीं"}
${M.strikeOut(c) > 0.5 ? "मज़दूर हड़ताल पर हैं" : "मिल चल रही है"}`; }
      case 'city': { const y = M.cityYear(c); return `${Math.round(y)}: मैनचेस्टर, लगभग ${Math.round(M.manchAt(y))},000 लोग`; }
      case 'time': { const y = M.timeYear(c), e = M.eventAt(y); return `${Math.round(y)}${e ? `\n${e.y}: ${e.text}` : ''}`; }
      default: return '';
    }
  },
});
