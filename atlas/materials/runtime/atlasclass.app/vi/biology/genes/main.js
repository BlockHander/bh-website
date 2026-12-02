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
      case 'dna': return `${M.HELIX.turn} bp mỗi vòng xoắn   ${M.HELIX.rise} nm mỗi bp
đã xoay ${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `mạch dẫn đầu: liên tục
đoạn Okazaki mới nhất đã tạo ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}%`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA đã tạo ${k} trên ${G.mrna.length} nt
pre-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + mũ + đuôi`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG (vị trí P)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `vị trí A: ${a}
chuỗi polypeptide: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `lactose ${L.lact > 0.5 ? 'present' : 'absent'}   chất ức chế ${L.off > 0.5 ? 'off' : 'on'} operator
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `histone ${S.open > 0.5 ? 'acetylated' : "không bị acetyl hóa"}   chất hoạt hóa ${S.loop > 0.5 ? 'bound' : 'absent'}
phiên mã ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `chạy gel ${Math.round(100 * M.gelU(c))}%
PCR: ${n} chu kì, ${M.copies(n)} bản sao`; }
      default: return '';
    }
  },
});
