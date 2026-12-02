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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `workers in agriculture, 2023: world ${M.AG_WORLD}%\n${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `call: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rods, to ${k.to}\nsection ${M.surveyOrder(c)} of ${M.PLSS.sections}, ${M.PLSS.acres} acres each`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `after ${M.COLUMBUS}: the Columbian Exchange` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} years ago\nhearths farming: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} of ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   farmers ${M.at(M.FARMERS, y).toFixed(1)}% of US workers\n100 bushels of wheat: ${y < 1830 ? '—' : `about ${Math.round(M.at(M.WHEAT_H, y))} labor-hours`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `India’s wheat, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} million t\n${M.val(M.WHEAT_IN, 1960)} million t in 1960–61`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm a year\n${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `US farms ${(a.n + (b.n - a.n) * u).toFixed(1)} million, average ${Math.round(a.acres + (b.acres - a.acres) * u)} acres\n(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `${Math.round(d)} km out: ${b ? `${b.name.toLowerCase()}, $${Math.round(M.rent(b, d, k))} per ha` : 'wilderness'}\nfreight ${Math.round(100 * k)}% of the start: ranching out to ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `green coffee, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} million t\nBrazil ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, Vietnam ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} years of irrigation without drainage\nsalt left at the surface as the water evaporates`;
      case 'challenges': return `supermarket C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}\nfish ${M.FISH.year}: farmed ${M.FISH.farmed}, caught ${M.FISH.caught} million t`;
      case 'women': return `women: ${M.WOMEN.labor}% of farm workers (developing countries)\nwomen’s yields ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% below men’s`;
      default: return '';
    }
  },
});
