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
      case 'tl': { const k = M.tlStep(c); return `P 자리 ${C[k]}   A 자리 ${C[k + 1] ?? '—'}
${G.protein.slice(0, Math.min(k + 1, G.protein.length)).join('-')}`; }
      case 'path': return `${M.PATH.steps.join(' → ')}
III형은 아르지닌에서만 자란다`;
      case 'tx': return `전사됨 ${Math.round(100 * M.txU(c))}%
RNA 5′-${G.mrna.slice(0, Math.max(1, Math.round(M.txU(c) * G.mrna.length)))}`;
      case 'splice': return `mRNA 전구체 ${M.PRE_NT.toLocaleString('en-US')} nt
mRNA ${M.EXON_NT} nt + 캡 + 꼬리`;
      case 'code': { const k = M.frameAt(c); return `frame ${k + 1}\n${M.FRAMES[k].join('-')}`; }
      case 'poly': return `중합효소 ${M.POLY.rnas}개, 각각 mRNA를 하나씩 달고 있다
mRNA가 만들어지는 동안 리보솜이 붙는다`;
    }
    return '';
  },
});
