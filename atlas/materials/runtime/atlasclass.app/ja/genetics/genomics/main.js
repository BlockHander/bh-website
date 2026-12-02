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
      case 'cut': return `EcoRI：G^AATTC
付着末端 5′ ${M.OVERHANG}`;
      case 'pcr': { const S = M.pcrState(c); return `サイクル ${S.n}：${M.copies(S.n)} ${S.n ? 'copies' : 'copy'}
30サイクル：${M.COPIES_30.toLocaleString('en-US')}`; }
      case 'gel': return `消化：${M.FRAGMENTS.join(' + ')} = ${M.INSERT.length} bp`;
      case 'sanger': return `読み取り 5′-${M.READ.slice(0, M.sangerRead(c))}`;
      case 'genome': return "ヒト 3.1 Gb、約20,000個の遺伝子\n線虫 100 Mb、約20,000個";
      case 'crispr': return M.CR_STAGES[M.crStage(c)][1];
    }
    return '';
  },
});
