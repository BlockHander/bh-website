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
      case 'stack': return `primer: CO₂, SO₂, NO₂, CO, PM
sekunder: H₂SO₄, O₃`;
      case 'smog': { const u = M.frac(c, M.SMOG.run); return `tanpa VOC   ozon ${u >= M.PH.o3 && u < M.PH.meet ? 1 : 0}
dengan VOC  ozon ${u >= M.PH.o3 && u < 0.9 ? 1 : 0}${u >= M.PH.meet ? ", bertahan" : ''}`; }
      case 'day': { const h = M.dayHour(c); return `${clock(h)}   NO ${Math.round(M.NO(h))}   NO₂ ${Math.round(M.NO2c(h))} ppb
O₃ ${Math.round(M.O3(h))} ppb   baku mutu ${M.O3_STD} ppb`; }
      case 'inv': { const k = M.invK(c), I = M.INV; return `tanah ${F(M.temp(0, k))} °C   ${I.top} m ${F(M.temp(I.top, k))} °C
batas asap ${Math.round(M.ceiling(k))} m`; }
      case 'pm': return `rambut ${M.PM.hair} µm   PM₁₀ ${M.PM.pm10} µm   PM₂.₅ ${M.PM.pm25} µm
penampang rambut ${M.HAIR_PM25}× penampang partikel PM₂.₅`;
      case 'radon': return `radon ruang bawah tanah ${F(M.radonLevel(c))} pCi/L
ambang tindakan EPA ${M.RADON.action} pCi/L   kipas ${M.fanOn(c) ? 'on' : 'off'}`;
      case 'cat': return `${M.CAT_EQ[0]}   ${M.CAT_EQ[1]}\n${M.CAT_EQ[2]}`;
      case 'esp': return `partikulat tersingkir ≥ ${Math.round(M.ESP.eff * 100)}%
SO₂ tersingkir ≥ ${Math.round(M.ESP.scrub * 100)}%`;
      case 'acid': return `pH hujan ${M.ACID.rain}   hujan bersih ${M.ACID.clean}
danau batu gamping ${F(M.lakeA(c))}   danau granit ${F(M.lakeB(c))}`;
      case 'noise': { const r = 2 ** M.noiseLog2(c), L = M.level(r); return `jarak ${F(r)} m   tingkat ${F(L)} dB
paparan aman ${L > M.NOISE.limit ? `${F(M.safeHours(L), 2)} h` : `${M.NOISE.hours} jam atau lebih`}`; }
    }
    return '';
  },
});
