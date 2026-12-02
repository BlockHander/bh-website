// Chapter 1: fluid properties, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const sci = x => { const e = Math.floor(Math.log10(x)); return `${f(x / 10 ** e, 2)}e${e}`; };

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // one clock; each scene takes its own fraction of its own run (model.js phase), or its chosen still when reduced
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.phase(page.scene, s);
    switch (page.scene) {
      case 'shear': { const t = M.shearTime(u); return `固體 ${f(M.solidAngle() * 180 / Math.PI, 1)}°，保持不動
流體 ${f(t, 1)} s 後為 ${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°`; }
      case 'density': { const x = M.FLUIDS[Math.min(5, Math.floor(u * 6))]; return `${x.name}  ρ ${f(x.rho, x.rho < 10 ? 3 : 0)} kg/m³
γ ${f(x.gamma, x.gamma < 100 ? 1 : 0)} N/m³   SG ${f(x.SG, 3)}`; }
      case 'couette': return `τ = μU/h = ${f(M.couetteTau(), 0)} Pa
F ${f(M.couetteF(), 1)} N   功率 ${f(M.couettePower(), 0)} W`;
      case 'temp': { const T = M.tempAt(u); return `${f(T, 0)} °C   水的 μ ${sci(M.muWater(T))} Pa·s
空氣的 μ ${sci(M.muAir(T))} Pa·s`; }
      case 'rheo': { const r = Math.max(M.rateAt(u), 0.1); return `du/dy ${f(r, 1)} s⁻¹
表觀 μ：剪切稀化 ${f(M.apparent(M.tauThin, r), 2)}  剪切增稠 ${f(M.apparent(M.tauThick, r), 2)} Pa·s`; }
      case 'bulk': { const p = M.pushAt(u); return `Δp ${f(p / 1000, 1)} kPa
水 ΔV/V ${f(M.waterStrain(p) * 1e6, 1)} ppm   空氣 V/V₀ ${f(M.airRatio(p), 2)}`; }
      case 'capillary': return `上升 ${M.RADII.map(R => f(M.rise(R) * 1000, 1)).join(' · ')} mm
水銀 ${f(M.hgRise(0.001) * 1000, 1)} mm`;
      case 'vapor': { const T = M.vapTempAt(u); return `${f(T, 0)} °C   p_v ${f(M.pVap(T) / 1000, 2)} kPa
在 101.3 kPa 沸騰：100 °C   84 kPa：${f(M.boilAt(M.DENVER), 0)} °C`; }
    }
    return '';
  },
});
