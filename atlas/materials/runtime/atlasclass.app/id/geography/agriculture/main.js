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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `pekerja di bidang pertanian, 2023: dunia ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `patok: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod, ke ${k.to}
section ${M.surveyOrder(c)} dari ${M.PLSS.sections}, masing-masing ${M.PLSS.acres} acre`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `setelah ${M.COLUMBUS}: Pertukaran Kolumbus` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} tahun lalu
tempat asal pertanian: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} dari ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   petani ${M.at(M.FARMERS, y).toFixed(1)}% dari pekerja AS
100 bushel gandum: ${y < 1830 ? '—' : `sekitar ${Math.round(M.at(M.WHEAT_H, y))} jam kerja`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `Gandum India, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} juta t
${M.val(M.WHEAT_IN, 1960)} juta t pada 1960–61`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm per tahun
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `Pertanian AS ${(a.n + (b.n - a.n) * u).toFixed(1)} juta, rata-rata ${Math.round(a.acres + (b.acres - a.acres) * u)} acre
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `${Math.round(d)} km ke luar: ${b ? `${b.name.toLowerCase()}, $${Math.round(M.rent(b, d, k))} per ha` : 'wilderness'}
ongkos angkut ${Math.round(100 * k)}% dari titik awal: peternakan sampai ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `kopi hijau, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} juta t
Brasil ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, Vietnam ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} tahun irigasi tanpa drainase
garam tertinggal di permukaan saat air menguap`;
      case 'challenges': return `supermarket C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
ikan ${M.FISH.year}: budi daya ${M.FISH.farmed}, tangkapan ${M.FISH.caught} juta t`;
      case 'women': return `perempuan: ${M.WOMEN.labor}% pekerja pertanian (negara berkembang)
hasil panen perempuan ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% lebih rendah daripada laki-laki`;
      default: return '';
    }
  },
});
