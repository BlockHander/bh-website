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
      case 'dna': return `${M.HELIX.turn} bp setiap pusingan   ${M.HELIX.rise} nm setiap bp
diputar ${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `untai peneraju: berterusan
serpihan Okazaki terbaharu ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% siap`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA terhasil ${k} daripada ${G.mrna.length} nt
pra-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + topi + ekor`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG (tapak P)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `tapak A: ${a}
polipeptida: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `laktosa ${L.lact > 0.5 ? 'present' : 'absent'}   repressor ${L.off > 0.5 ? 'off' : 'on'} operator
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `histon ${S.open > 0.5 ? 'acetylated' : "tidak diasetilkan"}   pengaktif ${S.loop > 0.5 ? 'bound' : 'absent'}
transkripsi ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `gel dijalankan ${Math.round(100 * M.gelU(c))}%
PCR: ${n} kitaran, ${M.copies(n)} salinan`; }
      default: return '';
    }
  },
});
