// Chapter 7: Earth's changing surface, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: three layers down, the crack frozen, the canyon half cut
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'layers': { const n = M.layersDown(c); return n ? `जमी परतें: ${n}
सबसे नई: ${M.LAYERS[n - 1][0]}` : "आधारशैल: अभी कोई परत नहीं"; }
      case 'weather': return M.freeze(c) > 0.5 ? `जमा हुआ: बर्फ़ लगभग ${M.SWELL}% ज़्यादा जगह घेरती है
दरार और चौड़ी हो जाती है` : "पिघला: पानी दरार को भर देता है";
      case 'river': return `अपरदन: नदी रेत को बहा ले जाती है
निक्षेपण: वह रेत को समुद्र पर छोड़ देती है`;
      case 'map': return `रिंग ऑफ़ फ़ायर: सबसे बड़े भूकंपों का लगभग ${M.RING_PCT}%`;
      case 'shake': return Math.abs(M.shake(c)) > 0.01 ? "हिलना\nसहारे वाली मीनार कम झूलती है" : 'still';
    }
    return '';
  },
});
