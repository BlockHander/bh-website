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
      case 'stores': return `${M.STORE.n} 個刺激 → ${M.STORE_ATT} 個被注意 → ${M.STORE_LTM} 個被編碼
多重儲存模型的示意圖`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} 個相同的圓盤`; }
      case 'attend': return `已數傳球次數：${M.passCount(M.U(s, 'attend'))}
大約一半的人注意到大猩猩`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `距離 ${d.toFixed(1)} 單位
輻輳角 ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `${p.name} 是鳥嗎？
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}：檢查 ${M.searchOpen(p.k, p.u)} 次
共 ${M.SEARCH.n} 種可能`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
下一次擲出正面的機率：${pc(M.P_HEADS)}`; }
      case 'wm': return `中央執行系統 → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} 個字母
廣度 ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} 個組塊
廣度 ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "延遲之後：近因效應消失\n假設性數據" : "立即回憶：有初始效應與近因效應\n假設性數據";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `延遲 ${t.toFixed(1)} 秒，複誦被阻斷
回憶 ${Math.round(M.recallAt(t))}%（示意）`; }
      case 'context': return `相同地點：${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} 個詞
不同地點：${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')}（假設性）`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `經過 ${M.EBB_T[k - 1]}：節省 ${M.EBB[k - 1][1]}%
艾賓浩斯，1885` : "重新學習的節省率\n艾賓浩斯，1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `看到碎玻璃（其實沒有）
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "每個分數 = g + s\n示意圖";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}：占分數的 ${b.pct}%
平均數 ${M.IQ.mean}，標準差 ${M.IQ.sd}`; }
      case 'target': return "彼此靠近：信度高\n落在靶心：效度高";
    }
    return '';
  },
});
