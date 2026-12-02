// Chapter 11: Sun, stars, gravity and shadows, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 11, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: mid-morning, the balls falling, Earth part way round
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: सूर्य ${Math.round(M.sunAlt(h))}° ऊँचा
परछाईं ${M.shadowText(h)}, ${M.way(M.sunAz(h) + 180)} की ओर`; }
      case 'gravity': return "हर गेंद पृथ्वी के\nकेंद्र की ओर गिरती है";
      case 'stars': return `सूर्य: ${M.SUN_MKM} मिलियन km, रोशनी ${M.SUN_LIGHT[0]} मिनट ${M.SUN_LIGHT[1]} सेकंड
प्रॉक्सिमा सेंटॉरी: ${M.PROXIMA_SHOW} प्रकाश-वर्ष`;
      case 'spin': return `एक चक्कर: ${M.DAY_H} घंटे, ${M.DEG_PER_H}° प्रति घंटा
व्यक्ति का समय: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `एक परिक्रमा: ${M.YEAR_D} दिन
रात का आसमान ${M.facing(c) < 0 ? "दूसरे तारे" : M.SKY[M.facing(c)][0]} की ओर`;
    }
    return '';
  },
});
