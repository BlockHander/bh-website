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
      peringkat ${M.cycle(s, 'life', 5).k + 1} daripada 5`;
      case 'obsolete': return `tahun ${f(M.OBS.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)}
      ${M.OBS.cShort} berbanding ${M.OBS.cLong} kg CO₂e dalam ${M.OBS.years} tahun`;
      case 'repair': return `kebolehbaikan A ${f(M.RIX.A, 1)}, B ${f(M.RIX.B, 1)}
      daripada 10`;
      case 'pillars': return "alam sekitar, sosial, ekonomi\n      lestari di tempat ketiga-tiganya bertemu";
      case 'energy': return `penuh ${r0(M.KET.Qfull / 1000)} kJ, satu mug ${r0(M.KET.Qcup / 1000)} kJ
      Q = mcΔT`;
      case 'flow': return `bahan baharu untuk ${M.FLOW.n} produk
      linear ${M.FLOW.n}, bulatan ${f(M.FLOW.virgin, 2)}`;
      case 'butterfly': return "kitar teknikal, kitar biologi\n      gelung dalam mengekalkan lebih banyak nilai";
      case 'disasm': return `bateri keluar: A ${M.DIS.tA} s, B ${M.DIS.tB} s
      skru, padanan klip, penyambung`;
      case 'analysis': return `keseluruhan X ${f(M.OVERALL.X, 2)}, Y ${f(M.OVERALL.Y, 2)}
      skor panel min, 1–5`;
      case 'stages': return `botol PET: ${f(M.LCA.petEach, 2)} MJ
      dari buaian ke liang lahad`;
      case 'compare': return `pulang modal pada ${f(M.LCA.even, 1)} penggunaan
      tenaga, MJ`;
      case 'eco': return `pulang modal pada ${f(M.ECO.even, 1)} penggunaan
      penunjuk eko, mPt`;
    }
    return '';
  },
});
