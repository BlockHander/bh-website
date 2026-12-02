// Chapter 8: genomes and biotechnology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the ends apart, the gel run, the chains sorted
  state: (clock, reduced) => ({ c: reduced ? 5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'cut': return `EcoRI:G^AATTC
黏性末端 5′ ${M.OVERHANG}`;
      case 'pcr': { const S = M.pcrState(c); return `第 ${S.n} 轮:${M.copies(S.n)} ${S.n ? 'copies' : 'copy'}
30 轮:${M.COPIES_30.toLocaleString('en-US')}`; }
      case 'gel': return `酶切:${M.FRAGMENTS.join(' + ')} = ${M.INSERT.length} bp`;
      case 'sanger': return `读取 5′-${M.READ.slice(0, M.sangerRead(c))}`;
      case 'genome': return "人类 3.1 Gb,约 20,000 个基因\n线虫 100 Mb,约 20,000 个";
      case 'crispr': return M.CR_STAGES[M.crStage(c)][1];
    }
    return '';
  },
});
