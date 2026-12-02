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
      case 'tl': { const k = M.tlStep(c); return `sitio P ${C[k]}   sitio A ${C[k + 1] ?? '—'}
${G.protein.slice(0, Math.min(k + 1, G.protein.length)).join('-')}`; }
      case 'path': return `${M.PATH.steps.join(' → ')}
la clase III solo crece con arginina`;
      case 'tx': return `transcrito ${Math.round(100 * M.txU(c))}%
ARN 5′-${G.mrna.slice(0, Math.max(1, Math.round(M.txU(c) * G.mrna.length)))}`;
      case 'splice': return `pre-ARNm ${M.PRE_NT.toLocaleString('en-US')} nt
ARNm ${M.EXON_NT} nt + caperuza + cola`;
      case 'code': { const k = M.frameAt(c); return `frame ${k + 1}\n${M.FRAMES[k].join('-')}`; }
      case 'poly': return `${M.POLY.rnas} polimerasas, cada una con un ARNm detrás
los ribosomas se cargan mientras se hace el ARNm`;
    }
    return '';
  },
});
