// Chapter 6 of Computer Architecture: pipelining, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(t(s, key), key, n);

startBook({
  no: 6, PAGES, PLATES, equations: false, clock0: 5.1,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pipe0': return `${M.STAGES.length} 段
実行中の命令 ${M.STAGES.length} 個`;
      case 'stages': { const k = M.STAGES[M.stagesAt(t(s, 'stages')).k]; return `${k}：${M.SD[k]} ps + レジスタ ${M.REG} ps
クロック ${M.TC_P} ps（以前は ${M.TC_SC} ps）`; }
      case 'diagram': return `サイクル ${cyc(s, 'diagram', M.DIAG_CYCLES)}
${M.DIAG.length} 命令：${M.DIAG_CYCLES} サイクル`;
      case 'hazard': return `サイクル ${cyc(s, 'hazard', 8)}
ストール ${M.HAZ_STALLS} サイクル`;
      case 'forward': return `サイクル ${cyc(s, 'forward', 7)}
ストール 0 サイクル`;
      case 'loaduse': return `サイクル ${cyc(s, 'loaduse', 7)}
ストール 1 サイクル`;
      case 'branch': return `サイクル ${cyc(s, 'branch', 8)}
ペナルティ ${M.BR_PENALTY} サイクル`;
      case 'predict': { const k = M.predictAt(t(s, 'predict')).k, a = M.P1[k], b = M.P2[k]; return `分岐 ${k + 1}：${b.y ? 'taken' : "分岐しない"}
1ビット ${a.ok ? 'right' : 'wrong'}   2ビット ${b.ok ? 'right' : 'wrong'}`; }
      case 'cpi': return `CPI ${M.CPI_P}
1命令あたり ${M.PS_P} ps`;
      case 'wide': return `サイクル ${cyc(s, 'wide', M.WIDE_CYCLES)}
IPC ${M.WIDE_IPC}`;
    }
    return '';
  },
});
