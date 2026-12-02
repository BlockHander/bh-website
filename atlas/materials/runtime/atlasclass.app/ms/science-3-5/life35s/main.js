// Chapter 2: life cycles and traits, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // c: the clock, in seconds; every scene loops on M.RUN. The still: the chrysalis lived, every kitten born, the plants grown
  state: (clock, reduced) => ({ c: reduced ? M.STILL : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cycle': return `peringkat ${M.stageAt(c) + 1} daripada ${M.BUTTERFLY.length}: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.kitShown(c)} daripada ${M.KITTENS} anak kucing
masing-masing seperti salah seorang ibu bapa, tiada yang betul-betul sama`;
      case 'plants': return `minggu ${M.weekAt(c)}
disiram ${Math.round(M.grow(c) * M.WET_CM)} cm, kering ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH} ikan berenang bersama
${M.hunter(c) > 0.5 ? "seekor pemburu menghampiri" : "selamat dalam kumpulan"}`;
      case 'moths': return `ama-ama gelap yang tinggal: ${M.alive('dark', c)} daripada ${M.MOTHS.dark}
ama-ama cerah yang tinggal: ${M.alive('light', c)} daripada ${M.MOTHS.light}`;
      case 'fossils': return M.sea(c) > 0.5 ? "dahulu: di bawah laut" : "kini: daratan kering dengan cangkerang laut dalam batuannya";
    }
    return '';
  },
});
