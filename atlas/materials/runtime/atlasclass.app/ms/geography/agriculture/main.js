// Chapter 5 of AP Human Geography: agriculture and rural land use (Unit 5), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const Y = y => Math.floor(y), n = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 21 : clock }),   // every run is 30 s; at 21 most scenes hold their fullest moment
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `pekerja dalam pertanian, 2023: dunia ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `panggilan: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod, ke ${k.to}
seksyen ${M.surveyOrder(c)} daripada ${M.PLSS.sections}, ${M.PLSS.acres} ekar setiap satu`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `selepas ${M.COLUMBUS}: Pertukaran Columbus` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} tahun lalu
pusat asal pertanian: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} daripada ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   petani ${M.at(M.FARMERS, y).toFixed(1)}% daripada pekerja AS
100 bushel gandum: ${y < 1830 ? '—' : `kira-kira ${Math.round(M.at(M.WHEAT_H, y))} jam buruh`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `Gandum India, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} juta t
${M.val(M.WHEAT_IN, 1960)} juta t pada 1960–61`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm setahun
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `Ladang AS ${(a.n + (b.n - a.n) * u).toFixed(1)} juta, purata ${Math.round(a.acres + (b.acres - a.acres) * u)} ekar
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `${Math.round(d)} km keluar: ${b ? `${b.name.toLowerCase()}, $${Math.round(M.rent(b, d, k))} setiap ha` : 'wilderness'}
angkutan ${Math.round(100 * k)}% daripada permulaan: ternakan hingga ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `kopi hijau, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} juta t
Brazil ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, Vietnam ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} tahun pengairan tanpa saliran
garam tertinggal di permukaan apabila air tersejat`;
      case 'challenges': return `pasar raya C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
ikan ${M.FISH.year}: diternak ${M.FISH.farmed}, ditangkap ${M.FISH.caught} juta t`;
      case 'women': return `wanita: ${M.WOMEN.labor}% daripada pekerja ladang (negara membangun)
hasil tuaian wanita ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% lebih rendah daripada lelaki`;
      default: return '';
    }
  },
});
