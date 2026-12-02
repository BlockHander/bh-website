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
      case 'cover': return `世界 ${M.WORLD.pop}十億人（${M.WORLD.year}）
移民 ${M.WORLD.migrants}百万人、${M.WORLD.migShare}%（${M.WORLD.migYear}）`;
      case 'dist': return `エジプト、1km²あたりの人口：${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `${f1(t)}年   ${n(p)}千人
容量超過：${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `従属人口指数：${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
年齢 ${M.BANDS[k]}：${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}：CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `約${Math.round(M.double70(r))}年で倍増` : "自然減少"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `段階${M.stageOf(x) + 1}：出生 ${f1(M.dtmCbr(x))}、死亡 ${f1(M.dtmCdr(x))}（1,000人あたり）
自然増加 ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   人口 ${f1(M.dtmPop(x))} × 段階1`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `モデル、期間${k}：人口 ${M.mPop(k)}× · 食料 ${M.mFood(k)}×
${Y(y)}：人口 ${Math.round(M.popIdx(y))} · 穀物 ${Math.round(M.cerIdx(y))}（1961 = 100）`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   中国：女性1人あたり子ども${f2(M.at(M.CHINA_TFR, y))}人` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)}歳 · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   65歳以上：日本 ${f1(M.oldAt('Japan', y))}% · イタリア ${f1(M.oldAt('Italy', y))}%
日本：65歳以上1人あたり15～64歳が${f1(M.at(M.WORKERS['Japan'], y))}人`; }
      case 'causes': return `移民：${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')}（${M.MOVERS.length}のうち）`;
      case 'forced': return `難民、2024年末：${M.nm(M.REF_TOP[0][0])}から ${M.REF_TOP[0][1]}百万人 · ${M.HOST_TOP[0][0]}で ${M.HOST_TOP[0][1]}百万人
国内避難民：${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]}百万人`;
      case 'effects': return `海外送金、GDP比%：${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
UAE：移民${M.MIGSHARE['United Arab Emirates']}%、女性100人あたり男性${Math.round(M.COMP['United Arab Emirates'].sexRatio)}人`;
      default: return '';
    }
  },
});
