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
      case 'stack': return `一次污染物：CO₂, SO₂, NO₂, CO, PM
二次污染物：H₂SO₄, O₃`;
      case 'smog': { const u = M.frac(c, M.SMOG.run); return `无 VOC  臭氧 ${u >= M.PH.o3 && u < M.PH.meet ? 1 : 0}
有 VOC  臭氧 ${u >= M.PH.o3 && u < 0.9 ? 1 : 0}${u >= M.PH.meet ? "，保留" : ''}`; }
      case 'day': { const h = M.dayHour(c); return `${clock(h)}   NO ${Math.round(M.NO(h))}   NO₂ ${Math.round(M.NO2c(h))} ppb
O₃ ${Math.round(M.O3(h))} ppb   标准 ${M.O3_STD} ppb`; }
      case 'inv': { const k = M.invK(c), I = M.INV; return `地面 ${F(M.temp(0, k))} °C   ${I.top} m ${F(M.temp(I.top, k))} °C
烟雾上限 ${Math.round(M.ceiling(k))} m`; }
      case 'pm': return `头发 ${M.PM.hair} µm   PM₁₀ ${M.PM.pm10} µm   PM₂.₅ ${M.PM.pm25} µm
头发的横截面是 PM₂.₅ 颗粒的 ${M.HAIR_PM25}×`;
      case 'radon': return `地下室氡 ${F(M.radonLevel(c))} pCi/L
EPA 行动水平 ${M.RADON.action} pCi/L   风扇 ${M.fanOn(c) ? 'on' : 'off'}`;
      case 'cat': return `${M.CAT_EQ[0]}   ${M.CAT_EQ[1]}\n${M.CAT_EQ[2]}`;
      case 'esp': return `颗粒物去除率 ≥ ${Math.round(M.ESP.eff * 100)}%
SO₂ 去除率 ≥ ${Math.round(M.ESP.scrub * 100)}%`;
      case 'acid': return `雨水 pH ${M.ACID.rain}   洁净雨水 ${M.ACID.clean}
石灰岩湖 ${F(M.lakeA(c))}   花岗岩湖 ${F(M.lakeB(c))}`;
      case 'noise': { const r = 2 ** M.noiseLog2(c), L = M.level(r); return `距离 ${F(r)} m   声级 ${F(L)} dB
安全暴露时间 ${L > M.NOISE.limit ? `${F(M.safeHours(L), 2)} h` : `${M.NOISE.hours} h 或更长`}`; }
    }
    return '';
  },
});
