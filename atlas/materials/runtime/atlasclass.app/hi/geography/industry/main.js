// Chapter 7 of AP Human Geography: industrial and economic development, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y), p1 = x => `${x.toFixed(1)}%`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25 : clock }),   // every run is 30 s; at 25 every scene holds its fullest moment
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${Y(y)}   विश्व HDI ${M.f3(M.at(M.WORLD_HDI, y))}
अति उच्च ${M.tierCount(y, 'vhigh')} · निम्न ${M.tierCount(y, 'low')} देश`; }
      case 'ir': { const y = M.irYear(c), t = M.TAKEOFF.filter(r => r.a <= y).pop(); return `${Y(y)}${t ? `   नवीनतम टेक-ऑफ: ${t.name}` : ''}
विश्व विनिर्माण: ब्रिटेन ${p1(M.at(M.MFG.uk, y))} · भारत ${p1(M.at(M.MFG.india, y))}`; }
      case 'sectors': { const w = M.weberAt(c); return `${w.ind.name}: ${+w.wA.toFixed(2)} t + ${+w.wB.toFixed(2)} t भीतर, ${+w.wC.toFixed(2)} t बाहर
स्थल बाज़ार से ${Math.round(M.dKm(w.p, M.WEBER.C))} km · $${w.cost.toFixed(0)} प्रति टन`; }
      case 'measures': { const k = Math.floor(M.measureU(c) * M.HDI8.length) % M.HDI8.length, r = M.HDI8[k], [h, e, i] = M.parts(r); return `${r.name}: HDI ${M.f3(M.hdiOf(r))} = ∛(H × E × I)
H ${M.f3(h)} · E ${M.f3(e)} · I ${M.f3(i)}`; }
      case 'women': { const k = Math.floor(M.womenU(c) * M.WOMEN.length) % M.WOMEN.length, r = M.WOMEN[k]; return `${r.name}: महिलाएँ ${p1(r.f)} · पुरुष ${p1(r.m)}
श्रम बल में · GII ${M.f3(r.gii)} (रैंक ${r.rank})`; }
      case 'theory': { const k = Math.round(M.climbAt(c)); return `रोस्टो, अवस्था ${k + 1}: ${M.STAGES[k].name}
क्रोड ${M.CORE.length} · अर्ध-परिधि ${M.SEMI.length} राज्य`; }
      case 'trade': { const b = M.BLOCS[M.blocShown(c)]; return `${b.name}, ${b.y}
${b.members.length} सदस्य`; }
      case 'change': { const y = M.changeYear(c); return `${Y(y)}   रोज़गार में उद्योग का हिस्सा
यूके ${p1(M.at(M.UKIND, y))} · चीन ${p1(M.at(M.CNIND, y))}`; }
      case 'sdg': { const y = M.sdgYear(c), k = M.sdgLit(c); return `${Y(y)}   अत्यधिक गरीबी दुनिया का ${p1(M.at(M.POVERTY, y))}
लक्ष्य ${k + 1}: ${M.SDGS[k]}`; }
      default: return '';
    }
  },
});
