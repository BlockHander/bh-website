// IB Physics B.2: the greenhouse effect, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 20, PAGES, PLATES,
  lookKeys: [],
  buildWorld,
  // the still moment: the ray mid-cavity, the sphere near 500 K, CO₂ ringing, the photons spread along their paths
  state: (clock, reduced) => ({ c: reduced ? 4.6 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'body': return `dinding menyerap ${f(100 * (1 - M.CAV.keep), 0)}% per pantulan
setelah ${M.CAV.bounces} pantulan tersisa ${f(100 * M.CAV_LEFT)}%`;
      case 'sb': { const T = M.ballT(c); return `T ${f(T, 0)} K   σT⁴ ${f(M.power(T), 0)} W/m²
L = σAT⁴ = ${f(M.power(T, M.BALL_A))} W`; }
      case 'planck': { const T = M.plT(c); return `T ${f(T, 0)} K
λmaks = b/T = ${f(M.lmax(T) * 1e9, 0)} nm`; }
      case 'albedo': return `datang ${M.ALB.I} W/m² pada masing-masing
α: ${M.SURF.map(s => s.a.toFixed(2)).join(' · ')}`;
      case 'solar': return `S = L/4πd² = ${f(M.S0, 0)} W/m²
rata-rata S/4 = ${f(M.S_MEAN, 0)} W/m²`;
      case 'balance': { const T = M.balT(c); return `T ${f(T, 0)} K   masuk ${f(M.S_ABS, 0)}   keluar ${f(M.power(T), 0)} W/m²
bersih ${f(M.net(T), 0)} W/m²   kesetimbangan ${f(M.T_BARE, 0)} K`; }
      case 'absorb': return `tekukan CO₂: λ ${f(M.CO2_LAM * 1e6)} µm
f ${f(M.CO2_F / 1e13)} × 10¹³ Hz`;
      case 'atmos': return `permukaan ${M.EARTH.Tobs} K memancarkan ${f(M.OUT_OBS, 0)} W/m²
ke angkasa ${f(M.S_ABS, 0)}   kembali ke bawah ${f(M.BACK, 0)} W/m²`;
      case 'enhanced': { const y = M.enhYear(c); return `${f(y, 0)}   CO₂ ${f(M.co2At(y), 0)} ppm
prapindustri ${M.CO2_PRE} ppm`; }
      default: return '';
    }
  },
});
