// Chapter 3: collecting data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const n = M.POP.n;
const methodLine = (key, idx, name) => (s => { const k = M.shownOf(key, M.clk(s, key)), [len] = M.METHOD_RUN[key]; return `${name}\n${k < len ? `eligiendo… ${k} de ${len}` : `p̂ = ${f2(M.phatOf(idx))}   p = ${M.P}`}`; });
const methods = {
  srs: methodLine('srs', M.SRS_IDX, `MAS de ${n}: etiquetas 001–${M.N}, dígitos aleatorios`),
  strat: methodLine('strat', M.STRAT.flat(), `estratificado: ${M.STRAT_N} de cada grado`),
};

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pop': { const st = M.popAt(M.clk(s, 'pop')), k = Math.min(st.k, M.KPOP - 1); return `muestra ${k + 1} de ${M.KPOP}: ${Math.round(M.PHATS[k] * n)} de ${n} tienen licencia, p̂ = ${f2(M.PHATS[k])}
parámetro p = ${M.COUNT}/${M.N} = ${M.P}`; }
      case 'obs': return `bien descansados, café | ninguno
ellos eligieron: ${M.OBS_COUNTS.obs[0]} | ${M.OBS_COUNTS.obs[1]}    al azar: ${M.OBS_COUNTS.exp[0]} | ${M.OBS_COUNTS.exp[1]}`;
      case 'srs': case 'strat': return methods[page.scene](s);
      case 'bias': return M.STRIPS.map(S => `${S.name}: p̂ media ${f2(S.m)}`).join('\n');
      case 'exp': return `cafeína x̄ = ${f1(M.MCAF)} ms   placebo x̄ = ${f1(M.MPLA)} ms
diferencia ${f1(M.DIFF)} ms`;
      case 'block': return `bloque 1, bebedores de café: ${M.BLOCK.drinkers / 2} cafeína, ${M.BLOCK.drinkers / 2} placebo
bloque 2, no bebedores: ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} cafeína, ${(M.BLOCK.n - M.BLOCK.drinkers) / 2} placebo`;
      case 'pairs': return `${M.PAIR_ORDER.first} tomaron primero la cafeína, ${M.PAIRS.n - M.PAIR_ORDER.first} el placebo
diferencia media (placebo − cafeína) ${f1(M.PD_MEAN)} ms`;
      case 'rand': { const st = M.randAt(M.clk(s, 'rand')), k = st.held ? M.RAND.R : Math.min(st.k, M.RAND.R - 1) + 1; return `remezclas ${k} de ${M.RAND.R}
tan grandes como los ${f1(M.DIFF)} ms observados: ${M.RDIFFS.slice(0, k).filter(d => d >= M.DIFF).length}`; }
      case 'scope': return "selección aleatoria → generalizar a la población\nasignación aleatoria → causa y efecto";
    }
    return '';
  },
});
