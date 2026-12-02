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
      case 'plates': return `फैलाव ${M.SPREAD.rate} cm/वर्ष   कटक से गर्त तक ${r(M.RIDGE_KM)} km
गर्त तक पहुँचता समुद्र तल ${M.TRENCH_AGE} मिलियन वर्ष पुराना`;
      case 'soil': return `खुली ज़मीन ${M.EROSION.bare} t/ha/वर्ष: 1 cm ऊपरी मृदा ${M.YEARS_PER_CM.bare} वर्ष में नष्ट
घास का आवरण ${M.EROSION.grass} t/ha/वर्ष: 1 cm ${M.YEARS_PER_CM.grass} वर्ष में`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `बालू ${a}%   गाद ${b}%   चिकनी मृदा ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `ऊँचाई ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `${F(p.lat, 0)}° N पर हैडली पार्सल
${p.stage}`; }
      case 'shed': return `${M.STORM.km2} km² पर ${F(M.STORM.cm)} cm वर्षा: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% अपवाहित: निकास तक ${r(M.STORM_RUNOFF)} m³`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   सूर्य ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'} पर सिर के ऊपर
${M.SUN.lat}° N पर दोपहर: सूर्य ${F(e)}° ऊँचा, प्रति m² आमने-सामने की ऊर्जा का ${Math.round(100 * M.intensity(e))}%`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `ऊपर उठता हुआ, ${M.RAIN.dry} °C/km ठंडा होता` : `बादल में, ${M.RAIN.wet} °C/km ठंडा होता`) : y > 0.01 ? `नीचे धँसता हुआ, ${M.RAIN.dry} °C/km गर्म होता` : "शुष्क और गर्म";
        return `वायु पार्सल ${F(M.parcelT(x), 0)} °C, भूमि से ${F(y)} km ऊपर
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `नीनो 3.4 विसंगति ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   व्यापारिक पवनें सामान्य की ${Math.round(100 * Math.max(0, M.trades(e)))}%
तापदाल पश्चिम में ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m गहरी, पूर्व में ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`; }
    }
    return '';
  },
});
