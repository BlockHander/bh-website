// Chapter 3: weather and climate, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the gauge filling, most of the year drawn, the river high
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'station': return `${Math.round(M.tempAt(c))} °F, अब तक बारिश ${M.rainAt(c).toFixed(1)} in
हवा ${M.DAY.from} से`;
      case 'year': { const m = M.monthAt(c); return `${M.MONTHS[m]}: ${M.PRECIP[m].toFixed(2)} in, ${M.TEMP[m].toFixed(1)} °F
शिकागो के सामान्य मान, 1991–2020`; }
      case 'globe': return "भूमध्य रेखा के पास गरम\nध्रुवों के पास ठंडा";
      case 'hazard': return `river ${M.flood(c) > 0.5 ? "बाढ़ में, तटबंध से रुका हुआ" : "अपने सामान्य स्तर पर"}${M.strike(c) ? "\nबिजली तड़ित चालक पर गिरती है" : ''}`;
    }
    return '';
  },
});
