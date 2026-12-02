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
      case 'cycle': return `tahap ${M.stageAt(c) + 1} dari ${M.BUTTERFLY.length}: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.kitShown(c)} dari ${M.KITTENS} anak kucing
masing-masing mirip salah satu induk, tidak ada yang persis sama`;
      case 'plants': return `minggu ${M.weekAt(c)}
disiram ${Math.round(M.grow(c) * M.WET_CM)} cm, kering ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH} ikan berenang bersama
${M.hunter(c) > 0.5 ? "seorang pemburu mendekat" : "aman di dalam kelompok"}`;
      case 'moths': return `ngengat gelap yang tersisa: ${M.alive('dark', c)} dari ${M.MOTHS.dark}
ngengat terang yang tersisa: ${M.alive('light', c)} dari ${M.MOTHS.light}`;
      case 'fossils': return M.sea(c) > 0.5 ? "dahulu kala: di bawah laut" : "sekarang: daratan kering dengan kerang laut di dalam batunya";
    }
    return '';
  },
});
