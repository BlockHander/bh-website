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
      case 'plates': return `pemekaran ${M.SPREAD.rate} cm/thn   permatang ke parit ${r(M.RIDGE_KM)} km
dasar laut yang sampai ke parit berumur ${M.TRENCH_AGE} juta tahun`;
      case 'soil': return `tanah kosong ${M.EROSION.bare} t/ha/thn: 1 cm tanah atas hilang dalam ${M.YEARS_PER_CM.bare} thn
litupan rumput ${M.EROSION.grass} t/ha/thn: 1 cm dalam ${M.YEARS_PER_CM.grass} thn`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `pasir ${a}%   kelodak ${b}%   tanah liat ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `altitud ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `bungkusan Hadley pada ${F(p.lat, 0)}° U
${p.stage}`; }
      case 'shed': return `${F(M.STORM.cm)} cm hujan pada ${M.STORM.km2} km²: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% menjadi air larian: ${r(M.STORM_RUNOFF)} m³ ke saluran keluar`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   Matahari tepat di atas kepala pada ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
tengah hari pada ${M.SUN.lat}° U: Matahari ${F(e)}° tinggi, ${Math.round(100 * M.intensity(e))}% tenaga berhadapan per m²`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `menaik, menyejuk ${M.RAIN.dry} °C/km` : `dalam awan, menyejuk ${M.RAIN.wet} °C/km`) : y > 0.01 ? `menurun, memanas ${M.RAIN.dry} °C/km` : "kering dan hangat";
        return `bungkusan udara ${F(M.parcelT(x), 0)} °C di atas tanah setinggi ${F(y)} km
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `anomali Niño 3.4 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   angin pasat ${Math.round(100 * Math.max(0, M.trades(e)))}% daripada biasa
termoklin sedalam ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m di barat, ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m di timur`; }
    }
    return '';
  },
});
