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
      case 'plates': return `expansión ${M.SPREAD.rate} cm/año   dorsal a fosa ${r(M.RIDGE_KM)} km
fondo marino que llega a la fosa de ${M.TRENCH_AGE} millones de años`;
      case 'soil': return `suelo desnudo ${M.EROSION.bare} t/ha/año: 1 cm de suelo superficial perdido en ${M.YEARS_PER_CM.bare} años
cobertura de pasto ${M.EROSION.grass} t/ha/año: 1 cm en ${M.YEARS_PER_CM.grass} años`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `arena ${a}%   limo ${b}%   arcilla ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `altitud ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `Parcela de Hadley a ${F(p.lat, 0)}° N
${p.stage}`; }
      case 'shed': return `${F(M.STORM.cm)} cm de lluvia sobre ${M.STORM.km2} km²: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% escurre: ${r(M.STORM_RUNOFF)} m³ hacia la salida`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   Sol en el cenit a ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
mediodía a ${M.SUN.lat}° N: Sol a ${F(e)}° de altura, ${Math.round(100 * M.intensity(e))}% de la energía de frente por m²`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `ascendiendo, enfriándose ${M.RAIN.dry} °C/km` : `en la nube, enfriándose ${M.RAIN.wet} °C/km`) : y > 0.01 ? `descendiendo, calentándose ${M.RAIN.dry} °C/km` : "seco y cálido";
        return `parcela de aire a ${F(M.parcelT(x), 0)} °C sobre un terreno de ${F(y)} km de altura
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `Anomalía Niño 3.4 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   vientos alisios ${Math.round(100 * Math.max(0, M.trades(e)))}% de lo normal
termoclina a ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m de profundidad en el oeste, ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m en el este`; }
    }
    return '';
  },
});
