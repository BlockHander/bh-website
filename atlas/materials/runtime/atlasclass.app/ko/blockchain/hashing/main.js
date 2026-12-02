// Chapter 1: hash functions, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 4.6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `입력 ${M.bytesOf(M.INPUTS[k])}바이트
다이제스트 ${M.DIGEST_BITS}비트`; }
      case 'aval': { const r = M.avAt(t(s, 'aval')).rows; return `${r * M.AV_GRID}비트 중 ${M.flippedIn(r)}비트가 다름
전체: ${M.DIGEST_BITS} 중 ${M.AV_FLIP}`; }
      case 'bday': { const n = M.bdayAt(t(s, 'bday')).n; return `n = ${n}
P(충돌) = ${(100 * M.pApprox(n)).toFixed(1)}%`; }
      case 'rounds': { const r = M.roundsAt(t(s, 'rounds')); return `블록 ${r.blk + 1} / ${M.LONG_BLOCKS}
라운드 ${r.round} / ${M.ROUNDS}`; }
      case 'chain': { const c = M.chainAt(t(s, 'chain')); return c.edit > 0.5 ? `기록 ${M.TAMPER.k + 1} 수정됨
포인터 ${M.brokenLink + 1} 끊어짐` : "모든 포인터가 일치한다"; }
      case 'merkle': { const u = M.merkleAt(t(s, 'merkle')).up; return `증명: 해시 ${M.PROOF.length}개
${u >= M.DEPTH ? "루트가 일치한다" : `레벨 ${Math.floor(u)} / ${M.DEPTH}`}`; }
      case 'commit': { const c = M.commitAt(t(s, 'commit')); return `commitment ${M.C_HASH.slice(0, 8)}\n${c.check >= 1 ? "열림: 일치" : c.send >= 1 ? "게시됨, 봉인됨" : 'sealing'}`; }
    }
    return '';
  },
});
