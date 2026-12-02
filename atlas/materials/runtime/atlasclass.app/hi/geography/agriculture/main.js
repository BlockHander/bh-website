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
      case 'cover': { const [k, , , w] = M.AG_PINS[M.agPin(c)]; return `कृषि में श्रमिक, 2023: विश्व ${M.AG_WORLD}%
${w} ${M.AGEMP[k]}%`; }
      case 'systems': { const s = M.SYSTEMS[M.systemsLit(c)]; return `${s.name}: ${s.kind}, ${s.econ}\n${s.what}`; }
      case 'survey': { const k = M.calls[M.metesAt(c).k]; return `कॉल: ${k.ns} ${k.deg}° ${k.ew}, ${k.rods} रॉड, से ${k.to}
सेक्शन ${M.surveyOrder(c)} में से ${M.PLSS.sections}, प्रत्येक ${M.PLSS.acres} एकड़`; }
      case 'hearths': { const x = M.exchangeU(c); return x > 0.05 ? `${M.COLUMBUS} के बाद: कोलंबियन एक्सचेंज` : `${n(Math.round(M.hearthAgo(c) / 100) * 100)} वर्ष पहले
उद्गम क्षेत्र कृषि करते हैं: ${M.HEARTHS.filter(h => h.ago >= M.hearthAgo(c)).length} में से ${M.HEARTHS.length}`; }
      case 'second': { const y = M.secondYear(c); return `${Y(y)}   किसान अमेरिकी श्रमिकों के ${M.at(M.FARMERS, y).toFixed(1)}%
100 बुशल गेहूँ: ${y < 1830 ? '—' : `लगभग ${Math.round(M.at(M.WHEAT_H, y))} श्रम-घंटे`}`; }
      case 'green': { const y = Math.min(Math.floor(M.greenYear(c) / 10) * 10, 2020); return `भारत का गेहूँ, ${y}–${String(y + 1).slice(2)}: ${M.at(M.WHEAT_IN, y)} मिलियन टन
1960–61 में ${M.val(M.WHEAT_IN, 1960)} मिलियन टन`; }
      case 'regions': { const p = M.PLACES[M.placeAt(c).k]; return `${p.name}: ${String(p.t).replace('-', '−')} °C, प्रति वर्ष ${n(p.p)} mm
${p.farm}`; }
      case 'spatial': { const u = M.smooth(0.1, 0.9, M.farmsU(c)), a = M.FARMS[1935], b = M.FARMS[2022]; return `अमेरिकी खेत ${(a.n + (b.n - a.n) * u).toFixed(1)} मिलियन, औसत ${Math.round(a.acres + (b.acres - a.acres) * u)} एकड़
(1935 → 2022)`; }
      case 'thunen': { const k = M.freightK(c), d = M.probeD(c), b = M.best(d, k); return `${Math.round(d)} km दूर: ${b ? `${b.name.toLowerCase()}, $${Math.round(M.rent(b, d, k))} प्रति हेक्टेयर` : 'wilderness'}
माल-भाड़ा आरंभ का ${Math.round(100 * k)}%: पशुपालन ${Math.round(M.edges(k)[3])} km तक`; }
      case 'global': return `हरी कॉफ़ी, ${M.COFFEE_YEAR}: ${(M.COFFEE_WORLD / 1e6).toFixed(1)} मिलियन टन
ब्राज़ील ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Brazil']))}%, वियतनाम ${Math.round(100 * M.coffeeShare(M.COFFEE_T['Vietnam']))}%`;
      case 'impacts': return `बिना जल निकासी के ${Math.round(M.SALT.years * M.saltU(c))} वर्ष सिंचाई
पानी के वाष्पित होने पर नमक सतह पर रह जाता है`;
      case 'challenges': return `सुपरमार्केट C ${M.storeOpen(c) > 0.98 ? 'open' : M.storeOpen(c) < 0.02 ? 'closed' : 'closing'}
मछली ${M.FISH.year}: पालित ${M.FISH.farmed}, पकड़ी गई ${M.FISH.caught} मिलियन टन`;
      case 'women': return `महिलाएँ: कृषि श्रमिकों का ${M.WOMEN.labor}% (विकासशील देश)
महिलाओं की उपज पुरुषों से ${Math.round(100 * (1 - (1 + M.gapU(c) * M.WGAP / 100) / (1 + M.WGAP / 100)))}% कम`;
      default: return '';
    }
  },
});
