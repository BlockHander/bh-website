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
      case 'plates': return `扩张速率 ${M.SPREAD.rate} cm/yr   洋脊到海沟 ${r(M.RIDGE_KM)} km
到达海沟的海底有 ${M.TRENCH_AGE} million 年的历史`;
      case 'soil': return `裸露地面 ${M.EROSION.bare} t/ha/yr：1 cm 表土在 ${M.YEARS_PER_CM.bare} 年内流失
草地覆盖 ${M.EROSION.grass} t/ha/yr：1 cm 需 ${M.YEARS_PER_CM.grass} 年`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `砂 ${a}%   粉砂 ${b}%   黏土 ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `海拔 ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `${F(p.lat, 0)}° N 处的哈德来气团
${p.stage}`; }
      case 'shed': return `${M.STORM.km2} km² 上 ${F(M.STORM.cm)} cm 的雨：${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% 成为径流：${r(M.STORM_RUNOFF)} m³ 流向出口`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   太阳直射 ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
${M.SUN.lat}° N 处正午：太阳高度 ${F(e)}°，每 m² 获得正对照射能量的 ${Math.round(100 * M.intensity(e))}%`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `上升，降温 ${M.RAIN.dry} °C/km` : `在云中，降温 ${M.RAIN.wet} °C/km`) : y > 0.01 ? `下沉，升温 ${M.RAIN.dry} °C/km` : "干燥而温暖";
        return `气团 ${F(M.parcelT(x), 0)} °C，位于 ${F(y)} km 高的地面上方
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `Niño 3.4 距平 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C：${M.phase(a)}   信风为正常的 ${Math.round(100 * Math.max(0, M.trades(e)))}%
温跃层西部深 ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m，东部深 ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`; }
    }
    return '';
  },
});
