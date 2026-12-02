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
      case 'cover': return `世界 ${M.WORLD.pop} 十億人(${M.WORLD.year})
移民 ${M.WORLD.migrants} 百萬人,${M.WORLD.migShare}%(${M.WORLD.migYear})`;
      case 'dist': return `埃及,每平方公里人數:${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `第 ${f1(t)} 年   ${n(p)} 千人
超過容量:${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `扶養比:${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
年齡 ${M.BANDS[k]}:${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}:CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `約 ${Math.round(M.double70(r))} 年後加倍` : "自然減少"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `階段 ${M.stageOf(x) + 1}:每 1,000 人出生 ${f1(M.dtmCbr(x))}、死亡 ${f1(M.dtmCdr(x))}
自然增加 ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   人口 ${f1(M.dtmPop(x))} × 階段 1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `模型,期間 ${k}:人口 ${M.mPop(k)} 倍 · 糧食 ${M.mFood(k)} 倍
${Y(y)}:人口 ${Math.round(M.popIdx(y))} · 穀物 ${Math.round(M.cerIdx(y))}(1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   中國:每位女性 ${f2(M.at(M.CHINA_TFR, y))} 名子女` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)} 年 · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   65 歲以上:日本 ${f1(M.oldAt('Japan', y))}% · 義大利 ${f1(M.oldAt('Italy', y))}%
日本:每位 65 歲以上者對應 ${f1(M.at(M.WORKERS['Japan'], y))} 位 15–64 歲的人`; }
      case 'causes': return `移民:${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')} / ${M.MOVERS.length}`;
      case 'forced': return `難民,2024 年底:來自 ${M.nm(M.REF_TOP[0][0])} ${M.REF_TOP[0][1]} 百萬 · 位於 ${M.HOST_TOP[0][0]} ${M.HOST_TOP[0][1]} 百萬
境內流離失所者:${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} 百萬`;
      case 'effects': return `僑匯,占 GDP 的 %:${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
阿聯:移民 ${M.MIGSHARE['United Arab Emirates']}%,每 100 名女性有 ${Math.round(M.COMP['United Arab Emirates'].sexRatio)} 名男性`;
      default: return '';
    }
  },
});
