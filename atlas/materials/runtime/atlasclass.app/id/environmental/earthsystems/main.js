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
      case 'plates': return `pemekaran ${M.SPREAD.rate} cm/tahun   punggungan ke palung ${r(M.RIDGE_KM)} km
dasar laut yang mencapai palung berumur ${M.TRENCH_AGE} juta tahun`;
      case 'soil': return `tanah gundul ${M.EROSION.bare} t/ha/tahun: 1 cm tanah lapisan atas hilang dalam ${M.YEARS_PER_CM.bare} tahun
penutup rumput ${M.EROSION.grass} t/ha/tahun: 1 cm dalam ${M.YEARS_PER_CM.grass} tahun`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `pasir ${a}%   debu ${b}%   lempung ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `ketinggian ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `Parsel Hadley pada ${F(p.lat, 0)}° LU
${p.stage}`; }
      case 'shed': return `${F(M.STORM.cm)} cm hujan pada ${M.STORM.km2} km²: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% menjadi limpasan: ${r(M.STORM_RUNOFF)} m³ ke titik keluar`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   Matahari tepat di atas pada ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
tengah hari pada ${M.SUN.lat}° LU: Matahari ${F(e)}° tingginya, ${Math.round(100 * M.intensity(e))}% energi tegak lurus per m²`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `naik, mendingin ${M.RAIN.dry} °C/km` : `di awan, mendingin ${M.RAIN.wet} °C/km`) : y > 0.01 ? `turun, menghangat ${M.RAIN.dry} °C/km` : "kering dan hangat";
        return `parsel udara ${F(M.parcelT(x), 0)} °C di atas tanah setinggi ${F(y)} km
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `Anomali Niño 3.4 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   angin pasat ${Math.round(100 * Math.max(0, M.trades(e)))}% dari normal
termoklin sedalam ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m di barat, ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m di timur`; }
    }
    return '';
  },
});
