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
      case 'commons': { const n = M.cows(c); return `${n} sapi   ${F(M.perCow(n), 1)} L masing-masing   ${r(M.total(n))} L seluruhnya
satu sapi lagi: pemilik ${F(M.gainToHerder(n), 1)} L, padang rumput ${F(M.changeToAll(n), 1)} L`; }
      case 'clear': { const s = M.clearAt(c), up = M.cutSize(s) > 0.5; return `pohon berdiri ${M.N_TREES - M.N_CUT + (up ? M.N_CUT : 0)} dari ${M.N_TREES}
${s.rain > 0.05 ? "hujan: petak gundul terkikis" : up ? (s.u > 0.5 ? "petak yang tumbuh kembali" : "hutan utuh") : "petak ditebang habis"}`; }
      case 'green': { const y = M.grYear(c); return `tahun ${Math.round(y)}
hasil serealia dunia ${F(M.yieldAt(y), 2)} t/ha`; }
      case 'till': return `nitrogen yang diberikan ${M.FERT.applied} kg/ha
diserap ${M.N_UPTAKE}   tercuci atau terbawa air ${M.N_LOST}`;
      case 'irrig': return `hilang: ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${pc(m.lost)}`).join('   ')}
pertanian memakai sekitar ${pc(M.AG_SHARE)} air tawar yang dipakai manusia`;
      case 'pests': { const { g, t } = M.resAt(c), gg = t < 0.6 ? g : g + 1; return `generasi ${gg}
kebal ${F(100 * M.pGen(gg), 1)}%`; }
      case 'cafo': return `CAFO: ${M.CAFO.n} hewan, dikurung, diberi pakan biji-bijian dan kedelai
padang rumput: ${M.CAFO.n} yang sama, di lahan yang jauh lebih luas`;
      case 'graze': { const u = M.frac(c / M.GRAZE.run); return `digembalai tanpa istirahat: rumput ${pc(M.overGrass(u))}
bergilir: kawanan di petak ${M.padHerd(u) + 1}, setiap petak ≥ 50%`; }
      case 'fish': { const t = Math.max(M.fishT(c), 0.05), N = M.fishN(t); return `tahun ${F(t, 1)}   stok ${r(N)} ribu t
pertumbuhan kembali ${r(M.regrow(N))}   tangkapan ${M.fishCatch(t)}   MSY ${M.MSY}`; }
      case 'mine': { const s = M.stripAt(c); return `${s.back > 0 ? "penimbunan kembali dan reklamasi" : `petak ${s.k + 1} dari ${M.STRIP.n}`}
bijih ${F(100 * M.ORE.grade, 1)}% logam: ${M.rockPer(M.ORE.grade)} t bijih per t logam`; }
      case 'urban': { const h = M.ghHead(c), w = M.table(M.GH.well, h); return `muka air tanah di sumur ${F(w, 2)} m
air asin ${r(M.iface(M.GH.well, h))} m ke bawah   sumur ${M.GH.wellDepth} m: ${M.wellSalty(h) ? 'salty' : 'fresh'}`; }
      case 'foot': return `jejak ${M.FOOT.per} gha   biokapasitas ${M.FOOT.bio} gha per orang
${F(M.EARTHS, 2)} Bumi   hari ke-${Math.floor(M.footDay(c)) + 1} dari 365`;
      case 'yield': return `pertumbuhan kembali ${M.YLD.R}/tahun   panen ${r(M.harvest(c))}/tahun
stok ${r(M.stock(c))}`;
      case 'runoff': return M.COVER.map(v => `${v.imp.padEnd(8)} limpasan ${String(v.run).padStart(2)}%   infiltrasi ${v.shallow + v.deep}%`).join('\n');
      case 'ipm': { const d = Math.max(M.ipmT(c), 0.2); return `hari ${Math.round(d)}   kutu daun ${r(M.aphids(d))} per tanaman
ambang ${M.IPM.thr}   tanpa pengendalian: ${r(M.aphidsFree(d))}`; }
      case 'terrace': return "baris menurun: tanah terbawa\nteras: air tertahan di setiap undakan";
      case 'aqua': return `akuakultur: ${pc(M.AQUA.share)} dari produksi hewan akuatik (${M.AQUA.year})`;
      case 'forest': { const m = Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, c)).filter(a => a >= M.STAND.cutAt).length; return `${M.STAND.n} pohon, ${m} ditandai untuk ditebang
bahan bakar di lantai hutan ${pc(M.fuel(c))}`; }
    }
    return '';
  },
});
