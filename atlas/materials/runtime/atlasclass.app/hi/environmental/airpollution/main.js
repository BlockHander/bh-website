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
      case 'stack': return `प्राथमिक: CO₂, SO₂, NO₂, CO, PM
द्वितीयक: H₂SO₄, O₃`;
      case 'smog': { const u = M.frac(c, M.SMOG.run); return `VOC के बिना  ओज़ोन ${u >= M.PH.o3 && u < M.PH.meet ? 1 : 0}
VOC के साथ   ओज़ोन ${u >= M.PH.o3 && u < 0.9 ? 1 : 0}${u >= M.PH.meet ? ", बना रहा" : ''}`; }
      case 'day': { const h = M.dayHour(c); return `${clock(h)}   NO ${Math.round(M.NO(h))}   NO₂ ${Math.round(M.NO2c(h))} ppb
O₃ ${Math.round(M.O3(h))} ppb   मानक ${M.O3_STD} ppb`; }
      case 'inv': { const k = M.invK(c), I = M.INV; return `ज़मीन ${F(M.temp(0, k))} °C   ${I.top} m ${F(M.temp(I.top, k))} °C
धुएँ की सीमा ${Math.round(M.ceiling(k))} m`; }
      case 'pm': return `बाल ${M.PM.hair} µm   PM₁₀ ${M.PM.pm10} µm   PM₂.₅ ${M.PM.pm25} µm
बाल के अनुप्रस्थ काट का क्षेत्रफल PM₂.₅ कण का ${M.HAIR_PM25}×`;
      case 'radon': return `तहखाने में रेडॉन ${F(M.radonLevel(c))} pCi/L
EPA कार्रवाई स्तर ${M.RADON.action} pCi/L   पंखा ${M.fanOn(c) ? 'on' : 'off'}`;
      case 'cat': return `${M.CAT_EQ[0]}   ${M.CAT_EQ[1]}\n${M.CAT_EQ[2]}`;
      case 'esp': return `हटाए गए कण ≥ ${Math.round(M.ESP.eff * 100)}%
हटाई गई SO₂ ≥ ${Math.round(M.ESP.scrub * 100)}%`;
      case 'acid': return `वर्षा pH ${M.ACID.rain}   स्वच्छ वर्षा ${M.ACID.clean}
चूना-पत्थर वाली झील ${F(M.lakeA(c))}   ग्रेनाइट वाली झील ${F(M.lakeB(c))}`;
      case 'noise': { const r = 2 ** M.noiseLog2(c), L = M.level(r); return `दूरी ${F(r)} m   स्तर ${F(L)} dB
सुरक्षित अनावरण ${L > M.NOISE.limit ? `${F(M.safeHours(L), 2)} h` : `${M.NOISE.hours} h या अधिक`}`; }
    }
    return '';
  },
});
