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
      case 'shadow': { const h = M.hourOf(c); return `${M.clock(h)}: Matahari ${Math.round(M.sunAlt(h))}° tinggi
bayang-bayang ${M.shadowText(h)}, menghala ke ${M.way(M.sunAz(h) + 180)}`; }
      case 'gravity': return "setiap bola jatuh ke arah\npusat Bumi";
      case 'stars': return `Matahari: ${M.SUN_MKM} juta km, cahaya ${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s
Proxima Centauri: ${M.PROXIMA_SHOW} tahun cahaya`;
      case 'spin': return `satu pusingan: ${M.DAY_H} jam, ${M.DEG_PER_H}° sejam
waktu orang itu: ${M.clock(M.hourAt(c))}`;
      case 'orbit': return `satu orbit: ${M.YEAR_D} hari
langit malam menghadap ${M.facing(c) < 0 ? "bintang lain" : M.SKY[M.facing(c)][0]}`;
    }
    return '';
  },
});
