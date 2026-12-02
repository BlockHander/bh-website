// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `正在抽取…… ${k} / ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `${n} 人的简单随机样本:编号 001–${M.N},使用随机数字`),
  strat: methodLine('strat', M.STRAT.flat(), `分层抽样:每个年级抽取 ${M.STRAT_N} 人`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `第 ${k + 1} 个样本,共 ${M.KPOP} 个:${n} 人中有 ${Math.round(M.PHATS[k] * n)} 人有驾照,p̂ = ${f2(M.PHATS[k])}
总体参数 p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `休息充足,喝咖啡 | 不喝
自己选择:${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    随机分配:${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}:p̂ 的均值 ${f2(S.m)}`).join('\n');
      case 'exp': return `咖啡因组 x̄ = ${f1(M.MCAF)} ms   安慰剂组 x̄ = ${f1(M.MPLA)} ms
差值 ${f1(M.DIFF)} ms`;
      case 'block': return `区组 1,喝咖啡的人:咖啡因组 ${M.BLOCK.drinkers / 2} 人,安慰剂组 ${M.BLOCK.drinkers / 2} 人
区组 2,不喝咖啡的人:咖啡因组 ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} 人,安慰剂组 ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} 人`;
      case 'pairs': return `${M.PAIR_ORDER.first} 人先服咖啡因,${M.PAIRS.n - M.PAIR_ORDER.first} 人先服安慰剂
平均差值(安慰剂 − 咖啡因)${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `重新随机分组 ${k} / ${M.RAND.R} 次
不小于观察到的 ${f1(M.DIFF)} ms 的次数:${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "随机抽样 → 可推广到总体\n随机分配 → 可得出因果关系";
    }
    return '';
  },
});
