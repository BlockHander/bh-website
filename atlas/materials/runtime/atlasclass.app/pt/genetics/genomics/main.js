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
extremidades coesivas 5′ ${M.OVERHANG}`;
      case 'pcr': { const S = M.pcrState(c); return `ciclo ${S.n}: ${M.copies(S.n)} ${S.n ? 'copies' : 'copy'}
30 ciclos: ${M.COPIES_30.toLocaleString('en-US')}`; }
      case 'gel': return `digestão: ${M.FRAGMENTS.join(' + ')} = ${M.INSERT.length} pb`;
      case 'sanger': return `leitura 5′-${M.READ.slice(0, M.sangerRead(c))}`;
      case 'genome': return "humano 3.1 Gb, ~20,000 genes\nnematódeo 100 Mb, ~20,000";
      case 'crispr': return M.CR_STAGES[M.crStage(c)][1];
    }
    return '';
  },
});
