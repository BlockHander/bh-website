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
      case 'cover': return `dunia ${M.WORLD.pop} miliar orang (${M.WORLD.year}) migran ${M.WORLD.migrants} juta, ${M.WORLD.migShare}% (${M.WORLD.migYear})`;
      case 'dist': return `Mesir, orang per km²: ${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `tahun ${f1(t)}   ${n(p)} ribu orang melebihi kapasitas: ${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `rasio ketergantungan: ${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')} usia ${M.BANDS[k]}: ${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}: CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}% ${r > 0 ? `berlipat dua dalam sekitar ${Math.round(M.double70(r))} tahun` : "penurunan alami"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `tahap ${M.stageOf(x) + 1}: kelahiran ${f1(M.dtmCbr(x))}, kematian ${f1(M.dtmCdr(x))} per 1,000 pertambahan alami ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   penduduk ${f1(M.dtmPop(x))} × tahap 1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `model, periode ${k}: penduduk ${M.mPop(k)}× · pangan ${M.mFood(k)}× ${Y(y)}: penduduk ${Math.round(M.popIdx(y))} · serealia ${Math.round(M.cerIdx(y))} (1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   Tiongkok: ${f2(M.at(M.CHINA_TFR, y))} anak per perempuan` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)} thn · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   usia 65+: Jepang ${f1(M.oldAt('Japan', y))}% · Italia ${f1(M.oldAt('Italy', y))}% Jepang: ${f1(M.at(M.WORKERS['Japan'], y))} orang berusia 15–64 per orang berusia 65+`; }
      case 'causes': return `migran: ${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')} dari ${M.MOVERS.length}`;
      case 'forced': return `pengungsi, akhir 2024: dari ${M.nm(M.REF_TOP[0][0])} ${M.REF_TOP[0][1]} juta · di ${M.HOST_TOP[0][0]} ${M.HOST_TOP[0][1]} juta terlantar di dalam negeri: ${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} juta`;
      case 'effects': return `remitansi, % PDB: ${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')} UEA: ${M.MIGSHARE['United Arab Emirates']}% migran, ${Math.round(M.COMP['United Arab Emirates'].sexRatio)} laki-laki per 100 perempuan`;
      default: return '';
    }
  },
});
