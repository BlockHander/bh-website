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
      case 'plates': return `spreading ${M.SPREAD.rate} cm/yr   ridge to trench ${r(M.RIDGE_KM)} km\nsea floor reaching the trench ${M.TRENCH_AGE} million years old`;
      case 'soil': return `bare ground ${M.EROSION.bare} t/ha/yr: 1 cm of topsoil gone in ${M.YEARS_PER_CM.bare} yr\ngrass cover ${M.EROSION.grass} t/ha/yr: 1 cm in ${M.YEARS_PER_CM.grass} yr`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `sand ${a}%   silt ${b}%   clay ${s}%\n${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `altitude ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C\n${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `Hadley parcel at ${F(p.lat, 0)}° N\n${p.stage}`; }
      case 'shed': return `${F(M.STORM.cm)} cm of rain on ${M.STORM.km2} km²: ${r(M.STORM_M3)} m³\n${Math.round(M.STORM.runoff * 100)}% runs off: ${r(M.STORM_RUNOFF)} m³ to the outlet`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   Sun overhead at ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}\nnoon at ${M.SUN.lat}° N: Sun ${F(e)}° high, ${Math.round(100 * M.intensity(e))}% of face-on energy per m²`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `rising, cooling ${M.RAIN.dry} °C/km` : `in cloud, cooling ${M.RAIN.wet} °C/km`) : y > 0.01 ? `sinking, warming ${M.RAIN.dry} °C/km` : 'dry and warm';
        return `air parcel ${F(M.parcelT(x), 0)} °C over ground ${F(y)} km high\n${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `Niño 3.4 anomaly ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   trade winds ${Math.round(100 * Math.max(0, M.trades(e)))}% of normal\nthermocline ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m deep in the west, ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m in the east`; }
    }
    return '';
  },
});
