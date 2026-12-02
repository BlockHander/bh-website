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
第 III 類只能在精胺酸上生長`;
      case 'tx': return `已轉錄 ${Math.round(100 * M.txU(c))}%
RNA 5′-${G.mrna.slice(0, Math.max(1, Math.round(M.txU(c) * G.mrna.length)))}`;
      case 'splice': return `前驅 mRNA ${M.PRE_NT.toLocaleString('en-US')} nt
mRNA ${M.EXON_NT} nt + 帽子 + 尾巴`;
      case 'code': { const k = M.frameAt(c); return `frame ${k + 1}\n${M.FRAMES[k].join('-')}`; }
      case 'poly': return `${M.POLY.rnas} 個聚合酶,各拖著一條 mRNA
mRNA 一邊合成,核糖體一邊結合上去`;
    }
    return '';
  },
});
