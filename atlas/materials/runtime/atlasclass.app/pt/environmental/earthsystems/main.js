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
      case 'plates': return `expansão ${M.SPREAD.rate} cm/ano   dorsal à fossa ${r(M.RIDGE_KM)} km
fundo oceânico chegando à fossa com ${M.TRENCH_AGE} milhões de anos`;
      case 'soil': return `solo exposto ${M.EROSION.bare} t/ha/ano: 1 cm de solo superficial perdido em ${M.YEARS_PER_CM.bare} anos
cobertura de grama ${M.EROSION.grass} t/ha/ano: 1 cm em ${M.YEARS_PER_CM.grass} anos`;
      case 'texture': { const [a, b, s] = M.pctRound(M.sample(c)); return `areia ${a}%   silte ${b}%   argila ${s}%
${M.texture(a, b, s)}`; }
      case 'atmos': { const z = M.altitude(c); return `altitude ${F(z, 0)} km   ${F(M.tempAt(z), 0)} °C
${M.layerAt(z).name.toLowerCase()}`; }
      case 'winds': { const p = M.hadleyPhase(M.frac(c / M.WIND.run)); return `parcela de Hadley a ${F(p.lat, 0)}° N
${p.stage}`; }
      case 'shed': return `${F(M.STORM.cm)} cm de chuva em ${M.STORM.km2} km²: ${r(M.STORM_M3)} m³
${Math.round(M.STORM.runoff * 100)}% escoa: ${r(M.STORM_RUNOFF)} m³ até a foz`;
      case 'sun': { const d = M.dayOf(c), dec = M.decl(d), e = M.noonElev(M.SUN.lat, dec);
        return `${M.dateOf(d)}   Sol a pino em ${F(Math.abs(dec))}° ${dec >= 0 ? 'N' : 'S'}
meio-dia a ${M.SUN.lat}° N: Sol a ${F(e)}° de altura, ${Math.round(100 * M.intensity(e))}% da energia de incidência perpendicular por m²`; }
      case 'shadow': { const x = M.parcelX(M.frac(c / M.RAIN.run)), y = M.ground(x);
        const st = x <= 0 ? (y < M.RAIN.base ? `subindo, esfriando ${M.RAIN.dry} °C/km` : `dentro da nuvem, esfriando ${M.RAIN.wet} °C/km`) : y > 0.01 ? `descendo, esquentando ${M.RAIN.dry} °C/km` : "seco e quente";
        return `parcela de ar a ${F(M.parcelT(x), 0)} °C sobre terreno de ${F(y)} km de altura
${st}`; }
      case 'enso': { const e = M.enso(c), a = M.anomaly(e);
        return `anomalia Niño 3.4 ${a >= 0 ? '+' : '−'}${F(Math.abs(a))} °C: ${M.phase(a)}   ventos alísios a ${Math.round(100 * Math.max(0, M.trades(e)))}% do normal
termoclina a ${r(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m de profundidade no oeste, ${r(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m no leste`; }
    }
    return '';
  },
});
