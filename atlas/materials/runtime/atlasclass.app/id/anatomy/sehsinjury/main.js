// Chapter 12: injury, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 12, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'risk': { const r = M.RISKS[M.cycle(s, 'risk', M.RISKS.length).k]; return `${r.name}: ${r.kind}\n${r.why}`; }
      case 'overuse': { const d = Math.floor(M.DAYS * M.smooth(0.45, 0.9, M.U(s, 'overuse'))); return `akut: satu beban sebesar ${M.SPIKE} × kapasitas
pemakaian berlebih: hari ke-${d}, kapasitas ${f(M.capAfter(d), 2)} terhadap beban ${M.REP.load}`; }
      case 'soft': { const g = M.GRADES[M.cycle(s, 'soft', 3).k]; return `grade ${g.g}\n${g.is}`; }
      case 'bone': { const x = M.FRACTURES[M.cycle(s, 'bone', M.FRACTURES.length).k]; return `${x.name} fracture\n${x.is}`; }
      case 'knee': { const t = M.transAt(M.U(s, 'knee')); return `tibia maju ${f(t.mm, 1)} mm (ilustrasi)
ACL ${t.torn ? 'torn' : 'intact'}`; }
      case 'concussion': return `kembali bertahap dalam ${M.RTS.length} langkah, ≥ ${M.STEP_H} jam per langkah
ragu-ragu, hentikan dulu`;
      case 'warm': return `energi yang diserap sebelum putus (ilustrasi)
dingin ${f(M.E_COLD, 2)} · hangat ${f(M.E_WARM, 2)}: +${f(100 * M.E_GAIN)}%`;
      case 'acwr': { const w = M.weekAt(M.U(s, 'acwr')); return `minggu ke-${w + 1}: ${M.WEEKS[w]} ÷ ${f(M.chronicAt(w))} = ${f(M.acwrAt(w), 2)}
${M.zoneOf(M.acwrAt(w))}`; }
      case 'healing': { const d = M.dayAt(M.U(s, 'healing')); let b = M.PHASES[0]; for (const p of M.PHASES) if (M.activity(p, d) > M.activity(b, d)) b = p; return `hari ke-${f(d, 1)}: ${b.name.toLowerCase()}
${b.is}`; }
      case 'rehab': { const k = M.stageAt(M.U(s, 'rehab')); return `tahap ${k + 1} dari ${M.STAGES.length}: ${M.STAGES[k].name.toLowerCase()}
hop test LSI ${f(M.LSI, 1)}% (lulus ≥ ${M.LSI_MIN}%)`; }
    }
    return '';
  },
});
