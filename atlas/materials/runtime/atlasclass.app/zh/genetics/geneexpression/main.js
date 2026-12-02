// Chapter 4: from gene to protein, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const G = M.GENE, C = G.mrna.match(/.{3}/g);
startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: the third codon being read, transcription half done, the introns looped out
  state: (clock, reduced) => ({ c: reduced ? 5.2 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'tl': { const k = M.tlStep(c); return `P 位 ${C[k]}   A 位 ${C[k + 1] ?? '—'}
${G.protein.slice(0, Math.min(k + 1, G.protein.length)).join('-')}`; }
      case 'path': return `${M.PATH.steps.join(' → ')}
III 类只能在精氨酸上生长`;
      case 'tx': return `已转录 ${Math.round(100 * M.txU(c))}%
RNA 5′-${G.mrna.slice(0, Math.max(1, Math.round(M.txU(c) * G.mrna.length)))}`;
      case 'splice': return `前体 mRNA ${M.PRE_NT.toLocaleString('en-US')} nt
mRNA ${M.EXON_NT} nt + 帽 + 尾`;
      case 'code': { const k = M.frameAt(c); return `frame ${k + 1}\n${M.FRAMES[k].join('-')}`; }
      case 'poly': return `${M.POLY.rnas} 个聚合酶,每个都拖着一条 mRNA
mRNA 合成的同时,核糖体就装载上去`;
    }
    return '';
  },
});
