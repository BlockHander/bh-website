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
      case 'cover': return `全世界${M.WORLD.pop}十亿人（${M.WORLD.year}）
移民${M.WORLD.migrants}百万，${M.WORLD.migShare}%（${M.WORLD.migYear}）`;
      case 'dist': return `埃及，每平方公里人口：${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `第${f1(t)}年   ${n(p)}千人
超出承载能力：${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `抚养比：${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
年龄${M.BANDS[k]}：${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}：CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `约${Math.round(M.double70(r))}年翻一番` : "自然减少"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `第${M.stageOf(x) + 1}阶段：每1,000人中出生${f1(M.dtmCbr(x))}、死亡${f1(M.dtmCdr(x))}
自然增长率${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   人口为第1阶段的${f1(M.dtmPop(x))}倍`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `模型，第${k}期：人口${M.mPop(k)}× · 粮食${M.mFood(k)}×
${Y(y)}：人口${Math.round(M.popIdx(y))} · 谷物${Math.round(M.cerIdx(y))}（1961 = 100）`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   中国：每位女性生育${f2(M.at(M.CHINA_TFR, y))}个孩子` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)}年 · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   65岁及以上：日本${f1(M.oldAt('Japan', y))}% · 意大利${f1(M.oldAt('Italy', y))}%
日本：每位65岁及以上老人对应${f1(M.at(M.WORKERS['Japan'], y))}名15–64岁的人`; }
      case 'causes': return `移民：${M.MOVERS.length}中的${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')}`;
      case 'forced': return `难民，2024年底：来自${M.nm(M.REF_TOP[0][0])}${M.REF_TOP[0][1]}百万 · 在${M.HOST_TOP[0][0]}${M.HOST_TOP[0][1]}百万
国内流离失所者：${M.nm(M.IDP_TOP[0][0])}${M.IDP_TOP[0][1]}百万`;
      case 'effects': return `侨汇，占GDP的%：${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
阿联酋：移民占${M.MIGSHARE['United Arab Emirates']}%，每100名女性对应${Math.round(M.COMP['United Arab Emirates'].sexRatio)}名男性`;
      default: return '';
    }
  },
});
