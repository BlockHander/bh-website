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
      case 'commons': { const n = M.cows(c); return `${n} cows   ${F(M.perCow(n), 1)} L each   ${r(M.total(n))} L in all\none more cow: owner ${F(M.gainToHerder(n), 1)} L, pasture ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `trees standing ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} of ${M.N_TREES}\n${s.rain > 0.05 ? 'rain: the bare block erodes' : up ? (s.u > 0.5 ? 'the block regrowing' : 'forest intact') : 'block cleared'}`; }
      case 'green': { const y = M.grYear(c); return `year ${Math.round(y)}\nworld cereal yield ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `nitrogen applied ${M.FERT.applied} kg/ha\ntaken up ${M.N_UPTAKE}   leached or washed off ${M.N_LOST}`;
      case 'irrig': return `lost: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}\nagriculture uses about ${pc(M.AG_SHARE)} of human freshwater`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `generation ${gg}\nresistant ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} animals, confined, fed grain and soy\npasture: the same ${M.CAFO.n}, on far more land`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `grazed without rest: grass ${pc(M.overGrass(u))}\nrotational: herd in paddock ${M.padHerd(u) + 1}, every paddock ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `year ${F(t, 1)}   stock ${r(N)} thousand t\nregrowth ${r(M.regrow(N))}   catch ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? 'backfill and reclamation' : `strip ${s.k + 1} of ${M.STRIP.n}`}\nore ${F(100 * M.ORE.grade, 1)}% metal: ${M.rockPer(M.ORE.grade)} t ore per t metal`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `water table at the well ${F(w, 2)} m\nsalt water ${r(M.iface(M.GH.well, h))} m down   well ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `footprint ${M.FOOT.per} gha   biocapacity ${M.FOOT.bio} gha per person\n${F(M.EARTHS, 2)} Earths   day ${Math.floor(M.footDay(c)) + 1} of 365`;
      case 'yield': return `regrowth ${M.YLD.R}/yr   harvest ${r(M.harvest(c))}/yr\nstock ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} runoff ${String(v.run).padStart(2)}%   infiltration ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `day ${Math.round(d)}   aphids ${r(M.aphids(d))} per plant\nthreshold ${M.IPM.thr}   no control: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return 'rows downhill: soil carried off\nterraces: water held on each step';
      case 'aqua': return `aquaculture: ${pc(M.AQUA.share)} of aquatic animal production (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} trees, ${m} marked for cutting\nfuel on the floor ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
