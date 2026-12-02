// Chapter 5 of Operating Systems: concurrency, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sc_threads': return "1つのプロセス、2つのスレッド\n共有ヒープ、それぞれのスタック";
      case 'sc_race': { const k = M.raceAt(t(s, 'k_race')).k; return `ステップ ${M.ORDER.length} 中 ${k}
counter = ${k ? M.STEPS[k - 1].mem : M.START}（期待値 ${M.WANT}）`; }
      case 'sc_lock': { const l = M.lockAt(t(s, 'k_lock')); return `ロックの保持者：${M.holder(l) ?? 'nobody'}
${l.bSpin > 0.5 ? "B がスピン中" : ''}`; }
      case 'sc_cv': { const c = M.cvAt(t(s, 'k_cv')); return `カウント ${M.SLOTS} 中 ${Math.round(c.n)}
${c.full ? "生産者は眠っている" : c.empty ? "消費者は眠っている" : "どちらも実行中"}`; }
      case 'sc_sem': { const b = M.semAt(t(s, 'k_sem')).beat; return `ステップ ${b.toFixed(1)}
セマフォ = ${M.semValue(b)}`; }
      case 'sc_dead': { const d = M.deadAt(t(s, 'k_dead')); return d.half ? "1つのロック順序\nデッドロックなし" : `逆の順序
${d.second > 0.9 ? 'deadlocked' : ''}`; }
    }
    return '';
  },
});
