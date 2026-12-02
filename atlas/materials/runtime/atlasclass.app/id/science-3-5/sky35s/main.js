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
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: Matahari setinggi ${Math.round(M.sunAlt(h))}°
bayangan ${M.shadowText(h)}, menunjuk ke ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "setiap bola jatuh ke arah\npusat Bumi";
      case 'stars': return `Matahari: ${M.SUN_MKM} juta km, cahaya ${M.SUN_LIGHT[0]} menit ${M.SUN_LIGHT[1]} detik
Proxima Centauri: ${M.PROXIMA_SHOW} tahun cahaya`;
      case 'spin': return `satu putaran: ${M.DAY_H} jam, ${M.DEG_PER_H}° per jam
waktu orang itu: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `satu orbit: ${M.YEAR_D} hari
langit malam menghadap ${M.facing(c) < 0 ? "bintang-bintang lain" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
