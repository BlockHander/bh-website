// Chapter 4 of Design Technology: sustainability, the circular economy and evaluation, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f, r0 = M.r0;
startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 6,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'life': return `${M.STAGES[M.cycle(s, 'life', 5).k]}
tahap ${M.cycle(s, 'life', 5).k + 1} dari 5`;
      case 'obsolete': return `tahun ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}
${M.OBS.cShort} vs ${M.OBS.cLong} kg CO₂e selama ${M.OBS.years} tahun`;
      case 'repair': return `kemudahan perbaikan A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
dari 10`;
      case 'pillars': return "lingkungan, sosial, ekonomi\nberkelanjutan di tempat ketiganya bertemu";
      case 'energy': return `penuh ${r0(M.KET.Qfull / 1000)} kJ, satu cangkir ${r0(M.KET.Qcup / 1000)} kJ
Q = mcΔT`;
      case 'flow': return `bahan baru untuk ${M.FLOW.n} produk
linear ${M.FLOW.n}, sirkular ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "siklus teknis, siklus biologis\nlingkaran dalam mempertahankan lebih banyak nilai";
      case 'disasm': return `baterai keluar: A ${M.DIS.tA} dtk, B ${M.DIS.tB} dtk
sekrup, snap-fit, konektor`;
      case 'analysis': return `keseluruhan X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
rata-rata skor panel, 1–5`;
      case 'stages': return `botol PET: ${f(M.LCA.petEach, 2)} MJ
dari hulu sampai hilir (cradle to grave)`;
      case 'compare': return `titik impas pada ${f(M.LCA.even, 1)} pemakaian
energi, MJ`;
      case 'eco': return `titik impas pada ${f(M.ECO.even, 1)} pemakaian
eco-indicator, mPt`;
    }
    return '';
  },
});
