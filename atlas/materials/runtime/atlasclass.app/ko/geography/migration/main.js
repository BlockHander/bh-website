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
      case 'cover': return `세계 인구 ${M.WORLD.pop}십억 명(${M.WORLD.year})
이주민 ${M.WORLD.migrants}백만 명, ${M.WORLD.migShare}%(${M.WORLD.migYear})`;
      case 'dist': return `이집트, km²당 인구: ${M.DENSITY.map(d => `${d.short} ${n(d.v)}`).join(' · ')}`;
      case 'cap': { const t = M.townT(c), p = M.townPop(t), over = M.TOWN.services.filter(s => p > s.cap).map(s => s.name.toLowerCase()); return `${f1(t)}년째   ${n(p)}천 명
수용 능력 초과: ${over.length ? over.join(', ') : 'none'}`; }
      case 'comp': { const k = Math.max(M.pyrLit(c), 0); return `부양비: ${M.PYRS.map(p => `${p.name} ${Math.round(M.COMP[p.c].dr)}`).join(' · ')}
${M.BANDS[k]}세: ${M.PYRS.map(p => `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / M.COMP[p.c].tot)}%`).join(' · ')}`; }
      case 'dyn': { const k = M.FEATURE[M.featureAt(c)], r = M.RNI[k]; return `${M.nm(k)}: CBR ${f1(M.CBR[k])} − CDR ${f1(M.CDR[k])} → RNI ${f2(r)}%
${r > 0 ? `약 ${Math.round(M.double70(r))}년마다 두 배` : "자연 감소"}   TFR ${f2(M.TFR[k])}`; }
      case 'dtm': { const x = M.dtmX(c); return `${M.stageOf(x) + 1}단계: 출생 ${f1(M.dtmCbr(x))}, 사망 ${f1(M.dtmCdr(x))}(1,000명당)
자연 증가 ${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%   인구 ${f1(M.dtmPop(x))} × 1단계`; }
      case 'malthus': { const k = Math.floor(M.malN(c) + 1e-9), y = M.malYear(c); return `모형, ${k}기: 인구 ${M.mPop(k)}× · 식량 ${M.mFood(k)}×
${Y(y)}: 인구 ${Math.round(M.popIdx(y))} · 곡물 ${Math.round(M.cerIdx(y))}(1961 = 100)`; }
      case 'policy': { const y = M.polYear(c); return `${Y(y)}${y >= 1950 ? `   중국: 여성당 자녀 ${f2(M.at(M.CHINA_TFR, y))}명` : ''}`; }
      case 'women': { const y = M.womYear(c); return `${Y(y)}   ${Object.keys(M.PATHS).map(k => { const [a, b] = M.pathAt(M.PATHS[k], y); return `${k} ${f1(a)}년 · TFR ${f2(b)}`; }).join('   ')}`; }
      case 'aging': { const y = M.ageYear(c); return `${Y(y)}   65세 이상: 일본 ${f1(M.oldAt('Japan', y))}% · 이탈리아 ${f1(M.oldAt('Italy', y))}%
일본: 65세 이상 한 명당 15–64세 ${f1(M.at(M.WORKERS['Japan'], y))}명`; }
      case 'causes': return `이주민: ${M.MOVERS.length} 중 ${['near', 'between', 'far'].map((t, d) => `${t} ${M.MOVE_COUNT[d]}`).join(' · ')}`;
      case 'forced': return `난민, 2024년 말: ${M.nm(M.REF_TOP[0][0])} 출신 ${M.REF_TOP[0][1]} M · ${M.HOST_TOP[0][0]} 체류 ${M.HOST_TOP[0][1]} M
국내 실향민: ${M.nm(M.IDP_TOP[0][0])} ${M.IDP_TOP[0][1]} M`;
      case 'effects': return `해외 송금, GDP 대비 %: ${M.REMIT_TOP.slice(0, 3).map(([k, v]) => `${k} ${v}`).join(' · ')}
UAE: 이주민 ${M.MIGSHARE['United Arab Emirates']}%, 여성 100명당 남성 ${Math.round(M.COMP['United Arab Emirates'].sexRatio)}명`;
      default: return '';
    }
  },
});
