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
      case 'commons': { const n = M.cows(c); return `${n} lembu   ${F(M.perCow(n), 1)} L setiap satu   ${r(M.total(n))} L semuanya
satu lagi lembu: pemilik ${F(M.gainToHerder(n), 1)} L, padang ragut ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `pokok yang berdiri ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} daripada ${M.N_TREES}
${s.rain > 0.05 ? "hujan: blok yang gondol terhakis" : up ? (s.u > 0.5 ? "blok tumbuh semula" : "hutan utuh") : "blok ditebang"}`; }
      case 'green': { const y = M.grYear(c); return `tahun ${Math.round(y)}
hasil bijirin dunia ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `nitrogen yang digunakan ${M.FERT.applied} kg/ha
diserap ${M.N_UPTAKE}   larut resap atau hanyut ${M.N_LOST}`;
      case 'irrig': return `hilang: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
pertanian menggunakan kira-kira ${pc(M.AG_SHARE)} air tawar manusia`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `generasi ${gg}
rintang ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} haiwan, dikurung, diberi makan bijirin dan soya
padang ragut: ${M.CAFO.n} yang sama, di atas tanah yang jauh lebih luas`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `diragut tanpa rehat: rumput ${pc(M.overGrass(u))}
berputar: kawanan di petak ${M.padHerd(u) + 1}, setiap petak ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `tahun ${F(t, 1)}   stok ${r(N)} ribu t
pertumbuhan semula ${r(M.regrow(N))}   tangkapan ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "tambusan dan pemulihan" : `jalur ${s.k + 1} daripada ${M.STRIP.n}`}
bijih ${F(100 * M.ORE.grade, 1)}% logam: ${M.rockPer(M.ORE.grade)} t bijih bagi setiap t logam`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `aras air di telaga ${F(w, 2)} m
air masin ${r(M.iface(M.GH.well, h))} m ke bawah   telaga ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `jejak ${M.FOOT.per} gha   biokapasiti ${M.FOOT.bio} gha seorang
${F(M.EARTHS, 2)} Bumi   hari ke-${Math.floor(M.footDay(c)) + 1} daripada 365`;
      case 'yield': return `pertumbuhan semula ${M.YLD.R}/thn   tuaian ${r(M.harvest(c))}/thn
stok ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} air larian ${String(v.run).padStart(2)}%   penyusupan ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `hari ${Math.round(d)}   afid ${r(M.aphids(d))} bagi setiap pokok
ambang ${M.IPM.thr}   tiada kawalan: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "barisan menurun bukit: tanah terbawa pergi\nteres: air tertahan pada setiap anak tangga";
      case 'aqua': return `akuakultur: ${pc(M.AQUA.share)} pengeluaran haiwan akuatik (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} pokok, ${m} ditanda untuk ditebang
bahan api di lantai ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
