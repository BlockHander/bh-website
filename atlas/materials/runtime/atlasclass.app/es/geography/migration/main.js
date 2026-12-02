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
      case 'cover': return `mundo ${M.WORLD.pop} mil millones de personas (${M.WORLD.year})
migrantes ${M.WORLD.migrants} millones, ${M.WORLD.migShare}% (${M.WORLD.migYear})`;
      case 'dist': return `Egipto, personas por km²: ${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `año ${f1(t)}   ${n(p)} mil personas
sobre la capacidad: ${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `razón de dependencia: ${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
edades ${M.BANDS[k]}: ${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}: CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `se duplica en unos ${Math.round(M.double70(r))} años` : "disminución natural"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `etapa ${M.stageOf(x) + 1}: nacimientos ${f1(M.dtmCbr(x))}, muertes ${f1(M.dtmCdr(x))} por 1,000
incremento natural ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   población ${f1(M.dtmPop(x))} × etapa 1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `modelo, periodo ${k}: población ${M.mPop(k)}× · alimentos ${M.mFood(k)}×
${Y(y)}: población ${Math.round(M.popIdx(y))} · cereales ${Math.round(M.cerIdx(y))} (1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   China: ${f2(M.at(M.CHINA_TFR, y))} hijos por mujer` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)} años · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   de 65+: Japón ${f1(M.oldAt('Japan', y))}% · Italia ${f1(M.oldAt('Italy', y))}%
Japón: ${f1(M.at(M.WORKERS['Japan'], y))} personas de 15–64 años por persona de 65+`; }
      case 'causes': return `migrantes: ${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')} de ${M.MOVERS.length}`;
      case 'forced': return `refugiados, fines de 2024: de ${M.nm(M.REF_TOP[0][0])} ${M.REF_TOP[0][1]} M · en ${M.HOST_TOP[0][0]} ${M.HOST_TOP[0][1]} M
desplazados internos: ${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} M`;
      case 'effects': return `remesas, % del PIB: ${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
EAU: ${M.MIGSHARE['United Arab Emirates']}% migrantes, ${Math.round(M.COMP['United Arab Emirates'].sexRatio)} hombres por cada 100 mujeres`;
      default: return '';
    }
  },
});
