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
      case 'tl': { const k = M.tlStep(c); return `P स्थल ${C[k]}   A स्थल ${C[k + 1] ?? '—'}
${G.protein.slice(0, Math.min(k + 1, G.protein.length)).join('-')}`; }
      case 'path': return `${M.PATH.steps.join(' → ')}
वर्ग III केवल आर्जिनीन पर उगता है`;
      case 'tx': return `अनुलेखित ${Math.round(100 * M.txU(c))}%
RNA 5′-${G.mrna.slice(0, Math.max(1, Math.round(M.txU(c) * G.mrna.length)))}`;
      case 'splice': return `पूर्व-mRNA ${M.PRE_NT.toLocaleString('en-US')} nt
mRNA ${M.EXON_NT} nt + कैप + पूँछ`;
      case 'code': { const k = M.frameAt(c); return `frame ${k + 1}\n${M.FRAMES[k].join('-')}`; }
      case 'poly': return `${M.POLY.rnas} पॉलिमरेज़, प्रत्येक के पीछे एक mRNA
mRNA बनने के साथ राइबोसोम चढ़ते हैं`;
    }
    return '';
  },
});
