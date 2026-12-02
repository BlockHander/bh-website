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
      case 'plates': return `擴張 ${M.SPREAD.rate} cm/yr   洋脊到海溝 ${r(M.RIDGE_KM)} km
抵達海溝的海底年齡為 ${M.TRENCH_AGE} 百萬年`;
      case 'soil': return `裸地 ${M.EROSION.bare} t/ha/yr:1 cm 的表土在 ${M.YEARS_PER_CM.bare} 年內流失
草地覆蓋 ${M.EROSION.grass} t/ha/yr:1 cm 需要 ${M.YEARS_PER_CM.grass} 年`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `砂 ${a}%   坋 ${b}%   黏土 ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `高度 ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `${F(p.lat, 0)}° N 的哈德里氣塊
${p.stage}`; }
      case 'shed': return `${M.STORM.km2} km² 上降下 ${F(M.STORM.cm)} cm 的雨:${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% 成為逕流:${r(M.STORM_RUNOFF)} m³ 流向出水口`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   太陽直射 ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
${M.SUN.lat}° N 的正午:太陽高度 ${F(e)}°,每 m² 為正面照射能量的 ${Math.round(100 * M.intensity(e))}%`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `上升,冷卻 ${M.RAIN.dry} °C/km` : `在雲中,冷卻 ${M.RAIN.wet} °C/km`) : y > 0.01 ? `下沉,升溫 ${M.RAIN.dry} °C/km` : "乾燥而溫暖";
        return `氣塊 ${F(M.parcelT(x), 0)} °C,位於地面上方 ${F(y)} km 高處
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `Niño 3.4 距平 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C:${M.phase(a)}   信風為正常的 ${Math.round(100 * Math.max(0, M.trades(e)))}%
斜溫層西側深 ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m,東側深 ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`; }
    }
    return '';
  },
});
