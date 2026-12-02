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
      case 'stock': return `lapisan arang batu ${M.blocksLeft(c)} daripada ${M.STOCK.blocks} blok tinggal
hutan kecil ${M.treesStanding(c)} daripada ${M.STOCK.trees} pokok tumbuh · cahaya matahari tidak berkurang`;
      case 'use': { const w = M.yearW(c), y = w < 0.5 ? 0 : 1; return `${M.YEARS[y]}, GJ per orang
${M.PERCAP.map(p => `${p.name.replace('United States', 'US')} ${Math.round(M.GJ(y ? p.y1 : p.y0))}`).join(' · ')}`; }
      case 'coal': { const r = M.RANKS[Math.min(Math.floor(M.U(c, 'coal') * M.RANKS.length), M.RANKS.length - 1)]; return `${r.name.toLowerCase()}\n${r.c ? `karbon ${r.c[0]}–${r.c[1]}%` : r.note}`; }
      case 'trap': return `rizab minyak terbukti, akhir 2020
Timur Tengah ${F(M.MIDEAST_OIL)}% daripada dunia`;
      case 'frack': { const p = M.frackPhase(c); return `${p.gas > 0.5 ? "gas mengalir naik di telaga" : p.pump > 0.5 ? "bendalir dipam ke bawah pada tekanan tinggi" : "telaga tidak aktif"}
bendalir ${M.FLUID.water}% air · ${M.FLUID.sand}% pasir · ${M.FLUID.chem}% bahan kimia`; }
      case 'nuke': { const t = M.decayT(c); return `sesium-137 selepas ${F(t, 0)} tahun
${F(100 * M.remaining(t))}% tinggal (separuh hayat ${M.HALF.cs137} thn)`; }
      case 'bio': return `etanol jagung: ${M.EROI} unit tenaga keluar
bagi setiap unit tenaga fosil masuk`;
      case 'solar': { const e = M.sunElev(c); return `matahari tengah hari ${F(e)}° di atas ufuk
${e > M.SHADE_ELEV ? "tingkap dilindungi oleh cucur atap" : "cahaya matahari sampai ke lantai"}`; }
      case 'hydro': return `turus ${M.DAM.h} m · aliran ${M.DAM.Q} m³/s · cekap ${pc(M.DAM.eff)}
kuasa ≈ ${Math.round(M.DAM_MW)} MW`;
      case 'geo': return `air ke bawah, wap ke atas, disuntik semula
Iceland: kira-kira ${M.ICELAND.elec}% elektrik`;
      case 'cell': return `2H₂ + O₂ → 2H₂O
kira-kira ${M.CELL.volts} V per sel`;
      case 'wind': { const v = M.windV(c); return `angin ${F(v)} m/s
kuasa ${F(M.power(v), 2)} MW daripada ${M.TURB.P}`; }
      case 'save': { const T = M.thermo(c); return `termostat ${F(T)} °C, luar ${M.HEAT.out} °C
kehilangan haba ${pc((T - M.HEAT.out) / (M.HEAT.day - M.HEAT.out))} daripada kadar siang hari`; }
    }
    return '';
  },
});
