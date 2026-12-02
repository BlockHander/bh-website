// Chapter 7: atmospheric pollution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const clock = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor(h % 1 * 60)).padStart(2, '0')}`;

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 6.5 : clock, reduced }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'stack': return `1차: CO₂, SO₂, NO₂, CO, PM
2차: H₂SO₄, O₃`;
      case 'smog': { const u = M.frac(c, M.SMOG.run); return `VOC 없음  오존 ${u >= M.PH.o3 && u < M.PH.meet ? 1 : 0}
VOC 있음   오존 ${u >= M.PH.o3 && u < 0.9 ? 1 : 0}${u >= M.PH.meet ? ", 유지됨" : ''}`; }
      case 'day': { const h = M.dayHour(c); return `${clock(h)}   NO ${Math.round(M.NO(h))}   NO₂ ${Math.round(M.NO2c(h))} ppb
O₃ ${Math.round(M.O3(h))} ppb   기준 ${M.O3_STD} ppb`; }
      case 'inv': { const k = M.invK(c), I = M.INV; return `지면 ${F(M.temp(0, k))} °C   ${I.top} m ${F(M.temp(I.top, k))} °C
연기 상한 ${Math.round(M.ceiling(k))} m`; }
      case 'pm': return `머리카락 ${M.PM.hair} µm   PM₁₀ ${M.PM.pm10} µm   PM₂.₅ ${M.PM.pm25} µm
머리카락 단면은 PM₂.₅ 입자의 ${M.HAIR_PM25}배`;
      case 'radon': return `지하실 라돈 ${F(M.radonLevel(c))} pCi/L
EPA 조치 기준 ${M.RADON.action} pCi/L   팬 ${M.fanOn(c) ? 'on' : 'off'}`;
      case 'cat': return `${M.CAT_EQ[0]}   ${M.CAT_EQ[1]}\n${M.CAT_EQ[2]}`;
      case 'esp': return `제거된 입자 ≥ ${Math.round(M.ESP.eff * 100)}%
SO₂ 제거 ≥ ${Math.round(M.ESP.scrub * 100)}%`;
      case 'acid': return `빗물 pH ${M.ACID.rain}   깨끗한 빗물 ${M.ACID.clean}
석회암 호수 ${F(M.lakeA(c))}   화강암 호수 ${F(M.lakeB(c))}`;
      case 'noise': { const r = 2 ** M.noiseLog2(c), L = M.level(r); return `거리 ${F(r)} m   수준 ${F(L)} dB
안전 노출 ${L > M.NOISE.limit ? `${F(M.safeHours(L), 2)} h` : `${M.NOISE.hours}시간 이상`}`; }
    }
    return '';
  },
});
