// Chapter 6: energy resources and consumption, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s, page.scene);
    switch (page.scene) {
      case 'stock': return `lapisan batu bara ${M.blocksLeft(c)} dari ${M.STOCK.blocks} blok tersisa
hutan kayu ${M.treesStanding(c)} dari ${M.STOCK.trees} pohon tumbuh · sinar matahari tidak berkurang`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ per orang
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `karbon ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `cadangan minyak terbukti, akhir 2020
Timur Tengah ${F(M.MIDEAST_OIL)}% dari dunia`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "gas mengalir naik melalui sumur" : p.pump > 0.5 ? "cairan dipompa turun dengan tekanan tinggi" : "sumur menganggur"}
cairan ${M.FLUID.water}% air · ${M.FLUID.sand}% pasir · ${M.FLUID.chem}% bahan kimia`; }
      case 'nuke': { const t = M.decayT(c); return `sesium-137 setelah ${F(t, 0)} tahun
${F(100 * M.remaining(t))}% tersisa (waktu paruh ${M.HALF.cs137} tahun)`; }
      case 'bio': return `etanol jagung: ${M.EROI} satuan energi keluar
untuk setiap satuan energi fosil masuk`;
      case 'solar': { const e = M.sunElev(c); return `matahari tengah hari ${F(e)}° di atas cakrawala
${e > M.SHADE_ELEV ? "jendela dinaungi oleh tritisan" : "sinar matahari mencapai lantai"}`; }
      case 'hydro': return `tinggi jatuh ${M.DAM.h} m · debit ${M.DAM.Q} m³/s · efisiensi ${pc(M.DAM.eff)}
daya ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `air turun, uap naik, diinjeksikan kembali
Islandia: sekitar ${M.ICELAND.elec}% listriknya`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
sekitar ${M.CELL.volts} V per sel`;
      case 'wind': { const v = M.windV(c); return `angin ${F(v)} m/s
daya ${F(M.power(v), 2)} MW dari ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `termostat ${F(T)} °C, di luar ${M.HEAT.out} °C
kehilangan panas ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))} dari laju siang hari`; }
    }
    return '';
  },
});
