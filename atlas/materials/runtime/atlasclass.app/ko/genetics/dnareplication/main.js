// Chapter 3: DNA and its replication, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pct = x => `${Math.round(x * 100)}%`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still moment: phage DNA inside, the second generation's bands, the fork half made
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'helix': return `한 바퀴당 ${M.HELIX.turn} bp   bp당 ${M.HELIX.rise} nm
${Math.round(((M.helixTurn(c) * 180 / Math.PI) % 360 + 360) % 360)}° 회전`;
      case 'phage': { const u = M.phase(c, M.PHAGE.run); return `${u < M.PHAGE.inject[0] ? 'attached' : u < M.PHAGE.blend[0] ? "DNA 주입 중" : "믹서로 분리: 껍질 제거됨"}
³²P 안쪽 · ³⁵S 바깥쪽`; }
      case 'ms': { const n = M.genAt(c), r = M.semi(n); return `¹⁴N 배지에서 ${n}세대
무거운 것 ${pct(r.heavy)}   중간 ${pct(r.hybrid)}   가벼운 것 ${pct(r.light)}`; }
      case 'fork': { const u = M.phase(c, M.FORK.run); return `오카자키 절편 시작 ${M.FRAGS.filter(x => u > x[2]).length} / ${M.FRAGS.length}
연결 완료 ${M.FRAGS.filter((x, j) => M.sealed(j, u)).length}`; }
      case 'ori': return `원형 염색체 복제 ${Math.round(100 * M.circleDone(M.phase(c, M.ORI.run)))}%
대장균 ≈ ${Math.round(M.ECOLI_S / 60)}분(복제 분기점 2개일 때)`;
      case 'telo': return `반복 서열 추가 ${Math.floor(M.teloAdded(M.phase(c, M.TELO.run)))} / ${M.TELO.adds}
5′-${M.TELO.repeat}-3′`;
    }
    return '';
  },
});
