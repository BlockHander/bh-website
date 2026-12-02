// Chapter 4: Earth systems and resources, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const r = x => Math.round(x).toLocaleString('en-US');

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // the still: the Sun over the Tropic of Cancer, El Niño at its peak, the soil sample on sandy loam
  state: (clock, reduced) => ({ c: reduced ? M.SUN.still : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'plates': return `拡大速度 ${M.SPREAD.rate} cm/年   海嶺から海溝まで ${r(M.RIDGE_KM)} km
海溝に達する海洋底は ${M.TRENCH_AGE} 百万年前のもの`;
      case 'soil': return `裸地 ${M.EROSION.bare} t/ha/年：表土 1 cm が ${M.YEARS_PER_CM.bare} 年で失われる
草地 ${M.EROSION.grass} t/ha/年：1 cm が ${M.YEARS_PER_CM.grass} 年`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `砂 ${a}%   シルト ${b}%   粘土 ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `高度 ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `北緯 ${F(p.lat, 0)}° のハドレー循環の空気塊
${p.stage}`; }
      case 'shed': return `${M.STORM.km2} km² に ${F(M.STORM.cm)} cm の雨：${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% が流出：出口へ ${r(M.STORM_RUNOFF)} m³`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   太陽は ${dec >= 0 ? 'N' : 'S'} ${F(Math.abs(dec))}° の真上
北緯 ${M.SUN.lat}° の正午：太陽高度 ${F(e)}°、正面から受けるエネルギーの ${Math.round(100 * M.intensity(e))}%（1 m²あたり）`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `上昇して、${M.RAIN.dry} °C/km で冷える` : `雲の中では ${M.RAIN.wet} °C/km で冷える`) : y > 0.01 ? `下降して、${M.RAIN.dry} °C/km で暖まる` : "乾いて暖かい";
        return `標高 ${F(y)} km の地面の上の空気塊 ${F(M.parcelT(x), 0)} °C
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `ニーニョ3.4偏差 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C：${M.phase(a)}   貿易風は平年の ${Math.round(100 * Math.max(0, M.trades(e)))}%
水温躍層の深さは西で ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m、東で ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`; }
    }
    return '';
  },
});
