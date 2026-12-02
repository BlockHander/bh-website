// Chapter 2: decisions and loops, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { memReadout } from '../run.js';

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'ladder': { const a = M.ladderAt(u); return `score = ${a.s}
${a.out > 0.5 ? `grade = "${a.g}"` : a.r < M.CUTS.length ? `đúng đầu tiên: score >= ${M.CUTS[a.r][0]}` : "không có điều kiện nào đúng: else"}`; }
      case 'ranges': { const a = M.rangeAt(u); return `${a.R.call}\n${a.R.vals.length} values: ${a.R.vals.join(', ')}`; }
    }
    return memReadout(M.T[page.scene], u);
  },
});
