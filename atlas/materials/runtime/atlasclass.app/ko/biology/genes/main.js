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
      case 'dna': return `한 바퀴당 ${M.HELIX.turn} bp   bp당 ${M.HELIX.rise} nm
${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}° 회전`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `선도 가닥: 연속적
최신 오카자키 절편 ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% 합성됨`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA ${k} / ${G.mrna.length} nt 합성됨
pre-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + 캡 + 꼬리`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG (P 자리)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `A 자리: ${a}
폴리펩타이드: ${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `젖당 ${L.lact > 0.5 ? 'present' : 'absent'}   억제 단백질 ${L.off > 0.5 ? 'off' : 'on'} 작동자
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `히스톤 ${S.open > 0.5 ? 'acetylated' : "아세틸화되지 않음"}   활성화 인자 ${S.loop > 0.5 ? 'bound' : 'absent'}
전사 ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `젤 전개 ${Math.round(100 * M.gelU(c))}%
PCR: ${n}주기, ${M.copies(n)}개 복사본`; }
      default: return '';
    }
  },
});
