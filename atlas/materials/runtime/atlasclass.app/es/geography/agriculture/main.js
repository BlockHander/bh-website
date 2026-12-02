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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `trabajadores en la agricultura, 2023: mundo ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `tramo: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} pértigas, hasta ${k.to}
sección ${M.surveyOrder(c)} de ${M.PLSS.sections}, ${M.PLSS.acres} acres cada una`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `después de ${M.COLUMBUS}: el intercambio colombino` : `hace ${n(Math.round(M.hearthAgo(c) / 100) * 100)} años
focos de origen de la agricultura: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} de ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   los agricultores son el ${M.at(M.FARMERS, y).toFixed(1)}% de los trabajadores de EE. UU.
100 bushels de trigo: ${y < 1830 ? '—' : `unas ${Math.round(M.at(M.WHEAT_H, y))} horas de trabajo`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `trigo de la India, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} millones de t
${M.val(M.WHEAT_IN, 1960)} millones de t en 1960–61`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm al año
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `granjas de EE. UU.: ${(a.n + (b.n - a.n) * u).toFixed(1)} millones, promedio de ${Math.round(a.acres + (b.acres - a.acres) * u)} acres
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `a ${Math.round(d)} km: ${b ? `${b.name.toLowerCase()}, $${Math.round(M.rent(b, d, k))} por ha` : 'wilderness'}
flete: ${Math.round(100 * k)}% del inicial: la ganadería llega hasta ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `café verde, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} millones de t
Brasil ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, Vietnam ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} años de riego sin drenaje
la sal queda en la superficie al evaporarse el agua`;
      case 'challenges': return `supermercado C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
pescado ${M.FISH.year}: de cultivo ${M.FISH.farmed}, de captura ${M.FISH.caught} millones de t`;
      case 'women': return `mujeres: ${M.WOMEN.labor}% de los trabajadores agrícolas (países en desarrollo)
el rendimiento de las mujeres es ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% menor que el de los hombres`;
      default: return '';
    }
  },
});
