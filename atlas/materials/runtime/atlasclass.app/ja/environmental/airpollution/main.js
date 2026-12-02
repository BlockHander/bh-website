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
      case 'stack': return `一次：CO₂、SO₂、NO₂、CO、PM
二次：H₂SO₄、O₃`;
      case 'smog': { const u = M.frac(c, M.SMOG.run); return `VOCなし  オゾン ${u >= M.PH.o3 && u < M.PH.meet ? 1 : 0}
VOCあり  オゾン ${u >= M.PH.o3 && u < 0.9 ? 1 : 0}${u >= M.PH.meet ? "、保持" : ''}`; }
      case 'day': { const h = M.dayHour(c); return `${clock(h)}   NO ${Math.round(M.NO(h))}   NO₂ ${Math.round(M.NO2c(h))} ppb
O₃ ${Math.round(M.O3(h))} ppb   基準 ${M.O3_STD} ppb`; }
      case 'inv': { const k = M.invK(c), I = M.INV; return `地面 ${F(M.temp(0, k))} °C   ${I.top} m で ${F(M.temp(I.top, k))} °C
煙の上限 ${Math.round(M.ceiling(k))} m`; }
      case 'pm': return `髪の毛 ${M.PM.hair} µm   PM₁₀ ${M.PM.pm10} µm   PM₂.₅ ${M.PM.pm25} µm
髪の毛の断面は PM₂.₅ の粒子の ${M.HAIR_PM25}×`;
      case 'radon': return `地下室のラドン ${F(M.radonLevel(c))} pCi/L
EPAの対策基準 ${M.RADON.action} pCi/L   ファン ${M.fanOn(c) ? 'on' : 'off'}`;
      case 'cat': return `${M.CAT_EQ[0]}   ${M.CAT_EQ[1]}\n${M.CAT_EQ[2]}`;
      case 'esp': return `除去される粒子状物質 ≥ ${Math.round(M.ESP.eff * 100)}%
除去されるSO₂ ≥ ${Math.round(M.ESP.scrub * 100)}%`;
      case 'acid': return `雨のpH ${M.ACID.rain}   きれいな雨 ${M.ACID.clean}
石灰岩の湖 ${F(M.lakeA(c))}   花崗岩の湖 ${F(M.lakeB(c))}`;
      case 'noise': { const r = 2 ** M.noiseLog2(c), L = M.level(r); return `距離 ${F(r)} m   音の大きさ ${F(L)} dB
安全な曝露時間 ${L > M.NOISE.limit ? `${F(M.safeHours(L), 2)} h` : `${M.NOISE.hours} 時間以上`}`; }
    }
    return '';
  },
});
