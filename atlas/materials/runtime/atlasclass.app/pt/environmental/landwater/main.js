// Chapter 5: land and water use, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 7.5 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'commons': { const n = M.cows(c); return `${n} vacas   ${F(M.perCow(n), 1)} L cada   ${r(M.total(n))} L no total
mais uma vaca: dono ${F(M.gainToHerder(n), 1)} L, pasto ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `árvores em pé ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} de ${M.N_TREES}
${s.rain > 0.05 ? "chuva: o bloco desnudo sofre erosão" : up ? (s.u > 0.5 ? "o bloco rebrotando" : "floresta intacta") : "bloco desmatado"}`; }
      case 'green': { const y = M.grYear(c); return `ano ${Math.round(y)}
rendimento mundial de cereais ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `nitrogênio aplicado ${M.FERT.applied} kg/ha
absorvido ${M.N_UPTAKE}   lixiviado ou arrastado ${M.N_LOST}`;
      case 'irrig': return `perdido: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
a agricultura usa cerca de ${pc(M.AG_SHARE)} da água doce humana`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `geração ${gg}
resistentes ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} animais, confinados, alimentados com grãos e soja
pasto: os mesmos ${M.CAFO.n}, em muito mais terra`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `pastejo sem descanso: capim ${pc(M.overGrass(u))}
rotacionado: rebanho no piquete ${M.padHerd(u) + 1}, todo piquete ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `ano ${F(t, 1)}   estoque ${r(N)} mil t
recomposição ${r(M.regrow(N))}   captura ${M.fishCatch(t)}   RMS ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "aterro e recuperação da área" : `faixa ${s.k + 1} de ${M.STRIP.n}`}
minério ${F(100 * M.ORE.grade, 1)}% de metal: ${M.rockPer(M.ORE.grade)} t de minério por t de metal`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `lençol freático no poço ${F(w, 2)} m
água salgada ${r(M.iface(M.GH.well, h))} m abaixo   poço ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `pegada ${M.FOOT.per} gha   biocapacidade ${M.FOOT.bio} gha por pessoa
${F(M.EARTHS, 2)} Terras   dia ${Math.floor(M.footDay(c)) + 1} de 365`;
      case 'yield': return `recomposição ${M.YLD.R}/ano   colheita ${r(M.harvest(c))}/ano
estoque ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} escoamento ${String(v.run).padStart(2)}%   infiltração ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `dia ${Math.round(d)}   pulgões ${r(M.aphids(d))} por planta
limiar ${M.IPM.thr}   sem controle: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "fileiras morro abaixo: solo carregado\nterraços: água retida em cada degrau";
      case 'aqua': return `aquicultura: ${pc(M.AQUA.share)} da produção de animais aquáticos (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} árvores, ${m} marcadas para corte
combustível no chão ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
