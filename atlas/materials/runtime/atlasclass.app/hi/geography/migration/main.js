// Chapter 2 of AP Human Geography: population and migration (Unit 2), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), n = x => Math.round(x).toLocaleString('en-US'), Y = y => Math.floor(y);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 16.8 : clock }),   // 0.7 of every run: each scene drawn in full
  readout({ c }, page) {
    switch (page.scene) {
      case 'cover': return `विश्व ${M.WORLD.pop} अरब लोग (${M.WORLD.year})
प्रवासी ${M.WORLD.migrants} मिलियन, ${M.WORLD.migShare}% (${M.WORLD.migYear})`;
      case 'dist': return `मिस्र, प्रति km² लोग: ${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `वर्ष ${f1(t)}   ${n(p)} हज़ार लोग
क्षमता से अधिक: ${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `निर्भरता अनुपात: ${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
आयु ${M.BANDS[k]}: ${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}: CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `लगभग ${Math.round(M.double70(r))} वर्षों में दोगुना` : "प्राकृतिक ह्रास"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `चरण ${M.stageOf(x) + 1}: प्रति 1,000 पर जन्म ${f1(M.dtmCbr(x))}, मृत्यु ${f1(M.dtmCdr(x))}
प्राकृतिक वृद्धि ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   जनसंख्या ${f1(M.dtmPop(x))} × चरण 1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `मॉडल, अवधि ${k}: लोग ${M.mPop(k)}× · भोजन ${M.mFood(k)}×
${Y(y)}: लोग ${Math.round(M.popIdx(y))} · अनाज ${Math.round(M.cerIdx(y))} (1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   चीन: प्रति महिला ${f2(M.at(M.CHINA_TFR, y))} बच्चे` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)} वर्ष · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   आयु 65+: जापान ${f1(M.oldAt('Japan', y))}% · इटली ${f1(M.oldAt('Italy', y))}%
जापान: 65+ आयु के हर व्यक्ति पर 15–64 आयु के ${f1(M.at(M.WORKERS['Japan'], y))} लोग`; }
      case 'causes': return `प्रवासी: ${M.MOVERS.length} में से ${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')}`;
      case 'forced': return `शरणार्थी, 2024 के अंत में: ${M.nm(M.REF_TOP[0][0])} से ${M.REF_TOP[0][1]} M · ${M.HOST_TOP[0][0]} में ${M.HOST_TOP[0][1]} M
आंतरिक रूप से विस्थापित: ${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} M`;
      case 'effects': return `धन-प्रेषण, GDP का %: ${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
UAE: ${M.MIGSHARE['United Arab Emirates']}% प्रवासी, प्रति 100 महिलाओं पर ${Math.round(M.COMP['United Arab Emirates'].sexRatio)} पुरुष`;
      default: return '';
    }
  },
});
