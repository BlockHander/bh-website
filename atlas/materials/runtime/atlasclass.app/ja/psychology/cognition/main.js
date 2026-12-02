// Chapter 2: cognition, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'stores': return `刺激 ${M.STORE.n} → 注意 ${M.STORE_ATT} → 符号化 ${M.STORE_LTM}
多重貯蔵モデルの図`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
同じ円盤 ${M.GRID * M.GRID} 個`; }
      case 'attend': return `パスの回数:${M.passCount(M.U(s, 'attend'))}
ゴリラに気づいたのは約半数`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `距離 ${d.toFixed(1)} 単位
輻輳 ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `${p.name}は鳥か?
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}:${M.searchOpen(p.k, p.u)} 回確認
全 ${M.SEARCH.n} 通りのうち`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
次の1投:表が出る確率 ${pc(M.P_HEADS)}`; }
      case 'wm': return `中央実行系 → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} 文字
範囲 ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} チャンク
範囲 ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "時間をおいたあと:新近性効果が消える\n仮想データ" : "すぐに再生:初頭効果と新近性効果\n仮想データ";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `遅延 ${t.toFixed(1)} 秒、リハーサルを妨害
再生率 ${Math.round(M.recallAt(t))}%(例示)`; }
      case 'context': return `同じ場所:${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} 語
違う場所:${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')}(仮想データ)`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `${M.EBB_T[k - 1]}後:節約率 ${M.EBB[k - 1][1]}%
エビングハウス、1885` : "再学習での節約率\nエビングハウス、1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `割れたガラスを見たと答えた(実際にはなかった)
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "各得点 = g + s\n図解";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}:得点の ${b.pct}%
平均 ${M.IQ.mean}、標準偏差 ${M.IQ.sd}`; }
      case 'target': return "まとまっている:信頼性が高い\nど真ん中:妥当性が高い";
    }
    return '';
  },
});
