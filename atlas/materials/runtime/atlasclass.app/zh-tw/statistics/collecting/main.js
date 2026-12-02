// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `選取中… ${k} / ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `${n} 人的簡單隨機樣本:編號 001–${M.N},使用隨機數字`),
  strat: methodLine('strat', M.STRAT.flat(), `分層抽樣:每個年級各抽 ${M.STRAT_N} 人`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `第 ${k + 1} 個樣本,共 ${M.KPOP} 個:${n} 人中有 ${Math.round(M.PHATS[k] * n)} 人有駕照,p̂ = ${f2(M.PHATS[k])}
母數 p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `休息充足,喝咖啡 | 不喝
自行選擇:${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    隨機分配:${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}:p̂ 的平均數 ${f2(S.m)}`).join('\n');
      case 'exp': return `咖啡因 x̄ = ${f1(M.MCAF)} ms   安慰劑 x̄ = ${f1(M.MPLA)} ms
差 ${f1(M.DIFF)} ms`;
      case 'block': return `區集 1,喝咖啡者:${M.BLOCK.drinkers / 2} 人咖啡因,${M.BLOCK.drinkers / 2} 人安慰劑
區集 2,不喝咖啡者:${(M.BLOCK.n - M.BLOCK.drinkers) / 2} 人咖啡因,${(M.BLOCK.n - M.BLOCK.drinkers) / 2} 人安慰劑`;
      case 'pairs': return `${M.PAIR_ORDER.first} 人先服用咖啡因,${M.PAIRS.n - M.PAIR_ORDER.first} 人先服用安慰劑
平均差(安慰劑 − 咖啡因)${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `重新洗牌 ${k} / ${M.RAND.R} 次
不小於觀察到的 ${f1(M.DIFF)} ms:${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "隨機選取 → 可推論到母體\n隨機分派 → 可得出因果關係";
    }
    return '';
  },
});
