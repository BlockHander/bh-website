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
      case 'plates': return `확산 ${M.SPREAD.rate} cm/년   해령에서 해구까지 ${r(M.RIDGE_KM)} km
해구에 닿는 해저의 나이 ${M.TRENCH_AGE}백만 년`;
      case 'soil': return `맨땅 ${M.EROSION.bare} t/ha/년: 표토 1 cm가 ${M.YEARS_PER_CM.bare}년 만에 사라짐
풀 덮개 ${M.EROSION.grass} t/ha/년: 1 cm가 ${M.YEARS_PER_CM.grass}년`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `모래 ${a}%   미사 ${b}%   점토 ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `고도 ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `북위 ${F(p.lat, 0)}°의 해들리 공기 덩어리
${p.stage}`; }
      case 'shed': return `${M.STORM.km2} km²에 비 ${F(M.STORM.cm)} cm: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}%가 유출되어 ${r(M.STORM_RUNOFF)} m³가 출구로 감`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   태양이 ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}의 바로 위
북위 ${M.SUN.lat}°의 정오: 태양 고도 ${F(e)}°, 정면 에너지의 ${Math.round(100 * M.intensity(e))}% (m²당)`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `상승하며 ${M.RAIN.dry} °C/km씩 냉각` : `구름 속에서 ${M.RAIN.wet} °C/km씩 냉각`) : y > 0.01 ? `하강하며 ${M.RAIN.dry} °C/km씩 가열` : "건조하고 따뜻함";
        return `공기 덩어리 ${F(M.parcelT(x), 0)} °C, 지면 높이 ${F(y)} km
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `니뇨 3.4 편차 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   무역풍 정상의 ${Math.round(100 * Math.max(0, M.trades(e)))}%
수온약층 깊이 서쪽 ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m, 동쪽 ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`; }
    }
    return '';
  },
});
