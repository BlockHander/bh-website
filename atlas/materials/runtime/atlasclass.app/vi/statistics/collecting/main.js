// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `đang chọn… ${k} trên ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `SRS gồm ${n}: nhãn 001–${M.N}, các chữ số ngẫu nhiên`),
  strat: methodLine('strat', M.STRAT.flat(), `phân tầng: ${M.STRAT_N} từ mỗi khối lớp`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `mẫu ${k + 1} trên ${M.KPOP}: ${Math.round(M.PHATS[k] * n)} trên ${n} có bằng lái, p̂ = ${f2(M.PHATS[k])}
tham số p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `ngủ đủ, uống cà phê | không uống
học sinh tự chọn: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    ngẫu nhiên: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: p̂ trung bình ${f2(S.m)}`).join('\n');
      case 'exp': return `caffeine x̄ = ${f1(M.MCAF)} ms   giả dược x̄ = ${f1(M.MPLA)} ms
chênh lệch ${f1(M.DIFF)} ms`;
      case 'block': return `khối 1, người uống cà phê: ${M.BLOCK.drinkers / 2} dùng caffeine, ${M.BLOCK.drinkers / 2} dùng giả dược
khối 2, người không uống: ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} dùng caffeine, ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} dùng giả dược`;
      case 'pairs': return `${M.PAIR_ORDER.first} dùng caffeine trước, ${M.PAIRS.n - M.PAIR_ORDER.first} dùng giả dược trước
chênh lệch trung bình (giả dược − caffeine) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `xáo trộn lại ${k} trên ${M.RAND.R}
lớn bằng giá trị quan sát được ${f1(M.DIFF)} ms: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "chọn mẫu ngẫu nhiên → suy rộng cho tổng thể\nphân công ngẫu nhiên → quan hệ nhân quả";
    }
    return '';
  },
});
