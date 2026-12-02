// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `escolhendo… ${k} de ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `AAS de ${n}: rótulos 001–${M.N}, dígitos aleatórios`),
  strat: methodLine('strat', M.STRAT.flat(), `estratificada: ${M.STRAT_N} de cada ano`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `amostra ${k + 1} de ${M.KPOP}: ${Math.round(M.PHATS[k] * n)} de ${n} têm carteira de motorista, p̂ = ${f2(M.PHATS[k])}
parâmetro p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `bem descansados, café | nenhum
escolheram: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    aleatório: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: média de p̂ ${f2(S.m)}`).join('\n');
      case 'exp': return `cafeína x̄ = ${f1(M.MCAF)} ms   placebo x̄ = ${f1(M.MPLA)} ms
diferença ${f1(M.DIFF)} ms`;
      case 'block': return `bloco 1, quem toma café: ${M.BLOCK.drinkers / 2} cafeína, ${M.BLOCK.drinkers / 2} placebo
bloco 2, quem não toma: ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} cafeína, ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} placebo`;
      case 'pairs': return `${M.PAIR_ORDER.first} tomaram cafeína primeiro, ${M.PAIRS.n - M.PAIR_ORDER.first} o placebo
diferença média (placebo − cafeína) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `reembaralhamentos ${k} de ${M.RAND.R}
tão grandes quanto o observado, ${f1(M.DIFF)} ms: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "seleção aleatória → generalizar para a população\natribuição aleatória → causa e efeito";
    }
    return '';
  },
});
