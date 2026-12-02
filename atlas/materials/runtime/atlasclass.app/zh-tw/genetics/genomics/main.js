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
      case 'pcr': { const S = M.pcrState(c); return `第 ${S.n} 循環:${M.copies(S.n)} ${S.n ? 'copies' : 'copy'}
30 個循環:${M.COPIES_30.toLocaleString('en-US')}`; }
      case 'gel': return `切割:${M.FRAGMENTS.join(' + ')} = ${M.INSERT.length} bp`;
      case 'sanger': return `讀取 5′-${M.READ.slice(0, M.sangerRead(c))}`;
      case 'genome': return "人類 3.1 Gb,約 20,000 個基因\n線蟲 100 Mb,約 20,000 個";
      case 'crispr': return M.CR_STAGES[M.crStage(c)][1];
    }
    return '';
  },
});
