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
      case 'dna': return `${M.HELIX.turn} pb por vuelta   ${M.HELIX.rise} nm por pb
girada ${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `cadena líder: continua
fragmento de Okazaki más reciente ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% formado`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `ARN formado ${k} de ${G.mrna.length} nt
pre-ARNm ${M.PRE_NT} nt → ARNm ${M.EXON_NT} nt + caperuza + cola`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG (sitio P)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `sitio A: ${a}
polipéptido: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `lactosa ${L.lact > 0.5 ? 'present' : 'absent'}   represor ${L.off > 0.5 ? 'off' : 'on'} el operador
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `histonas ${S.open > 0.5 ? 'acetylated' : "sin acetilar"}   activador ${S.loop > 0.5 ? 'bound' : 'absent'}
transcripción ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `corrimiento del gel ${Math.round(100 * M.gelU(c))}%
PCR: ${n} ciclos, ${M.copies(n)} copias`; }
      default: return '';
    }
  },
});
