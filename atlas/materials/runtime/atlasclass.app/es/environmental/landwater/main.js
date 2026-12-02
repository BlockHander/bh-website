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
      case 'commons': { const n = M.cows(c); return `${n} vacas   ${F(M.perCow(n), 1)} L cada una   ${r(M.total(n))} L en total
una vaca más: dueño ${F(M.gainToHerder(n), 1)} L, pastizal ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `árboles en pie ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} de ${M.N_TREES}
${s.rain > 0.05 ? "lluvia: el bloque desnudo se erosiona" : up ? (s.u > 0.5 ? "el bloque rebrotando" : "bosque intacto") : "bloque talado"}`; }
      case 'green': { const y = M.grYear(c); return `año ${Math.round(y)}
rendimiento mundial de cereales ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `nitrógeno aplicado ${M.FERT.applied} kg/ha
absorbido ${M.N_UPTAKE}   lixiviado o arrastrado ${M.N_LOST}`;
      case 'irrig': return `perdido: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
la agricultura usa cerca de ${pc(M.AG_SHARE)} del agua dulce de los humanos`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `generación ${gg}
resistentes ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} animales, confinados, alimentados con grano y soya
pastizal: los mismos ${M.CAFO.n}, en mucha más tierra`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `pastoreo sin descanso: pasto ${pc(M.overGrass(u))}
rotativo: rebaño en el potrero ${M.padHerd(u) + 1}, cada potrero ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `año ${F(t, 1)}   población ${r(N)} mil t
rebrote ${r(M.regrow(N))}   captura ${M.fishCatch(t)}   RMS ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "relleno y recuperación del terreno" : `franja ${s.k + 1} de ${M.STRIP.n}`}
mineral con ${F(100 * M.ORE.grade, 1)}% de metal: ${M.rockPer(M.ORE.grade)} t de mineral por t de metal`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `nivel freático en el pozo ${F(w, 2)} m
agua salada a ${r(M.iface(M.GH.well, h))} m de profundidad   pozo ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `huella ${M.FOOT.per} hag   biocapacidad ${M.FOOT.bio} hag por persona
${F(M.EARTHS, 2)} Tierras   día ${Math.floor(M.footDay(c)) + 1} de 365`;
      case 'yield': return `rebrote ${M.YLD.R}/año   cosecha ${r(M.harvest(c))}/año
población ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} escurrimiento ${String(v.run).padStart(2)}%   infiltración ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `día ${Math.round(d)}   pulgones ${r(M.aphids(d))} por planta
umbral ${M.IPM.thr}   sin control: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "surcos cuesta abajo: el suelo se lo lleva el agua";
      case 'aqua': return `acuicultura: ${pc(M.AQUA.share)} de la producción de animales acuáticos (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} árboles, ${m} marcados para cortar
combustible en el suelo ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
