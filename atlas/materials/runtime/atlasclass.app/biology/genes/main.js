// Chapter 6: gene expression and regulation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const G = M.GENE, C = M.codons(G.mrna);
startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 4.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'dna': return `${M.HELIX.turn} bp per turn   ${M.HELIX.rise} nm per bp\nturned ${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `leading strand: continuous\nnewest Okazaki fragment ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% made`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA made ${k} of ${G.mrna.length} nt\npre-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + cap + tail`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? 'AUG (P site)' : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `A site: ${a}\npolypeptide: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `lactose ${L.lact > 0.5 ? 'present' : 'absent'}   repressor ${L.off > 0.5 ? 'off' : 'on'} the operator\nlacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `histones ${S.open > 0.5 ? 'acetylated' : 'not acetylated'}   activator ${S.loop > 0.5 ? 'bound' : 'absent'}\ntranscription ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `gel run ${Math.round(100 * M.gelU(c))}%\nPCR: ${n} cycles, ${M.copies(n)} copies`; }
      default: return '';
    }
  },
});
