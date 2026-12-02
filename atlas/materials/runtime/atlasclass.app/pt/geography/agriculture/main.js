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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `trabalhadores na agricultura, 2023: mundo ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `trecho: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rods, até ${k.to}
seção ${M.surveyOrder(c)} de ${M.PLSS.sections}, ${M.PLSS.acres} acres cada`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `depois de ${M.COLUMBUS}: o Intercâmbio Colombiano` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} anos atrás
berços da agricultura: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} de ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   agricultores ${M.at(M.FARMERS, y).toFixed(1)}% dos trabalhadores dos EUA
100 bushels de trigo: ${y < 1830 ? '—' : `cerca de ${Math.round(M.at(M.WHEAT_H, y))} horas de trabalho`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `trigo da Índia, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} milhões de t
${M.val(M.WHEAT_IN, 1960)} milhões de t em 1960–61`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm por ano
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `propriedades rurais nos EUA ${(a.n + (b.n - a.n) * u).toFixed(1)} milhões, média de ${Math.round(a.acres + (b.acres - a.acres) * u)} acres
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `a ${Math.round(d)} km: ${b ? `${b.name.toLowerCase()}, US$${Math.round(M.rent(b, d, k))} por ha` : 'wilderness'}
frete ${Math.round(100 * k)}% do início: pecuária até ${Math.round(M.edges(k)[3])} km`; }
      case 'global': return `café verde, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} milhões de t
Brasil ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, Vietnã ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `${Math.round(M.SALT.years * M.saltU(c))} anos de irrigação sem drenagem
sal que fica na superfície quando a água evapora`;
      case 'challenges': return `supermercado C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
peixes ${M.FISH.year}: cultivados ${M.FISH.farmed}, capturados ${M.FISH.caught} milhões de t`;
      case 'women': return `mulheres: ${M.WOMEN.labor}% dos trabalhadores rurais (países em desenvolvimento)
produtividade das mulheres ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% menor que a dos homens`;
      default: return '';
    }
  },
});
