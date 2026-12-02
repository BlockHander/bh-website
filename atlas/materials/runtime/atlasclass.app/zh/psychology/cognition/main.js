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
      case 'stores': return `${M.STORE.n} 个刺激 → ${M.STORE_ATT} 个被注意 → ${M.STORE_LTM} 个被编码
多重存储模型示意图`;
      case 'gestalt': { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return `${g.name}
${M.GRID * M.GRID} 个相同的圆盘`; }
      case 'attend': return `传球次数：${M.passCount(M.U(s, 'attend'))}
约一半的人注意到了大猩猩`;
      case 'depth': { const d = M.depthD(M.U(s, 'depth')); return `距离 ${d.toFixed(1)} 单位
辐合角 ${M.convergence(d).toFixed(0)}°`; }
      case 'proto': { const p = M.PROBES[M.part(s, 'proto', 3).k]; return `${p.name}是鸟吗？
${p.yes ? 'yes, ' : ''}${p.speed}`; }
      case 'search': { const p = M.part(s, 'search', 2); return `${p.k ? 'heuristic' : 'algorithm'}：检查 ${M.searchOpen(p.k, p.u)} 次
共 ${M.SEARCH.n} 种可能`; }
      case 'coins': { const n = M.flipsLanded(M.U(s, 'coins')); return `${n ? `run: ${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : 'flipping'}
下一次抛掷：正面概率 ${pc(M.P_HEADS)}`; }
      case 'wm': return `中央执行系统 → ${M.WM[M.part(s, 'wm', 2).k].name.toLowerCase()}
${M.WM[M.part(s, 'wm', 2).k].text}`;
      case 'chunk': return M.chunkW(M.U(s, 'chunk')) < 0.5 ? `${M.LETTERS.length} 个字母
广度 ${M.MILLER.span} ± ${M.MILLER.pm}` : `${M.CHUNKS.length} 个组块
广度 ${M.MILLER.span} ± ${M.MILLER.pm}`;
      case 'serial': return M.serialU(M.U(s, 'serial')).late > 0.5 ? "延迟之后：近因效应消失\n假设数据" : "立即回忆：首因效应和近因效应\n假设数据";
      case 'decay': { const t = M.decayT(M.U(s, 'decay')); return `延迟 ${t.toFixed(1)} 秒，复述被阻断
回忆 ${Math.round(M.recallAt(t))}%（示意）`; }
      case 'context': return `同一地点：${M.CTX.filter(c => c.learn === c.test).map(c => c.words).join(', ')} 个词
不同地点：${M.CTX.filter(c => c.learn !== c.test).map(c => c.words).join(', ')}（假设）`;
      case 'forget': { const k = M.ebbShown(M.U(s, 'forget')); return k ? `${M.EBB_T[k - 1]}后：节省 ${M.EBB[k - 1][1]}%
艾宾浩斯，1885` : "重学时的节省率\n艾宾浩斯，1885"; }
      case 'interfere': { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return `${g.name}\n${g.text}`; }
      case 'loftus': return `看到了碎玻璃（实际上没有）
${M.GLASS.map(g => `${g.verb}: ${g.yes}/${g.n}`).join(' · ')}`;
      case 'g': return "每个分数 = g + s\n示意图";
      case 'normal': { const b = M.BANDS[M.part(s, 'normal', 3).k]; return `${M.IQ.mean - b.k * M.IQ.sd}–${M.IQ.mean + b.k * M.IQ.sd}：占分数的 ${b.pct}%
平均数 ${M.IQ.mean}，标准差 ${M.IQ.sd}`; }
      case 'target': return "彼此靠近：信度高\n命中靶心：效度高";
    }
    return '';
  },
});
