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
      case 'cut': return `EcoRI: G^AATTC
끈끈한 말단 5′ ${M.OVERHANG}`;
      case 'pcr': { const S = M.pcrState(c); return `주기 ${S.n}: ${M.copies(S.n)} ${S.n ? 'copies' : 'copy'}
30주기: ${M.COPIES_30.toLocaleString('en-US')}`; }
      case 'gel': return `소화: ${M.FRAGMENTS.join(' + ')} = ${M.INSERT.length} bp`;
      case 'sanger': return `읽기 5′-${M.READ.slice(0, M.sangerRead(c))}`;
      case 'genome': return "사람 3.1 Gb, ~20,000개 유전자\n선충 100 Mb, ~20,000개";
      case 'crispr': return M.CR_STAGES[M.crStage(c)][1];
    }
    return '';
  },
});
