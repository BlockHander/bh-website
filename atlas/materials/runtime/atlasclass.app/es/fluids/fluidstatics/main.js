// Chapter 2: pressure and fluid statics, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'wedge': return `θ ${f(M.wedgeAngle(u) * 180 / Math.PI, 0)}°
p_x = p_z = p_s = ${kPa(M.WEDGE.p, 0)}`;
      case 'element': { const h = M.elemDepth(u), F = M.elemForces(h); return `profundidad ${f(h, 2)} m   p ${kPa(M.pAtDepth(h), 2)}
fondo − superior ${f(F.bot - F.top, 2)} N = W`; }
      case 'paradox': { const h = M.vesselLevel(u) + M.VESSELS.base; return `h ${f(h, 2)} m
p = γh = ${kPa(M.pBottom(h), 2)} en los tres`; }
      case 'scales': { const p = M.scaleAt(u); return `${kPa(p)} absoluta
${kPa(M.gauge(p))} manométrica`; }
      case 'baro': { const p = M.weather(u); return `p_atm ${kPa(p, 2)}
mercurio ${f(M.baroHg(p) * 1000, 0)} mm   agua ${f(M.baroW(p), 2)} m`; }
      case 'manometer': { const p = M.pAAt(u), x = M.manoX(p); return `p_A ${kPa(p)} manométrica
h₁ ${f((M.MANO.H1 + x) * 100, 1)} cm   h₂ ${f(2 * x * 100, 1)} cm`; }
      case 'inclined': { const dp = M.inclDp(u); return `Δp ${f(dp, 0)} Pa
ℓ ${f(M.inclLength(dp) * 1000, 1)} mm a lo largo del tubo`; }
      case 'atmos': { const z = M.altAt(u); return `z ${f(z / 1000, 2)} km   T ${f(M.tAt(z) - 273.15, 1)} °C
p ${kPa(M.pStd(z))}   ρ ${f(M.rhoStd(z), 3)} kg/m³`; }
    }
    return '';
  },
});
