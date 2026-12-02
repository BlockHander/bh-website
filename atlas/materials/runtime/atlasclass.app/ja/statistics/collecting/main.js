// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `選択中… ${k} / ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `${n} 人の単純無作為抽出：ラベル 001–${M.N}、乱数表`),
  strat: methodLine('strat', M.STRAT.flat(), `層別抽出：各学年から ${M.STRAT_N} 人`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `標本 ${k + 1} / ${M.KPOP}：${n} 人中 ${Math.round(M.PHATS[k] * n)} 人が免許をもつ、p̂ = ${f2(M.PHATS[k])}
母数 p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `よく眠れた人、コーヒー | なし
自分で選択：${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    無作為：${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}：p̂ の平均 ${f2(S.m)}`).join('\n');
      case 'exp': return `カフェイン x̄ = ${f1(M.MCAF)} ms   プラセボ x̄ = ${f1(M.MPLA)} ms
差 ${f1(M.DIFF)} ms`;
      case 'block': return `ブロック1、コーヒーを飲む人：カフェイン ${M.BLOCK.drinkers / 2}、プラセボ ${M.BLOCK.drinkers / 2}
ブロック2、飲まない人：カフェイン ${(M.BLOCK.n - M.BLOCK.drinkers) / 2}、プラセボ ${(M.BLOCK.n - M.BLOCK.drinkers) / 2}`;
      case 'pairs': return `カフェインを先に取った人 ${M.PAIR_ORDER.first}、プラセボを先に取った人 ${M.PAIRS.n - M.PAIR_ORDER.first}
平均の差（プラセボ − カフェイン）${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `再シャッフル ${k} / ${M.RAND.R}
観測された ${f1(M.DIFF)} ms 以上：${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "無作為抽出 → 母集団に一般化できる\n無作為割り付け → 因果関係";
    }
    return '';
  },
});
