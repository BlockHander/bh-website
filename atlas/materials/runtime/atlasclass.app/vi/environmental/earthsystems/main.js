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
      case 'plates': return `tốc độ tách giãn ${M.SPREAD.rate} cm/năm   từ sống núi đến rãnh ${r(M.RIDGE_KM)} km
đáy biển đến rãnh có tuổi ${M.TRENCH_AGE} triệu năm`;
      case 'soil': return `đất trống ${M.EROSION.bare} t/ha/năm: mất 1 cm lớp đất mặt sau ${M.YEARS_PER_CM.bare} năm
phủ cỏ ${M.EROSION.grass} t/ha/năm: 1 cm sau ${M.YEARS_PER_CM.grass} năm`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `cát ${a}%   bột ${b}%   sét ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `độ cao ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `khối khí Hadley ở ${F(p.lat, 0)}° Bắc
${p.stage}`; }
      case 'shed': return `${F(M.STORM.cm)} cm mưa trên ${M.STORM.km2} km²: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% chảy tràn: ${r(M.STORM_RUNOFF)} m³ đến cửa ra`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   Mặt Trời ở thiên đỉnh tại ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
giữa trưa ở ${M.SUN.lat}° Bắc: Mặt Trời cao ${F(e)}°, ${Math.round(100 * M.intensity(e))}% năng lượng trực diện trên mỗi m²`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `bốc lên, lạnh đi ${M.RAIN.dry} °C/km` : `trong mây, lạnh đi ${M.RAIN.wet} °C/km`) : y > 0.01 ? `chìm xuống, ấm lên ${M.RAIN.dry} °C/km` : "khô và ấm";
        return `khối khí ${F(M.parcelT(x), 0)} °C trên mặt đất cao ${F(y)} km
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `dị thường Niño 3.4 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   tín phong ${Math.round(100 * Math.max(0, M.trades(e)))}% bình thường
tầng nhiệt dược sâu ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m ở phía tây, ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m ở phía đông`; }
    }
    return '';
  },
});
