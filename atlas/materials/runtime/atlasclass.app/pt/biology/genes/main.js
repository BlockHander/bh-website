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
      case 'dna': return `${M.HELIX.turn} pb por volta   ${M.HELIX.rise} nm por pb
girou ${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `fita líder: contínua
fragmento de Okazaki mais recente ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% pronto`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA produzido ${k} de ${G.mrna.length} nt
pré-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + cap + cauda`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG (sítio P)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `sítio A: ${a}
polipeptídio: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `lactose ${L.lact > 0.5 ? 'present' : 'absent'}   repressor ${L.off > 0.5 ? 'off' : 'on'} o operador
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `histonas ${S.open > 0.5 ? 'acetylated' : "não acetilada"}   ativador ${S.loop > 0.5 ? 'bound' : 'absent'}
transcrição ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `corrida do gel ${Math.round(100 * M.gelU(c))}%
PCR: ${n} ciclos, ${M.copies(n)} cópias`; }
      default: return '';
    }
  },
});
