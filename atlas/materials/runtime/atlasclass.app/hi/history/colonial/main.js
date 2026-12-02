// Chapter 2: Colonial America, 1607–1754, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const yr = y => Math.round(y);

startBook({
  no: 2, PAGES, PLATES, equations: false, clock0: 13,   // open on the map in the 1730s
  lookKeys: [],
  buildWorld,
  // the still: the map at 1754, every colony founded; the other scenes at the same moment of their runs
  state: (clock, reduced) => ({ c: reduced ? 18.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const y = M.coverYear(c); return `${yr(y)}
ब्रिटिश मुख्यभूमि के उपनिवेशी ≈ ${fmt(M.popAt(y))}`; }
      case 'settle': return `न्यू फ़्रांस में यूरोपीय, लगभग ${M.RIVALS.newFranceYear} ≈ ${fmt(M.RIVALS.newFrance)}
ब्रिटिश मुख्यभूमि की कॉलोनियों में, ${M.POP[M.POP.length - 1][0]}: ${fmt(M.POP_1750)}`;
      case 'regions': { const y = M.regionYear(c), last = M.COLONIES.filter(k => k[2] <= y).pop(); return `${yr(y)} · स्थापित कॉलोनियाँ: ${M.COLONIES.length} में से ${M.foundedBy(y)}${last ? `
नवीनतम: ${last[1]}, ${last[2]}` : ''}`; }
      case 'trade': return `मध्य मार्ग का जहाज़: मार्ग का ${Math.round(M.tradeU(c, 1) * 100)}% पूरा
नौवहन अधिनियम: ${M.ACTS.slice(0, 5).map(a => a[0]).join(' · ')}`;
      case 'meet': { const y = M.meetYear(c), a = M.activeEvent(y); return `${yr(y)}${a ? ` · ${a[0]}` : ''}${a ? `\n${a[7]}` : ''}`; }
      case 'slave': { const y = M.slaveYear(c), f = k => M.share(k, y).toFixed(1); return `${yr(y)} · आबादी में अश्वेतों का हिस्सा
दक्षिण ${f('south')}%   मध्य ${f('mid')}%   न्यू इंग्लैंड ${f('ne')}%`; }
      case 'culture': return `श्रोता ≈ ${fmt(M.crowdAt(c) / M.AWAKE.crowd * M.AWAKE.heard)} (फ़्रैंकलिन: ${fmt(M.AWAKE.heard)} से अधिक)`;
      case 'line': { const y = M.lineYear(c); return `${yr(y)}${y >= 1610 ? ` · ब्रिटिश मुख्यभूमि की कॉलोनियों में ${fmt(M.popAt(y))} लोग` : ''}`; }
      default: return '';
    }
  },
});
