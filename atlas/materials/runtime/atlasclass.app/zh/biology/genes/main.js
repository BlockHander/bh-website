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
      case 'dna': return `每圈 ${M.HELIX.turn} 个碱基对   每个碱基对 ${M.HELIX.rise} nm
已转动 ${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `前导链:连续合成
最新的冈崎片段已完成 ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}%`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `已合成 RNA ${k} / ${G.mrna.length} nt
前体 mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + 帽 + 尾`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG(P 位)" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `A 位点:${a}
多肽:${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `乳糖 ${L.lact > 0.5 ? 'present' : 'absent'}   阻遏蛋白 ${L.off > 0.5 ? 'off' : 'on'} 操纵基因
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `组蛋白 ${S.open > 0.5 ? 'acetylated' : "未乙酰化"}   激活因子 ${S.loop > 0.5 ? 'bound' : 'absent'}
转录 ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `凝胶电泳 ${Math.round(100 * M.gelU(c))}%
PCR:${n} 个循环,${M.copies(n)} 个拷贝`; }
      default: return '';
    }
  },
});
