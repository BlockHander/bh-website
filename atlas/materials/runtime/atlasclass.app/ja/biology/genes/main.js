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
      case 'dna': return `1回転あたり ${M.HELIX.turn} bp   1 bp あたり ${M.HELIX.rise} nm
${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}° 回転`;
      case 'fork': { const o = M.okazaki(Math.floor(c / M.FORK.T), c); return `リーディング鎖：連続的
最新の岡崎フラグメント ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% 合成済み`; }
      case 'tx': { const t = M.txState(c), k = Math.round(t.u * G.mrna.length); return `RNA 合成 ${k} / ${G.mrna.length} nt
pre-mRNA ${M.PRE_NT} nt → mRNA ${M.EXON_NT} nt + キャップ + 尾部`; }
      case 'tl': { const S = M.tlState(c), a = S.stage === 'init' ? "AUG（P 部位）" : `${C[S.p + 1]} → ${M.CODE[C[S.p + 1]]}`; return `A 部位：${a}
ポリペプチド：${G.protein.slice(0, S.chain).join('-')}`; }
      case 'lac': { const L = M.lacState(c); return `ラクトース ${L.lact > 0.5 ? 'present' : 'absent'}   リプレッサー ${L.off > 0.5 ? 'off' : 'on'} オペレーター
lacZYA ${L.txOn ? 'transcribed' : 'off'}`; }
      case 'spec': { const S = M.specState(c); return `ヒストン ${S.open > 0.5 ? 'acetylated' : "アセチル化されていない"}   アクチベーター ${S.loop > 0.5 ? 'bound' : 'absent'}
転写 ${S.tx && S.loop > 0.9 ? 'on' : 'off'}`; }
      case 'mut': { const { m } = M.mutState(c); return `${m.name}\n${m.protein.join('-')}`; }
      case 'bio': { const n = Math.min(Math.floor(M.pcrCycle(c)), M.PCR.cycles); return `ゲル電気泳動 ${Math.round(100 * M.gelU(c))}%
PCR：${n} サイクル、${M.copies(n)} コピー`; }
      default: return '';
    }
  },
});
