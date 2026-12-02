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
      case 'stack': return `primários: CO₂, SO₂, NO₂, CO, MP
secundários: H₂SO₄, O₃`;
      case 'smog': { const u = M.frac(c, M.SMOG.run); return `sem COVs  ozônio ${u >= M.PH.o3 && u < M.PH.meet ? 1 : 0}
com COVs  ozônio ${u >= M.PH.o3 && u < 0.9 ? 1 : 0}${u >= M.PH.meet ? ", mantido" : ''}`; }
      case 'day': { const h = M.dayHour(c); return `${clock(h)}   NO ${Math.round(M.NO(h))}   NO₂ ${Math.round(M.NO2c(h))} ppb
O₃ ${Math.round(M.O3(h))} ppb   padrão ${M.O3_STD} ppb`; }
      case 'inv': { const k = M.invK(c), I = M.INV; return `solo ${F(M.temp(0, k))} °C   ${I.top} m ${F(M.temp(I.top, k))} °C
teto de fumaça ${Math.round(M.ceiling(k))} m`; }
      case 'pm': return `cabelo ${M.PM.hair} µm   PM₁₀ ${M.PM.pm10} µm   PM₂.₅ ${M.PM.pm25} µm
seção transversal do cabelo ${M.HAIR_PM25}× a de uma partícula de PM₂.₅`;
      case 'radon': return `radônio no porão ${F(M.radonLevel(c))} pCi/L
nível de ação da EPA ${M.RADON.action} pCi/L   exaustor ${M.fanOn(c) ? 'on' : 'off'}`;
      case 'cat': return `${M.CAT_EQ[0]}   ${M.CAT_EQ[1]}\n${M.CAT_EQ[2]}`;
      case 'esp': return `material particulado removido ≥ ${Math.round(M.ESP.eff * 100)}%
SO₂ removido ≥ ${Math.round(M.ESP.scrub * 100)}%`;
      case 'acid': return `pH da chuva ${M.ACID.rain}   chuva limpa ${M.ACID.clean}
lago de calcário ${F(M.lakeA(c))}   lago de granito ${F(M.lakeB(c))}`;
      case 'noise': { const r = 2 ** M.noiseLog2(c), L = M.level(r); return `distância ${F(r)} m   nível ${F(L)} dB
exposição segura ${L > M.NOISE.limit ? `${F(M.safeHours(L), 2)} h` : `${M.NOISE.hours} h ou mais`}`; }
    }
    return '';
  },
});
