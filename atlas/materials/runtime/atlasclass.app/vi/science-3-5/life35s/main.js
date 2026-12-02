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
      case 'cycle': return `giai đoạn ${M.stageAt(c) + 1} trên ${M.BUTTERFLY.length}: ${M.BUTTERFLY[M.stageAt(c)]}`;
      case 'traits': return `${M.kitShown(c)} trên ${M.KITTENS} chú mèo con
mỗi chú giống một trong hai bố mẹ, không chú nào giống hệt`;
      case 'plants': return `tuần ${M.weekAt(c)}
tưới nước: ${Math.round(M.grow(c) * M.WET_CM)} cm, không tưới: ${Math.round(M.grow(c) * M.DRY_CM)} cm`;
      case 'school': return `${M.FISH} con cá bơi như một
${M.hunter(c) > 0.5 ? "một kẻ săn mồi đến gần" : "an toàn trong đàn"}`;
      case 'moths': return `bướm đêm sẫm màu còn lại: ${M.alive('dark', c)} trên ${M.MOTHS.dark}
bướm đêm sáng màu còn lại: ${M.alive('light', c)} trên ${M.MOTHS.light}`;
      case 'fossils': return M.sea(c) > 0.5 ? "xa xưa: dưới biển" : "ngày nay: đất liền khô ráo, có vỏ sò trong đá";
    }
    return '';
  },
});
