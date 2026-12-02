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
      case 'cover': return `world ${M.WORLD.pop} billion people (${M.WORLD.year})\nmigrants ${M.WORLD.migrants} million, ${M.WORLD.migShare}% (${M.WORLD.migYear})`;
      case 'dist': return `Egypt, people per km²: ${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `year ${f1(t)}   ${n(p)} thousand people\nover capacity: ${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `dependency ratio: ${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}\nages ${M.BANDS[k]}: ${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}: CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%\n${r > 0 ? `doubles in about ${Math.round(M.double70(r))} years` : 'natural decrease'}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `stage ${M.stageOf(x) + 1}: births ${f1(M.dtmCbr(x))}, deaths ${f1(M.dtmCdr(x))} per 1,000\nnatural increase ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   population ${f1(M.dtmPop(x))} × stage 1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `model, period ${k}: people ${M.mPop(k)}× · food ${M.mFood(k)}×\n${Y(y)}: people ${Math.round(M.popIdx(y))} · cereal ${Math.round(M.cerIdx(y))} (1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   China: ${f2(M.at(M.CHINA_TFR, y))} children per woman` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)} yr · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   aged 65+: Japan ${f1(M.oldAt('Japan', y))}% · Italy ${f1(M.oldAt('Italy', y))}%\nJapan: ${f1(M.at(M.WORKERS['Japan'], y))} people aged 15–64 per person 65+`; }
      case 'causes': return `migrants: ${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')} of ${M.MOVERS.length}`;
      case 'forced': return `refugees, end of 2024: from ${M.nm(M.REF_TOP[0][0])} ${M.REF_TOP[0][1]} M · in ${M.HOST_TOP[0][0]} ${M.HOST_TOP[0][1]} M\ninternally displaced: ${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} M`;
      case 'effects': return `remittances, % of GDP: ${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}\nUAE: ${M.MIGSHARE['United Arab Emirates']}% migrants, ${Math.round(M.COMP['United Arab Emirates'].sexRatio)} men per 100 women`;
      default: return '';
    }
  },
});
